/**
 * WebSocket Service for Real-Time Communication
 * Purpose: Handle real-time updates for all services without affecting current operations
 * Supports: Progress updates, status changes, completion notifications
 */

import { WebSocket } from 'ws';
import { Server } from 'http';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface WebSocketMessage {
  type: 'progress' | 'status' | 'completion' | 'heartbeat' | 'error' | 'subscribe' | 'unsubscribe';
  requestId?: string;
  data?: any;
  timestamp: number;
  clientId?: string;
}

export interface ClientConnection {
  id: string;
  ws: WebSocket;
  subscribedServices: Set<string>;
  subscribedRequests: Set<string>;
  lastHeartbeat: number;
  isAlive: boolean;
}

export interface ProgressData {
  requestId: string;
  stage: string;
  progress: number;
  description: string;
  service: string;
}

export interface StatusData {
  requestId: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  eventType: 'statusUpdate' | 'progress' | 'completion';
  service: string;
  data?: any;
  timestamp?: number;
}

// ============================================================================
// WEBSOCKET SERVICE CLASS
// ============================================================================

export class WebSocketService {
  private wss: any;
  private clients: Map<string, ClientConnection> = new Map();
  private requestSubscriptions: Map<string, Set<string>> = new Map(); // requestId -> clientIds
  private serviceSubscriptions: Map<string, Set<string>> = new Map(); // service -> clientIds
  private heartbeatInterval: NodeJS.Timeout | null = null;
  private cleanupInterval: NodeJS.Timeout | null = null;

  constructor(server: Server) {
    this.initializeWebSocketServer(server);
    this.startHeartbeat();
    this.startCleanupRoutine();
  }

  // ============================================================================
  // INITIALIZATION
  // ============================================================================

  /**
   * Initialize WebSocket server
   */
  private initializeWebSocketServer(server: Server): void {
    try {
      const { WebSocketServer } = require('ws');
      
      this.wss = new WebSocketServer({
        server,
        path: '/ws',
        perMessageDeflate: {
          zlibDeflateOptions: {
            windowBits: 13,
            memLevel: 7,
          },
        },
      });

      this.wss.on('connection', (ws: WebSocket, request: any) => {
        this.handleNewConnection(ws, request);
      });

      this.wss.on('error', (error: Error) => {
        console.error('WebSocket Server Error:', error);
      });

      console.log('✅ WebSocket server initialized');
    } catch (error) {
      console.error('Failed to initialize WebSocket server:', error);
    }
  }

  /**
   * Handle new WebSocket connection
   */
  private handleNewConnection(ws: WebSocket, request: any): void {
    const clientId = this.generateClientId();
    const client: ClientConnection = {
      id: clientId,
      ws,
      subscribedServices: new Set(),
      subscribedRequests: new Set(),
      lastHeartbeat: Date.now(),
      isAlive: true
    };

    this.clients.set(clientId, client);
    console.log(`✅ New WebSocket client connected: ${clientId}`);

    // Setup client event handlers
    ws.on('message', (data: Buffer) => {
      try {
        const message: WebSocketMessage = JSON.parse(data.toString());
        this.handleClientMessage(clientId, message);
      } catch (error) {
        console.error(`Invalid message from client ${clientId}:`, error);
        this.sendErrorToClient(clientId, 'Invalid message format');
      }
    });

    ws.on('close', () => {
      this.handleClientDisconnection(clientId);
    });

    ws.on('error', (error: Error) => {
      console.error(`WebSocket error for client ${clientId}:`, error);
      this.handleClientDisconnection(clientId);
    });

    ws.on('pong', () => {
      const client = this.clients.get(clientId);
      if (client) {
        client.isAlive = true;
        client.lastHeartbeat = Date.now();
      }
    });

    // Send welcome message
    this.sendToClient(clientId, {
      type: 'status',
      data: {
        message: 'Connected to Smart Office WebSocket server',
        clientId,
        availableServices: this.getAvailableServices()
      },
      timestamp: Date.now()
    });
  }

