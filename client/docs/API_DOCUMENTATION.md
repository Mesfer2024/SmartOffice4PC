# Smart Office API Documentation

## Overview

The Smart Office API provides a flexible, unified interface for all AI services with real-time update capabilities. This documentation covers all available endpoints, configuration options, and integration examples.

## Table of Contents

1. [API Layer Overview](#api-layer-overview)
2. [Real-Time Communication](#real-time-communication)
3. [Service Endpoints](#service-endpoints)
4. [Configuration](#configuration)
5. [Examples](#examples)
6. [Error Handling](#error-handling)
7. [TypeScript Interfaces](#typescript-interfaces)

---

## API Layer Overview

### FlexibleAPILayer Class

The main class that handles all API communications with dynamic configuration and real-time support.

```typescript
import { flexibleAPI } from '@/utils/flexible-api-layer';

// Initialize with custom configuration
const api = new FlexibleAPILayer({
  baseURL: 'https://your-api-endpoint.com',
  realTimeConfig: {
    protocol: 'webSocket',
    updateInterval: 5000,
    fallback: 'longPolling',
    eventTypes: ['statusUpdate', 'progress', 'completion'],
    serviceScope: 'all'
  }
});
```

### Key Features

- **Dynamic Service Registration**: Add new services without code changes
- **Real-Time Updates**: WebSocket and long-polling support
- **Automatic Fallback**: Seamless failover between communication protocols
- **Request Tracking**: Monitor progress and status of all requests
- **Error Handling**: Comprehensive error management with retry logic
- **Caching**: Built-in response caching for improved performance

---

## Real-Time Communication

### WebSocket Protocol

Default real-time communication method with automatic reconnection.

```typescript
// Subscribe to service updates
flexibleAPI.initializeRealTime();

// Execute request with real-time monitoring
const response = await flexibleAPI.executeRequest({
  service: 'speechToText',
  payload: { file: audioFile },
  onProgress: (progress) => {
    console.log(`Progress: ${progress.progress}% - ${progress.description}`);
  },
  onStatusUpdate: (status) => {
    console.log(`Status: ${status.status} - ${status.eventType}`);
  }
});
```

### Long Polling Fallback

Automatic fallback when WebSocket is unavailable.

```typescript
// Configuration for long polling
const config = {
  protocol: 'longPolling' as const,
  updateInterval: 3000,
  fallback: 'none' as const,
  eventTypes: ['statusUpdate', 'completion']
};
```

---

## Service Endpoints

### Speech to Text Service

Convert audio files to text with advanced features.

#### Endpoint
- **URL**: `/api/speechToText`
- **Method**: `POST`
- **Content-Type**: `multipart/form-data`

#### Parameters

```typescript
interface SpeechToTextRequest {
  file: File;                    // Audio file (required)
  settings?: {
    language?: string;           // Language code (default: 'ar')
    dialect?: string;            // Dialect specification
    autoDetectLanguage?: boolean; // Auto-detect language
    speakerDiarization?: boolean; // Separate speakers
    includeTimestamps?: boolean;  // Include word timestamps
    includeConfidence?: boolean;  // Include confidence scores
  };
}
```

#### Example

```typescript
const audioFile = new File([audioBlob], 'recording.wav', { type: 'audio/wav' });

const response = await flexibleAPI.executeRequest({
  service: 'speechToText',
  payload: { file: audioFile },
  settings: {
    language: 'ar',
    speakerDiarization: true,
    includeTimestamps: true
  },
  onProgress: (progress) => {
    updateProgressBar(progress.progress);
  }
});

if (response.success) {
  console.log('Transcription:', response.data.transcribedText);
}
```

#### Response

```typescript
interface SpeechToTextResponse {
  transcribedText: string;
  speakers?: Speaker[];
  segments?: TranscriptionSegment[];
  metadata: {
    audioFormat: string;
    audioDuration: number;
    wordCount: number;
    confidence: number;
  };
}
```

### Translation Service

Translate text between languages with context awareness.

#### Endpoint
- **URL**: `/api/translate`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface TranslationRequest {
  text: string;                  // Text to translate (required)
  targetLanguage: string;        // Target language code (required)
  sourceLanguage?: string;       // Source language (auto-detect if not provided)
  context?: string;              // Context for better translation
  formality?: 'formal' | 'informal'; // Translation formality
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'translate',
  payload: {
    text: 'مرحباً بكم في المكتب الذكي',
    targetLanguage: 'en'
  },
  settings: {
    formality: 'formal',
    context: 'business'
  }
});

if (response.success) {
  console.log('Translation:', response.data.translation);
}
```

#### Response

```typescript
interface TranslationResponse {
  translation: string;
  detectedLanguage?: string;
  confidence: number;
  alternatives?: string[];
}
```

### Text Summarization Service

Generate concise summaries of text content.

#### Endpoint
- **URL**: `/api/summarize`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface SummarizationRequest {
  text: string;                  // Text to summarize (required)
  maxLength?: number;            // Maximum summary length (words)
  style?: 'bullet' | 'paragraph'; // Summary style
  language?: string;             // Output language
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'summarize',
  payload: {
    text: longDocument
  },
  settings: {
    maxLength: 200,
    style: 'bullet',
    language: 'ar'
  }
});
```

### Grammar Check Service

Check and correct grammar and spelling errors.

#### Endpoint
- **URL**: `/api/grammarCheck`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface GrammarCheckRequest {
  text: string;                  // Text to check (required)
  language?: string;             // Text language (default: 'ar')
  autoCorrect?: boolean;         // Apply automatic corrections
  suggestions?: boolean;         // Include suggestions
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'grammarCheck',
  payload: {
    text: textToCheck
  },
  settings: {
    language: 'ar',
    autoCorrect: true,
    suggestions: true
  }
});
```

### Content Generation Service

Generate content based on topics and types.

#### Endpoint
- **URL**: `/api/contentGeneration`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface ContentGenerationRequest {
  topic: string;                 // Content topic (required)
  contentType: string;           // Type of content (required)
  length?: 'short' | 'medium' | 'long'; // Content length
  style?: string;                // Writing style
  audience?: string;             // Target audience
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'contentGeneration',
  payload: {
    topic: 'الذكاء الاصطناعي في التعليم',
    contentType: 'article'
  },
  settings: {
    length: 'medium',
    style: 'formal',
    audience: 'educators'
  }
});
```

### Chat Service

Interactive chat with specialized AI assistants.

#### Endpoint
- **URL**: `/api/chat`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface ChatRequest {
  messages: ChatMessage[];       // Conversation history (required)
  assistantId?: string;          // Assistant type (default: 'general')
  context?: string;              // Additional context
  temperature?: number;          // Response creativity (0-1)
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'chat',
  payload: {
    messages: [
      { role: 'user', content: 'ما هي أفضل ممارسات الأمن السيبراني؟' }
    ],
    assistantId: 'cybersecurity'
  },
  settings: {
    temperature: 0.7
  }
});
```

### Classification Service

Classify documents and text into categories.

#### Endpoint
- **URL**: `/api/classification`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface ClassificationRequest {
  text: string;                  // Text to classify (required)
  categories?: string[];         // Custom categories
  confidenceThreshold?: number;  // Minimum confidence (default: 0.8)
  includeSubCategories?: boolean; // Include sub-classifications
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'classification',
  payload: {
    text: documentText,
    categories: ['وثائق رسمية', 'مراسلات', 'تقارير']
  },
  settings: {
    confidenceThreshold: 0.9,
    includeSubCategories: true
  }
});
```

### Entity Recognition Service

Extract named entities from text.

#### Endpoint
- **URL**: `/api/entityRecognition`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface EntityRecognitionRequest {
  text: string;                  // Text to analyze (required)
  entityTypes?: string[];        // Specific entity types to extract
  includeConfidence?: boolean;   // Include confidence scores
  language?: string;             // Text language
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'entityRecognition',
  payload: {
    text: textToAnalyze
  },
  settings: {
    entityTypes: ['PERSON', 'ORGANIZATION', 'LOCATION'],
    includeConfidence: true,
    language: 'ar'
  }
});
```

### Sentiment Analysis Service

Analyze sentiment and emotions in text.

#### Endpoint
- **URL**: `/api/sentimentAnalysis`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Parameters

```typescript
interface SentimentAnalysisRequest {
  text: string;                  // Text to analyze (required)
  includeEmotions?: boolean;     // Include emotion analysis
  granularity?: 'document' | 'sentence'; // Analysis granularity
  language?: string;             // Text language
}
```

#### Example

```typescript
const response = await flexibleAPI.executeRequest({
  service: 'sentimentAnalysis',
  payload: {
    text: customerFeedback
  },
  settings: {
    includeEmotions: true,
    granularity: 'sentence',
    language: 'ar'
  }
});
```

---

## Configuration

### Dynamic Service Registration

Register new services without modifying core code:

```typescript
// Register a custom service
flexibleAPI.registerService('customService', {
  serviceName: 'customService',
  modelSupport: ['custom-model-v1', 'custom-model-v2'],
  settingsMapping: 'customSettings',
  customEndpoint: '/api/custom-service',
  requiresAuth: true,
  maxPayloadSize: 10 * 1024 * 1024 // 10MB
});

// Use the custom service
const response = await flexibleAPI.executeRequest({
  service: 'customService',
  payload: { data: customData },
  settings: { model: 'custom-model-v1' }
});
```

### Real-Time Configuration

```typescript
const realTimeConfig = {
  protocol: 'webSocket',         // 'webSocket' | 'longPolling'
  updateInterval: 5000,          // Update interval in milliseconds
  fallback: 'longPolling',       // Fallback protocol
  eventTypes: [                  // Event types to monitor
    'statusUpdate',
    'progress',
    'completion'
  ],
  serviceScope: 'all',           // 'all' | specific service array
  reconnectAttempts: 5,          // WebSocket reconnection attempts
  heartbeatInterval: 30000       // Heartbeat interval
};
```

---

## Examples

### Complete Speech-to-Text Workflow

```typescript
import { flexibleAPI } from '@/utils/flexible-api-layer';

async function processAudioFile(audioFile: File) {
  try {
    // Initialize real-time communication
    flexibleAPI.initializeRealTime();

    // Track processing stages
    const stages = ['upload', 'processing', 'transcription', 'completion'];
    let currentStage = 0;

    const response = await flexibleAPI.executeRequest({
      service: 'speechToText',
      payload: { file: audioFile },
      settings: {
        language: 'ar',
        speakerDiarization: true,
        includeTimestamps: true,
        includeConfidence: true
      },
      onProgress: (progress) => {
        console.log(`Stage: ${stages[currentStage]} - Progress: ${progress.progress}%`);
        updateUI(progress);
      },
      onStatusUpdate: (status) => {
        if (status.eventType === 'statusUpdate') {
          currentStage = Math.min(currentStage + 1, stages.length - 1);
        }
        console.log(`Status: ${status.status}`);
      }
    });

    if (response.success) {
      // Process transcription result
      const transcription = response.data;
      console.log('Transcription completed:', transcription.transcribedText);
      
      // Save to local storage or send to another service
      saveTranscription(transcription);
      
      return transcription;
    } else {
      throw new Error(response.error);
    }

  } catch (error) {
    console.error('Speech-to-text processing failed:', error);
    showErrorNotification(error.message);
  }
}

function updateUI(progress: ProgressUpdate) {
  const progressBar = document.getElementById('progress-bar') as HTMLProgressElement;
  const statusText = document.getElementById('status-text') as HTMLElement;
  
  if (progressBar) {
    progressBar.value = progress.progress;
  }
  
  if (statusText) {
    statusText.textContent = progress.description;
  }
}

function saveTranscription(transcription: any) {
  localStorage.setItem(`transcription_${Date.now()}`, JSON.stringify(transcription));
}
```

### Multi-Service Workflow

```typescript
async function processDocument(documentText: string) {
  const results = {
    classification: null,
    entities: null,
    sentiment: null,
    summary: null
  };

  try {
    // Execute multiple services in parallel
    const [
      classificationResponse,
      entitiesResponse,
      sentimentResponse
    ] = await Promise.all([
      flexibleAPI.executeRequest({
        service: 'classification',
        payload: { text: documentText },
        settings: { confidenceThreshold: 0.85 }
      }),
      flexibleAPI.executeRequest({
        service: 'entityRecognition',
        payload: { text: documentText },
        settings: { includeConfidence: true }
      }),
      flexibleAPI.executeRequest({
        service: 'sentimentAnalysis',
        payload: { text: documentText },
        settings: { includeEmotions: true }
      })
    ]);

    // Store results
    results.classification = classificationResponse.data;
    results.entities = entitiesResponse.data;
    results.sentiment = sentimentResponse.data;

    // Generate summary based on classification
    if (classificationResponse.success) {
      const summaryResponse = await flexibleAPI.executeRequest({
        service: 'summarize',
        payload: { text: documentText },
        settings: {
          maxLength: 150,
          style: 'paragraph',
          context: results.classification.category
        }
      });
      
      results.summary = summaryResponse.data;
    }

    return results;

  } catch (error) {
    console.error('Document processing failed:', error);
    throw error;
  }
}
```

### Real-Time Chat Integration

```typescript
class ChatInterface {
  private conversationHistory: ChatMessage[] = [];

  async sendMessage(message: string, assistantId: string = 'general') {
    // Add user message to history
    this.conversationHistory.push({
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    });

    try {
      const response = await flexibleAPI.executeRequest({
        service: 'chat',
        payload: {
          messages: this.conversationHistory,
          assistantId
        },
        settings: {
          temperature: 0.7
        },
        onStatusUpdate: (status) => {
          this.updateChatStatus(status);
        }
      });

      if (response.success) {
        // Add assistant response to history
        this.conversationHistory.push({
          role: 'assistant',
          content: response.data.reply,
          timestamp: response.data.timestamp
        });

        this.displayMessage(response.data.reply, 'assistant');
        return response.data.reply;
      } else {
        throw new Error(response.error);
      }

    } catch (error) {
      this.displayError(`Chat error: ${error.message}`);
      throw error;
    }
  }

  private updateChatStatus(status: StatusUpdate) {
    const statusElement = document.getElementById('chat-status');
    if (statusElement) {
      statusElement.textContent = status.status === 'processing' 
        ? 'Assistant is typing...' 
        : '';
    }
  }

  private displayMessage(content: string, role: 'user' | 'assistant') {
    const chatContainer = document.getElementById('chat-messages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${role}`;
    messageElement.textContent = content;
    chatContainer?.appendChild(messageElement);
  }

  private displayError(error: string) {
    console.error(error);
    // Show error in chat interface
  }
}
```

---

## Error Handling

### Error Types and Responses

```typescript
interface APIError {
  code: string;
  message: string;
  details?: any;
  requestId: string;
  timestamp: string;
}

// Common error codes
const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR'
};
```

### Error Handling Best Practices

```typescript
async function robustAPICall(request: APIRequest) {
  try {
    const response = await flexibleAPI.executeRequest(request);
    return response;
  } catch (error) {
    // Log error for debugging
    console.error('API call failed:', error);

    // Handle specific error types
    if (error.code === ERROR_CODES.TIMEOUT_ERROR) {
      // Retry with longer timeout
      return flexibleAPI.executeRequest({
        ...request,
        timeout: request.timeout ? request.timeout * 2 : 60000
      });
    } else if (error.code === ERROR_CODES.SERVICE_UNAVAILABLE) {
      // Try alternative service or show maintenance message
      showMaintenanceMessage();
    } else if (error.code === ERROR_CODES.RATE_LIMIT_EXCEEDED) {
      // Implement exponential backoff
      await delay(5000);
      return robustAPICall(request);
    }

    // Re-throw if can't handle
    throw error;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

---

## TypeScript Interfaces

### Core Interfaces

```typescript
// API Request/Response interfaces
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

// Real-time communication interfaces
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

// Configuration interfaces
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
```

### Service-Specific Interfaces

```typescript
// Speech-to-Text interfaces
export interface TranscriptionSettings {
  language: string;
  dialect?: string;
  autoDetectLanguage: boolean;
  autoDetectDialect: boolean;
  speakerDiarization: boolean;
  speakerCount: string;
  includeTimestamps: boolean;
  includeConfidence: boolean;
  detectEmotions: boolean;
  profanityFilter: boolean;
  punctuationMode: 'auto' | 'manual' | 'off';
}

export interface TranscriptionResult {
  id: string;
  status: 'processing' | 'completed' | 'error';
  progress: number;
  segments: TranscriptionSegment[];
  speakers: Speaker[];
  detectedLanguage?: string;
  detectedDialect?: string;
  overallConfidence: number;
  processingTime: number;
  metadata: {
    audioFormat: string;
    audioDuration: number;
    audioSize: number;
    wordCount: number;
    speakerCount: number;
  };
}

// Translation interfaces
export interface TranslationRequest {
  text: string;
  targetLanguage: string;
  sourceLanguage?: string;
  context?: string;
  formality?: 'formal' | 'informal';
}

export interface TranslationResponse {
  translation: string;
  detectedLanguage?: string;
  confidence: number;
  alternatives?: string[];
}

// And more service-specific interfaces...
```

---

## Service Health Monitoring

### Health Check Endpoints

```typescript
// Get overall system health
const healthStatus = await flexibleAPI.getServiceHealth();
console.log('Service health:', healthStatus);

// Example response:
{
  "speechToText": { "status": "healthy", "latency": 145 },
  "translate": { "status": "healthy", "latency": 89 },
  "summarize": { "status": "unhealthy" },
  "grammarCheck": { "status": "healthy", "latency": 112 }
}
```

### Connection Testing

```typescript
// Test connection to specific service
try {
  const connectionTest = await flexibleAPI.testConnection();
  if (connectionTest.success) {
    console.log(`Connected to ${connectionTest.provider} (${connectionTest.latency}ms)`);
  }
} catch (error) {
  console.error('Connection test failed:', error);
}
```

---

## Rate Limiting and Quotas

### Request Limits

Each service has specific rate limits and quotas:

- **Speech-to-Text**: 10 requests/minute, 100MB/day
- **Translation**: 1000 requests/hour, 50MB text/day
- **Summarization**: 500 requests/hour
- **Chat**: 100 messages/hour per assistant
- **Classification**: 1000 requests/hour
- **Entity Recognition**: 1000 requests/hour
- **Sentiment Analysis**: 1000 requests/hour

### Handling Rate Limits

```typescript
// Automatic retry with exponential backoff
const response = await flexibleAPI.executeRequest({
  service: 'translate',
  payload: { text: 'Hello', targetLanguage: 'ar' },
  retryOnRateLimit: true,
  maxRetries: 3
});
```

---

## Security Considerations

### Authentication

```typescript
// Set API key for authenticated requests
flexibleAPI.setAuthToken('your-api-key-here');

// Use service-specific authentication
await flexibleAPI.executeRequest({
  service: 'premiumService',
  payload: data,
  headers: {
    'Authorization': 'Bearer your-premium-token'
  }
});
```

### Data Privacy

- All requests are logged for debugging purposes
- Sensitive data is automatically masked in logs
- Local processing preferred for sensitive content
- GDPR compliance for EU users

---

This documentation covers the complete Smart Office API system. For additional help or feature requests, please contact the development team.
