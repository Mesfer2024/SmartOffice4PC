/**
 * Flexible API layer for all services with real-time support
 * Purpose: Unified interface for all AI services with dynamic configuration
 * Supports: Dynamic service endpoints, real-time updates, WebSocket communication
 */

import { ErrorHandler } from './error-handling';
import { InputValidator } from './input-validation';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface APIEndpointConfig {
  serviceName: string;
  endpoint: string;
  method: 'POST' | 'GET';
  payloadFormat: 'json' | 'formData';
  timeout?: number;
  retryAttempts?: number;
  supportedModels?: string[];
  settings?: Record<string, any>;
}

export interface DynamicServiceConfig {
  serviceName: string;
  modelSupport: string | string[];
  settingsMapping: string;
  customEndpoint?: string;
  fallbackProvider?: string;
  requiresAuth?: boolean;
  maxPayloadSize?: number;
}

export interface RealTimeConfig {
  protocol: 'webSocket' | 'longPolling';
  updateInterval: number;
  fallback: 'longPolling' | 'none';
  eventTypes: string[];
  serviceScope: string | string[];
  reconnectAttempts?: number;
  heartbeatInterval?: number;
}

export interface APIRequest {
  service: string;
  endpoint?: string;
  payload: any;
  settings?: Record<string, any>;
  onProgress?: (progress: ProgressUpdate) => void;
  onStatusUpdate?: (status: StatusUpdate) => void;
  headers?: Record<string, string>;
  timeout?: number;
}

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  metadata?: {
    requestId: string;
    processingTime: number;
    provider: string;
    model?: string;
    timestamp: string;
  };
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress?: number;
}

export interface ProgressUpdate {
  requestId: string;
  stage: string;
  progress: number;
  description: string;
  timestamp: number;
}

export interface StatusUpdate {
  requestId: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  eventType: 'statusUpdate' | 'progress' | 'completion';
  data?: any;
  timestamp: number;
}

export interface WebSocketMessage {
  type: 'progress' | 'status' | 'completion' | 'heartbeat' | 'error';
  requestId: string;
  data: any;
  timestamp: number;
}

// ============================================================================
// MAIN API LAYER CLASS
// ============================================================================

export class FlexibleAPILayer {
  private baseURL: string;
  private endpointConfigs: Map<string, APIEndpointConfig> = new Map();
  private serviceConfigs: Map<string, DynamicServiceConfig> = new Map();
  private realTimeConfig: RealTimeConfig;
  private websocket: WebSocket | null = null;
  private requestCallbacks: Map<string, {
    onProgress?: (progress: ProgressUpdate) => void;
    onStatusUpdate?: (status: StatusUpdate) => void;
  }> = new Map();
  private longPollingIntervals: Map<string, number> = new Map();
  private errorHandler: ErrorHandler;
  private validator: InputValidator;
  private isOnline: boolean = true;

  constructor(config: {
    baseURL: string;
    realTimeConfig: RealTimeConfig;
  }) {
    this.baseURL = config.baseURL;
    this.realTimeConfig = config.realTimeConfig;
    this.errorHandler = new ErrorHandler();
    this.validator = new InputValidator();
    
    this.initializeDefaultEndpoints();
    this.setupNetworkMonitoring();
  }

  // ============================================================================
  // INITIALIZATION AND CONFIGURATION
  // ============================================================================