  /**
   * Handle client message
   */
  private handleClientMessage(clientId: string, message: WebSocketMessage): void {
    const client = this.clients.get(clientId);
    if (!client) return;

    switch (message.type) {
      case 'heartbeat':
        client.lastHeartbeat = Date.now();
        client.isAlive = true;
        this.sendToClient(clientId, {
          type: 'heartbeat',
          timestamp: Date.now()
        });
        break;

      case 'subscribe':
        this.handleSubscription(clientId, message);
        break;

      case 'unsubscribe':
        this.handleUnsubscription(clientId, message);
        break;

      default:
        console.warn(`Unknown message type from client ${clientId}:`, message.type);
    }
  }

  /**
   * Handle client disconnection
   */
  private handleClientDisconnection(clientId: string): void {
    const client = this.clients.get(clientId);
    if (!client) return;

    // Remove from all subscriptions
    client.subscribedServices.forEach(service => {
      const subscribers = this.serviceSubscriptions.get(service);
      if (subscribers) {
        subscribers.delete(clientId);
        if (subscribers.size === 0) {
          this.serviceSubscriptions.delete(service);
        }
      }
    });

    client.subscribedRequests.forEach(requestId => {
      const subscribers = this.requestSubscriptions.get(requestId);
      if (subscribers) {
        subscribers.delete(clientId);
        if (subscribers.size === 0) {
          this.requestSubscriptions.delete(requestId);
        }
      }
    });

    this.clients.delete(clientId);
    console.log(`🔌 Client disconnected: ${clientId}`);
  }

  // ============================================================================
  // SUBSCRIPTION MANAGEMENT
  // ============================================================================

  /**
   * Handle subscription requests
   */
  private handleSubscription(clientId: string, message: WebSocketMessage): void {
    const client = this.clients.get(clientId);
    if (!client || !message.data) return;

    const { type, target } = message.data;

    if (type === 'service' && target) {
      // Subscribe to service updates
      client.subscribedServices.add(target);
      
      if (!this.serviceSubscriptions.has(target)) {
        this.serviceSubscriptions.set(target, new Set());
      }
      this.serviceSubscriptions.get(target)!.add(clientId);

      console.log(`📝 Client ${clientId} subscribed to service: ${target}`);
      
      this.sendToClient(clientId, {
        type: 'status',
        data: { message: `Subscribed to service: ${target}` },
        timestamp: Date.now()
      });

    } else if (type === 'request' && target) {
      // Subscribe to specific request updates
      client.subscribedRequests.add(target);
      
      if (!this.requestSubscriptions.has(target)) {
        this.requestSubscriptions.set(target, new Set());
      }
      this.requestSubscriptions.get(target)!.add(clientId);

      console.log(`📝 Client ${clientId} subscribed to request: ${target}`);
      
      this.sendToClient(clientId, {
        type: 'status',
        data: { message: `Subscribed to request: ${target}` },
        timestamp: Date.now()
      });
    }
  }

  /**
   * Handle unsubscription requests
   */
  private handleUnsubscription(clientId: string, message: WebSocketMessage): void {
    const client = this.clients.get(clientId);
    if (!client || !message.data) return;

    const { type, target } = message.data;

    if (type === 'service' && target) {
      client.subscribedServices.delete(target);
      
      const subscribers = this.serviceSubscriptions.get(target);
      if (subscribers) {
        subscribers.delete(clientId);
        if (subscribers.size === 0) {
          this.serviceSubscriptions.delete(target);
        }
      }

      console.log(`🗑️ Client ${clientId} unsubscribed from service: ${target}`);

    } else if (type === 'request' && target) {
      client.subscribedRequests.delete(target);
      
      const subscribers = this.requestSubscriptions.get(target);
      if (subscribers) {
        subscribers.delete(clientId);
        if (subscribers.size === 0) {
          this.requestSubscriptions.delete(target);
        }
      }

      console.log(`🗑️ Client ${clientId} unsubscribed from request: ${target}`);
    }
  }

