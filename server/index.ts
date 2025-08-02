import express from "express";
import cors from "cors";
import session from "express-session";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createServer as createHttpServer } from "http";

// Import route handlers
import {
  handleSpeechToText,
  handleTranslate,
  handleTranslateDocument,
  handleSummarize,
  handleSummarizeDocument,
  handleGrammarCheck,
  handleGrammarCheckDocument,
  handleContentGeneration,
  handleChat,
  handleSmartClassification,
  handleEntityRecognition,
  handleSentimentAnalysis
} from "./routes/ai-services";

// Import WebSocket service
import WebSocketService from "./services/WebSocketService";

// ============================================================================
// SERVER CONFIGURATION
// ============================================================================

const app = express();
const server = createHttpServer(app);
const PORT = process.env.PORT || 3000;

// Initialize WebSocket service for real-time communication
const wsService = new WebSocketService(server);

// ============================================================================
// MIDDLEWARE SETUP
// ============================================================================

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-domain.com'] 
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID', 'X-Service']
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'smart-office-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Request logging and tracking middleware
app.use((req, res, next) => {
  const requestId = req.headers['x-request-id'] as string || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const service = req.headers['x-service'] as string;
  
  req.requestId = requestId;
  req.startTime = Date.now();
  
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - Request ID: ${requestId}`);
  
  // Send initial status update for tracked requests
  if (service && wsService) {
    wsService.broadcastStatus(requestId, {
      requestId,
      status: 'pending',
      eventType: 'statusUpdate',
      service,
      timestamp: Date.now()
    });
  }
  
  next();
});

// ============================================================================
// FILE UPLOAD CONFIGURATION
// ============================================================================

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024, // 500MB max file size
    files: 10 // Maximum 10 files per request
  },
  fileFilter: (req, file, cb) => {
    // Allow all file types, validation happens in individual handlers
    cb(null, true);
  }
});

// ============================================================================
// ENHANCED REQUEST WRAPPER WITH REAL-TIME UPDATES
// ============================================================================

/**
 * Wrapper function to add real-time updates to API handlers
 */
function withRealTimeUpdates(handler: Function, serviceName: string) {
  return async (req: any, res: any) => {
    const requestId = req.requestId;
    const startTime = Date.now();

    try {
      // Update status to processing
      if (wsService) {
        wsService.broadcastStatus(requestId, {
          requestId,
          status: 'processing',
          eventType: 'statusUpdate',
          service: serviceName,
          timestamp: Date.now()
        });

        // Send progress updates during processing
        const progressInterval = setInterval(() => {
          const elapsed = Date.now() - startTime;
          const estimatedProgress = Math.min(95, Math.floor(elapsed / 1000) * 10); // Rough progress estimation
          
          wsService.broadcastProgress(requestId, {
            requestId,
            stage: 'processing',
            progress: estimatedProgress,
            description: `Processing ${serviceName} request...`,
            service: serviceName
          });
        }, 2000);

        // Store interval in request for cleanup
        req.progressInterval = progressInterval;
      }

      // Execute the original handler
      await handler(req, res);

      // Clear progress interval
      if (req.progressInterval) {
        clearInterval(req.progressInterval);
      }

      // If response was successful, broadcast completion
      if (res.statusCode >= 200 && res.statusCode < 300 && wsService) {
        wsService.broadcastCompletion(requestId, serviceName, {
          success: true,
          processingTime: Date.now() - startTime
        });
      }

    } catch (error) {
      // Clear progress interval on error
      if (req.progressInterval) {
        clearInterval(req.progressInterval);
      }

      // Broadcast error
      if (wsService) {
        wsService.broadcastError(requestId, serviceName, error);
      }

      console.error(`[${serviceName}] Error for request ${requestId}:`, error);
      
      // Send error response if not already sent
      if (!res.headersSent) {
        res.status(500).json({ error: `${serviceName} service error` });
      }
    }
  };
}

// ============================================================================
// API ROUTES WITH REAL-TIME SUPPORT
// ============================================================================

// Health check endpoints
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    services: {
      speechToText: 'available',
      translation: 'available',
      summarization: 'available',
      grammarCheck: 'available',
      contentGeneration: 'available',
      chat: 'available',
      classification: 'available',
      entityRecognition: 'available',
      sentimentAnalysis: 'available'
    },
    realTime: {
      websocket: 'enabled',
      activeConnections: wsService.getStats().activeClients
    }
  });
});

app.get('/api/health/:service', (req, res) => {
  const service = req.params.service;
  res.json({ 
    service,
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    latency: Math.floor(Math.random() * 100) + 50 // Mock latency
  });
});

// WebSocket stats endpoint
app.get('/api/websocket/stats', (req, res) => {
  res.json(wsService.getStats());
});

// Request status endpoint for long polling fallback
app.get('/api/status/:requestId', (req, res) => {
  const requestId = req.params.requestId;
  
  // Mock status response (in real implementation, this would check actual request status)
  res.json({
    requestId,
    status: 'processing',
    progress: {
      stage: 'processing',
      progress: 75,
      description: 'Processing request...'
    },
    timestamp: Date.now()
  });
});

// Speech-to-Text service
app.post('/api/speech-to-text', 
  upload.single('file'), 
  withRealTimeUpdates(handleSpeechToText, 'speechToText')
);

// Translation services
app.post('/api/translate', 
  withRealTimeUpdates(handleTranslate, 'translate')
);

app.post('/api/translate-document', 
  upload.single('file'), 
  withRealTimeUpdates(handleTranslateDocument, 'translateDocument')
);

// Summarization services
app.post('/api/summarize', 
  withRealTimeUpdates(handleSummarize, 'summarize')
);

app.post('/api/summarize-document', 
  upload.single('file'), 
  withRealTimeUpdates(handleSummarizeDocument, 'summarizeDocument')
);

// Grammar check services
app.post('/api/grammar-check', 
  withRealTimeUpdates(handleGrammarCheck, 'grammarCheck')
);

app.post('/api/grammar-check-document', 
  upload.single('file'), 
  withRealTimeUpdates(handleGrammarCheckDocument, 'grammarCheckDocument')
);

// Content generation service
app.post('/api/content-generation', 
  withRealTimeUpdates(handleContentGeneration, 'contentGeneration')
);

// Chat service
app.post('/api/chat', 
  withRealTimeUpdates(handleChat, 'chat')
);

// Classification service
app.post('/api/classification', 
  upload.array('files', 5), 
  withRealTimeUpdates(handleSmartClassification, 'classification')
);

// Entity recognition service
app.post('/api/entity-recognition', 
  withRealTimeUpdates(handleEntityRecognition, 'entityRecognition')
);

// Sentiment analysis service
app.post('/api/sentiment-analysis', 
  withRealTimeUpdates(handleSentimentAnalysis, 'sentimentAnalysis')
);

// ============================================================================
// BACKWARD COMPATIBILITY ROUTES
// ============================================================================

// Legacy routes for existing frontend compatibility
app.post('/api/speechToText', upload.single('file'), withRealTimeUpdates(handleSpeechToText, 'speechToText'));
app.post('/api/translateDocument', upload.single('file'), withRealTimeUpdates(handleTranslateDocument, 'translateDocument'));
app.post('/api/summarizeDocument', upload.single('file'), withRealTimeUpdates(handleSummarizeDocument, 'summarizeDocument'));
app.post('/api/grammarCheckDocument', upload.single('file'), withRealTimeUpdates(handleGrammarCheckDocument, 'grammarCheckDocument'));

// ============================================================================
// ERROR HANDLING
// ============================================================================

// Global error handler
app.use((error: any, req: any, res: any, next: any) => {
  console.error('[GLOBAL ERROR]', error);
  
  // Broadcast error if WebSocket service is available
  if (wsService && req.requestId) {
    wsService.broadcastError(req.requestId, 'system', error);
  }
  
  if (!res.headersSent) {
    res.status(500).json({ 
      error: 'Internal server error',
      requestId: req.requestId 
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    availableEndpoints: [
      '/api/speech-to-text',
      '/api/translate',
      '/api/translate-document',
      '/api/summarize',
      '/api/summarize-document',
      '/api/grammar-check',
      '/api/grammar-check-document',
      '/api/content-generation',
      '/api/chat',
      '/api/classification',
      '/api/entity-recognition',
      '/api/sentiment-analysis'
    ]
  });
});

// ============================================================================
// SERVER STARTUP
// ============================================================================

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received, shutting down gracefully...');
  wsService.shutdown();
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('🔄 SIGINT received, shutting down gracefully...');
  wsService.shutdown();
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', error);
  // Broadcast system error
  wsService.broadcastSystemNotification({
    type: 'system_error',
    message: 'System encountered an uncaught exception',
    error: error.message
  });
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
});

// Export server creation function for testing and external usage
export function createServer() {
  return app;
}

// Start server if this file is run directly
if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`
🚀 Smart Office Server is running!
   
📊 Server Details:
   • Port: ${PORT}
   • Environment: ${process.env.NODE_ENV || 'development'}
   • WebSocket: Enabled at ws://localhost:${PORT}/ws
   
🛠️  Available Services:
   • Speech-to-Text: /api/speech-to-text
   • Translation: /api/translate, /api/translate-document
   • Summarization: /api/summarize, /api/summarize-document
   • Grammar Check: /api/grammar-check, /api/grammar-check-document
   • Content Generation: /api/content-generation
   • Chat: /api/chat
   • Classification: /api/classification
   • Entity Recognition: /api/entity-recognition
   • Sentiment Analysis: /api/sentiment-analysis
   
📡 Real-Time Features:
   • WebSocket communication for live updates
   • Long polling fallback support
   • Request progress tracking
   • Service health monitoring
   
🔍 Monitoring:
   • Health: /api/health
   • WebSocket Stats: /api/websocket/stats
   • Request Status: /api/status/:requestId
    `);
  });
}

// Extend Express Request interface for TypeScript
declare global {
  namespace Express {
    interface Request {
      requestId: string;
      startTime: number;
      progressInterval?: NodeJS.Timeout;
    }
  }
}

export default server;