  /**
   * Initialize default API endpoints for all services
   */
  private initializeDefaultEndpoints(): void {
    const defaultEndpoints: APIEndpointConfig[] = [
      {
        serviceName: 'speechToText',
        endpoint: '/api/speech-to-text',
        method: 'POST',
        payloadFormat: 'formData',
        timeout: 300000,
        retryAttempts: 3,
        supportedModels: ['whisper', 'azure-speech', 'google-speech'],
        settings: { language: 'ar', includeTimestamps: true }
      },
      {
        serviceName: 'translate',
        endpoint: '/api/translate',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 30000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b', 'gpt-3.5-turbo', 'claude-3'],
        settings: { targetLanguage: 'en' }
      },
      {
        serviceName: 'summarize',
        endpoint: '/api/summarize',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 60000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b', 'gpt-4', 'claude-3'],
        settings: { maxLength: 500 }
      },
      {
        serviceName: 'grammarCheck',
        endpoint: '/api/grammar-check',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 45000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b', 'gpt-3.5-turbo'],
        settings: { language: 'ar' }
      },
      {
        serviceName: 'contentGeneration',
        endpoint: '/api/content-generation',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 90000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b', 'gpt-4', 'claude-3'],
        settings: { contentType: 'article' }
      },
      {
        serviceName: 'chat',
        endpoint: '/api/chat',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 30000,
        retryAttempts: 1,
        supportedModels: ['qwen2:7b', 'gpt-3.5-turbo'],
        settings: { assistantId: 'general' }
      },
      {
        serviceName: 'classification',
        endpoint: '/api/classification',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 45000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b'],
        settings: { confidenceThreshold: 0.8 }
      },
      {
        serviceName: 'entityRecognition',
        endpoint: '/api/entity-recognition',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 45000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b'],
        settings: { includeConfidence: true }
      },
      {
        serviceName: 'sentimentAnalysis',
        endpoint: '/api/sentiment-analysis',
        method: 'POST',
        payloadFormat: 'json',
        timeout: 30000,
        retryAttempts: 2,
        supportedModels: ['qwen2:7b'],
        settings: { includeEmotions: true }
      }
    ];

    defaultEndpoints.forEach(config => {
      this.endpointConfigs.set(config.serviceName, config);
    });
  }

  /**
   * Register a new service endpoint dynamically
   * @param serviceName - Name of the service
   * @param config - Dynamic configuration for the service
   */
  public registerService(serviceName: string, config: DynamicServiceConfig): void {
    try {
      this.serviceConfigs.set(serviceName, config);

      // Create or update endpoint config
      const endpointConfig: APIEndpointConfig = {
        serviceName,
        endpoint: config.customEndpoint || `/api/${serviceName}`,
        method: 'POST',
        payloadFormat: 'json',
        timeout: 30000,
        retryAttempts: 2,
        supportedModels: Array.isArray(config.modelSupport) ? config.modelSupport : [config.modelSupport],
        settings: {}
      };

      this.endpointConfigs.set(serviceName, endpointConfig);
      console.log(`✅ Service registered: ${serviceName}`);
    } catch (error) {
      this.errorHandler.handleError(error as Error, `registerService(${serviceName})`);
    }
  }

  // ============================================================================
  // API REQUEST METHODS
  // ============================================================================

  /**
   * Execute API request with flexible configuration
   * @param request - API request configuration
   * @returns Promise with API response
   */
  public async executeRequest<T = any>(request: APIRequest): Promise<APIResponse<T>> {
    const requestId = this.generateRequestId();
    
    try {
      // Validate input
      const validation = this.validator.validateAPIRequest(request);
      if (!validation.isValid) {
        throw new Error(`Invalid request: ${validation.errors.join(', ')}`);
      }

      // Get endpoint configuration
      const endpointConfig = this.getEndpointConfig(request.service);
      if (!endpointConfig) {
        throw new Error(`Service not found: ${request.service}`);
      }

      // Setup real-time monitoring
      if (request.onProgress || request.onStatusUpdate) {
        this.setupRealTimeMonitoring(requestId, {
          onProgress: request.onProgress,
          onStatusUpdate: request.onStatusUpdate
        });
      }

      // Send initial status update
      this.sendStatusUpdate(requestId, {
        requestId,
        status: 'pending',
        eventType: 'statusUpdate',
        timestamp: Date.now()
      });

      // Execute request
      const startTime = Date.now();
      const response = await this.makeAPICall<T>(requestId, endpointConfig, request);
      const processingTime = Date.now() - startTime;

      // Send completion status
      this.sendStatusUpdate(requestId, {
        requestId,
        status: 'completed',
        eventType: 'completion',
        data: response.data,
        timestamp: Date.now()
      });

      return {
        ...response,
        metadata: {
          requestId,
          processingTime,
          provider: endpointConfig.serviceName,
          timestamp: new Date().toISOString()
        }
      };

    } catch (error) {
      const errorResponse: APIResponse<T> = {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        status: 'error',
        metadata: {
          requestId,
          processingTime: 0,
          provider: request.service,
          timestamp: new Date().toISOString()
        }
      };

      // Send error status
      this.sendStatusUpdate(requestId, {
        requestId,
        status: 'error',
        eventType: 'statusUpdate',
        data: { error: errorResponse.error },
        timestamp: Date.now()
      });

      this.errorHandler.handleError(error as Error, `executeRequest(${request.service})`);
      return errorResponse;
    } finally {
      // Cleanup
      this.requestCallbacks.delete(requestId);
    }
  }