  // ============================================================================
  // BROADCASTING METHODS
  // ============================================================================

  /**
   * Broadcast progress update for a specific request
   * @param requestId - Unique request identifier
   * @param progressData - Progress information
   */
  public broadcastProgress(requestId: string, progressData: ProgressData): void {
    const message: WebSocketMessage = {
      type: 'progress',
      requestId,
      data: progressData,
      timestamp: Date.now()
    };

    // Send to clients subscribed to this specific request
    const requestSubscribers = this.requestSubscriptions.get(requestId);
    if (requestSubscribers) {
      requestSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }

    // Also send to clients subscribed to the service
    const serviceSubscribers = this.serviceSubscriptions.get(progressData.service);
    if (serviceSubscribers) {
      serviceSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }
  }

  /**
   * Broadcast status update
   * @param requestId - Unique request identifier
   * @param statusData - Status information
   */
  public broadcastStatus(requestId: string, statusData: StatusData): void {
    const message: WebSocketMessage = {
      type: 'status',
      requestId,
      data: statusData,
      timestamp: Date.now()
    };

    // Send to clients subscribed to this specific request
    const requestSubscribers = this.requestSubscriptions.get(requestId);
    if (requestSubscribers) {
      requestSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }

    // Also send to clients subscribed to the service
    const serviceSubscribers = this.serviceSubscriptions.get(statusData.service);
    if (serviceSubscribers) {
      serviceSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }
  }

  /**
   * Broadcast completion notification
   * @param requestId - Unique request identifier
   * @param service - Service name
   * @param result - Completion result
   */
  public broadcastCompletion(requestId: string, service: string, result: any): void {
    const message: WebSocketMessage = {
      type: 'completion',
      requestId,
      data: {
        requestId,
        service,
        result,
        completedAt: new Date().toISOString()
      },
      timestamp: Date.now()
    };

    // Send to clients subscribed to this specific request
    const requestSubscribers = this.requestSubscriptions.get(requestId);
    if (requestSubscribers) {
      requestSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }

    // Also send to clients subscribed to the service
    const serviceSubscribers = this.serviceSubscriptions.get(service);
    if (serviceSubscribers) {
      serviceSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }

    // Clean up subscriptions for this request
    setTimeout(() => {
      this.requestSubscriptions.delete(requestId);
    }, 30000); // Keep for 30 seconds after completion
  }

  /**
   * Broadcast error notification
   * @param requestId - Unique request identifier
   * @param service - Service name
   * @param error - Error information
   */
  public broadcastError(requestId: string, service: string, error: any): void {
    const message: WebSocketMessage = {
      type: 'error',
      requestId,
      data: {
        requestId,
        service,
        error: typeof error === 'string' ? error : error.message,
        errorAt: new Date().toISOString()
      },
      timestamp: Date.now()
    };

    // Send to clients subscribed to this specific request
    const requestSubscribers = this.requestSubscriptions.get(requestId);
    if (requestSubscribers) {
      requestSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }

    // Also send to clients subscribed to the service
    const serviceSubscribers = this.serviceSubscriptions.get(service);
    if (serviceSubscribers) {
      serviceSubscribers.forEach(clientId => {
        this.sendToClient(clientId, message);
      });
    }
  }