  /**
   * Make the actual API call
   */
  private async makeAPICall<T>(
    requestId: string,
    config: APIEndpointConfig,
    request: APIRequest
  ): Promise<APIResponse<T>> {
    const url = `${this.baseURL}${request.endpoint || config.endpoint}`;
    
    // Update status to processing
    this.sendStatusUpdate(requestId, {
      requestId,
      status: 'processing',
      eventType: 'statusUpdate',
      timestamp: Date.now()
    });

    // Prepare request options
    const requestOptions: RequestInit = {
      method: config.method,
      headers: {
        ...request.headers,
        'X-Request-ID': requestId,
        'X-Service': config.serviceName
      },
      signal: AbortSignal.timeout(request.timeout || config.timeout || 30000)
    };

    // Prepare body based on payload format
    if (config.payloadFormat === 'json') {
      requestOptions.headers = {
        ...requestOptions.headers,
        'Content-Type': 'application/json'
      };
      requestOptions.body = JSON.stringify({
        ...request.payload,
        settings: { ...config.settings, ...request.settings }
      });
    } else if (config.payloadFormat === 'formData') {
      const formData = new FormData();
      Object.entries(request.payload).forEach(([key, value]) => {
        if (value instanceof File || value instanceof Blob) {
          formData.append(key, value);
        } else {
          formData.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
        }
      });
      
      if (request.settings) {
        formData.append('settings', JSON.stringify({ ...config.settings, ...request.settings }));
      }
      
      requestOptions.body = formData;
    }

    // Execute request with retry logic
    let lastError: Error | null = null;
    const maxRetries = config.retryAttempts || 1;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const response = await fetch(url, requestOptions);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        
        return {
          success: true,
          data,
          status: 'completed'
        };

      } catch (error) {
        lastError = error as Error;
        
        if (attempt < maxRetries) {
          console.warn(`Request failed (attempt ${attempt}/${maxRetries}), retrying...`);
          await this.delay(1000 * attempt); // Exponential backoff
        }
      }
    }

    throw lastError || new Error('Request failed after all retry attempts');
  }

  // ============================================================================
  // REAL-TIME COMMUNICATION
  // ============================================================================

  /**
   * Initialize real-time communication
   */
  public initializeRealTime(): void {
    if (this.realTimeConfig.protocol === 'webSocket') {
      this.setupWebSocket();
    }
    console.log(`✅ Real-time communication initialized: ${this.realTimeConfig.protocol}`);
  }

  /**
   * Setup WebSocket connection for real-time updates
   */
  private setupWebSocket(): void {
    try {
      const wsUrl = this.baseURL.replace(/^http/, 'ws') + '/ws';
      this.websocket = new WebSocket(wsUrl);

      this.websocket.onopen = () => {
        console.log('✅ WebSocket connected');
        this.startHeartbeat();
      };

      this.websocket.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          this.handleWebSocketMessage(message);
        } catch (error) {
          console.error('Invalid WebSocket message:', error);
        }
      };

      this.websocket.onclose = () => {
        console.warn('⚠️ WebSocket disconnected');
        this.handleWebSocketReconnect();
      };

      this.websocket.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.fallbackToLongPolling();
      };

    } catch (error) {
      console.error('Failed to setup WebSocket:', error);
      this.fallbackToLongPolling();
    }
  }

  /**
   * Handle WebSocket message
   */
  private handleWebSocketMessage(message: WebSocketMessage): void {
    const callbacks = this.requestCallbacks.get(message.requestId);
    if (!callbacks) return;

    switch (message.type) {
      case 'progress':
        if (callbacks.onProgress) {
          callbacks.onProgress(message.data as ProgressUpdate);
        }
        break;

      case 'status':
        if (callbacks.onStatusUpdate) {
          callbacks.onStatusUpdate(message.data as StatusUpdate);
        }
        break;

      case 'completion':
        if (callbacks.onStatusUpdate) {
          callbacks.onStatusUpdate({
            requestId: message.requestId,
            status: 'completed',
            eventType: 'completion',
            data: message.data,
            timestamp: message.timestamp
          });
        }
        break;

      case 'error':
        if (callbacks.onStatusUpdate) {
          callbacks.onStatusUpdate({
            requestId: message.requestId,
            status: 'error',
            eventType: 'statusUpdate',
            data: { error: message.data.error },
            timestamp: message.timestamp
          });
        }
        break;
    }
  }

  /**
   * Setup real-time monitoring for a request
   */
  private setupRealTimeMonitoring(
    requestId: string,
    callbacks: {
      onProgress?: (progress: ProgressUpdate) => void;
      onStatusUpdate?: (status: StatusUpdate) => void;
    }
  ): void {
    this.requestCallbacks.set(requestId, callbacks);

    // If WebSocket not available, use long polling
    if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
      this.setupLongPolling(requestId, callbacks);
    }
  }

  /**
   * Setup long polling for real-time updates
   */
  private setupLongPolling(
    requestId: string,
    callbacks: {
      onProgress?: (progress: ProgressUpdate) => void;
      onStatusUpdate?: (status: StatusUpdate) => void;
    }
  ): void {
    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`${this.baseURL}/api/status/${requestId}`);
        if (response.ok) {
          const status = await response.json();
          
          if (callbacks.onProgress && status.progress) {
            callbacks.onProgress(status.progress);
          }
          
          if (callbacks.onStatusUpdate) {
            callbacks.onStatusUpdate(status);
          }
          
          // Stop polling if completed or error
          if (status.status === 'completed' || status.status === 'error') {
            clearInterval(pollInterval);
            this.longPollingIntervals.delete(requestId);
          }
        }
      } catch (error) {
        console.error('Long polling error:', error);
      }
    }, this.realTimeConfig.updateInterval);

    this.longPollingIntervals.set(requestId, pollInterval);
  }

  /**
   * Fallback to long polling when WebSocket fails
   */
  private fallbackToLongPolling(): void {
    if (this.realTimeConfig.fallback === 'longPolling') {
      console.log('🔄 Falling back to long polling');
      // Continue with existing long polling intervals
    }
  }

  /**
   * Handle WebSocket reconnection
   */
  private handleWebSocketReconnect(): void {
    const maxReconnectAttempts = this.realTimeConfig.reconnectAttempts || 5;
    let reconnectAttempt = 0;

    const reconnect = () => {
      if (reconnectAttempt < maxReconnectAttempts) {
        reconnectAttempt++;
        console.log(`🔄 Reconnecting WebSocket (attempt ${reconnectAttempt}/${maxReconnectAttempts})`);
        
        setTimeout(() => {
          this.setupWebSocket();
        }, Math.pow(2, reconnectAttempt) * 1000); // Exponential backoff
      } else {
        console.warn('⚠️ Max reconnection attempts reached, falling back to long polling');
        this.fallbackToLongPolling();
      }
    };

    reconnect();
  }

  /**
   * Start WebSocket heartbeat
   */
  private startHeartbeat(): void {
    const heartbeatInterval = this.realTimeConfig.heartbeatInterval || 30000;
    
    setInterval(() => {
      if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
        this.websocket.send(JSON.stringify({
          type: 'heartbeat',
          timestamp: Date.now()
        }));
      }
    }, heartbeatInterval);
  }

  // ============================================================================
  // UTILITY METHODS
  // ============================================================================

  /**
   * Send status update to callbacks
   */
  private sendStatusUpdate(requestId: string, status: StatusUpdate): void {
    const callbacks = this.requestCallbacks.get(requestId);
    if (callbacks?.onStatusUpdate) {
      callbacks.onStatusUpdate(status);
    }
  }

  /**
   * Get endpoint configuration for a service
   */
  private getEndpointConfig(serviceName: string): APIEndpointConfig | null {
    return this.endpointConfigs.get(serviceName) || null;
  }

  /**
   * Generate unique request ID
   */
  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Setup network monitoring
   */
  private setupNetworkMonitoring(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        this.isOnline = true;
        console.log('✅ Network connection restored');
        if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
          this.setupWebSocket();
        }
      });

      window.addEventListener('offline', () => {
        this.isOnline = false;
        console.warn('⚠️ Network connection lost');
      });
    }
  }

  /**
   * Delay utility for retry logic
   */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get service status and health
   */
  public async getServiceHealth(): Promise<Record<string, { status: 'healthy' | 'unhealthy' | 'unknown'; latency?: number }>> {
    const health: Record<string, { status: 'healthy' | 'unhealthy' | 'unknown'; latency?: number }> = {};

    for (const [serviceName, config] of this.endpointConfigs) {
      try {
        const startTime = Date.now();
        const response = await fetch(`${this.baseURL}${config.endpoint}/health`, {
          method: 'GET',
          signal: AbortSignal.timeout(5000)
        });
        
        const latency = Date.now() - startTime;
        health[serviceName] = {
          status: response.ok ? 'healthy' : 'unhealthy',
          latency
        };
      } catch (error) {
        health[serviceName] = { status: 'unhealthy' };
      }
    }

    return health;
  }

  /**
   * Cleanup resources
   */
  public cleanup(): void {
    // Close WebSocket
    if (this.websocket) {
      this.websocket.close();
      this.websocket = null;
    }

    // Clear long polling intervals
    this.longPollingIntervals.forEach((interval) => {
      clearInterval(interval);
    });
    this.longPollingIntervals.clear();

    // Clear callbacks
    this.requestCallbacks.clear();
  }
}

// ============================================================================
// EXTENSIONS TO INPUT VALIDATOR
// ============================================================================

declare module './input-validation' {
  interface InputValidator {
    validateAPIRequest(request: APIRequest): { isValid: boolean; errors: string[] };
  }
}

// Extend InputValidator with API request validation
InputValidator.prototype.validateAPIRequest = function(request: APIRequest): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validate service name
  if (!request.service || typeof request.service !== 'string') {
    errors.push('Service name is required');
  }

  // Validate payload
  if (!request.payload) {
    errors.push('Payload is required');
  }

  // Validate timeout if provided
  if (request.timeout && (typeof request.timeout !== 'number' || request.timeout <= 0)) {
    errors.push('Timeout must be a positive number');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// ============================================================================
// SINGLETON INSTANCE
// ============================================================================

export const flexibleAPI = new FlexibleAPILayer({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000',
  realTimeConfig: {
    protocol: 'webSocket',
    updateInterval: 5000,
    fallback: 'longPolling',
    eventTypes: ['statusUpdate', 'progress', 'completion'],
    serviceScope: 'all',
    reconnectAttempts: 5,
    heartbeatInterval: 30000
  }
});

export default flexibleAPI;