  /**
   * Broadcast system-wide notification
   * @param notification - Notification data
   */
  public broadcastSystemNotification(notification: any): void {
    const message: WebSocketMessage = {
      type: 'status',
      data: {
        type: 'system',
        notification,
        timestamp: new Date().toISOString()
      },
      timestamp: Date.now()
    };

    this.broadcastToAll(message);
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  /**
   * Send message to specific client
   */
  private sendToClient(clientId: string, message: WebSocketMessage): void {
    const client = this.clients.get(clientId);
    if (client && client.ws.readyState === WebSocket.OPEN) {
      try {
        client.ws.send(JSON.stringify(message));
      } catch (error) {
        console.error(`Failed to send message to client ${clientId}:`, error);
        this.handleClientDisconnection(clientId);
      }
    }
  }

  /**
   * Send error message to specific client
   */
  private sendErrorToClient(clientId: string, error: string): void {
    this.sendToClient(clientId, {
      type: 'error',
      data: { error },
      timestamp: Date.now()
    });
  }

  /**
   * Broadcast message to all connected clients
   */
  private broadcastToAll(message: WebSocketMessage): void {
    this.clients.forEach((client, clientId) => {
      this.sendToClient(clientId, message);
    });
  }

  /**
   * Generate unique client ID
   */
  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Get list of available services
   */
  private getAvailableServices(): string[] {
    return [
      'speechToText',
      'translate',
      'summarize',
      'grammarCheck',
      'contentGeneration',
      'chat',
      'classification',
      'entityRecognition',
      'sentimentAnalysis'
    ];
  }

  /**
   * Start heartbeat mechanism
   */
  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      this.clients.forEach((client, clientId) => {
        if (!client.isAlive) {
          console.log(`💔 Client ${clientId} failed heartbeat check, terminating`);
          client.ws.terminate();
          this.handleClientDisconnection(clientId);
          return;
        }

        client.isAlive = false;
        try {
          client.ws.ping();
        } catch (error) {
          console.error(`Failed to ping client ${clientId}:`, error);
          this.handleClientDisconnection(clientId);
        }
      });
    }, 30000); // Check every 30 seconds
  }

  /**
   * Start cleanup routine for stale subscriptions
   */
  private startCleanupRoutine(): void {
    this.cleanupInterval = setInterval(() => {
      // Clean up stale request subscriptions (older than 1 hour)
      const now = Date.now();
      const staleThreshold = 60 * 60 * 1000; // 1 hour

      this.requestSubscriptions.forEach((subscribers, requestId) => {
        // Extract timestamp from requestId (assuming format: req_timestamp_random)
        const parts = requestId.split('_');
        if (parts.length >= 2) {
          const timestamp = parseInt(parts[1]);
          if (!isNaN(timestamp) && now - timestamp > staleThreshold) {
            console.log(`🧹 Cleaning up stale request subscription: ${requestId}`);
            this.requestSubscriptions.delete(requestId);
          }
        }
      });

      console.log(`🔍 Cleanup routine: ${this.clients.size} clients, ${this.requestSubscriptions.size} request subscriptions, ${this.serviceSubscriptions.size} service subscriptions`);
    }, 300000); // Run every 5 minutes
  }

  /**
   * Get connection statistics
   */
  public getStats(): {
    totalClients: number;
    activeClients: number;
    totalRequestSubscriptions: number;
    totalServiceSubscriptions: number;
    serviceBreakdown: Record<string, number>;
  } {
    const activeClients = Array.from(this.clients.values()).filter(client => 
      client.ws.readyState === WebSocket.OPEN
    ).length;

    const serviceBreakdown: Record<string, number> = {};
    this.serviceSubscriptions.forEach((subscribers, service) => {
      serviceBreakdown[service] = subscribers.size;
    });

    return {
      totalClients: this.clients.size,
      activeClients,
      totalRequestSubscriptions: this.requestSubscriptions.size,
      totalServiceSubscriptions: this.serviceSubscriptions.size,
      serviceBreakdown
    };
  }

  /**
   * Shutdown WebSocket service
   */
  public shutdown(): void {
    console.log('🔌 Shutting down WebSocket service...');

    // Clear intervals
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }

    // Close all client connections
    this.clients.forEach((client, clientId) => {
      client.ws.close();
    });

    // Close WebSocket server
    if (this.wss) {
      this.wss.close();
    }

    // Clear data structures
    this.clients.clear();
    this.requestSubscriptions.clear();
    this.serviceSubscriptions.clear();

    console.log('✅ WebSocket service shutdown complete');
  }
}

export default WebSocketService;
