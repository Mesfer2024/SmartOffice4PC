/**
 * Enhanced API Functions with Comprehensive JSDoc Documentation
 * 
 * Purpose: Provide well-documented, flexible API functions for all services
 * Supports: All Smart Office services with real-time updates and error handling
 * 
 * @fileoverview Enhanced API layer with comprehensive documentation and examples
 * @version 2.0.0
 * @author Smart Office Development Team
 */

import { flexibleAPI, APIRequest, APIResponse } from './flexible-api-layer';
import { ErrorHandler } from './error-handling';
import { InputValidator } from './input-validation';
import { handleServiceError, validateSettings } from './errorHandler';

// ============================================================================
// SPEECH TO TEXT SERVICE
// ============================================================================

/**
 * Convert audio files to text with advanced features and real-time progress
 * 
 * @description This function processes audio files using state-of-the-art speech recognition
 * technology with support for multiple languages, speaker separation, and real-time monitoring.
 * 
 * @param {File} file - Audio file to be processed (WAV, MP3, M4A, FLAC supported)
 * @param {Object} settings - Transcription configuration options
 * @param {string} [settings.language='ar'] - Language code (ar, en, fr, es, etc.)
 * @param {string} [settings.dialect] - Specific dialect (ar-SA, ar-EG, en-US, etc.)
 * @param {boolean} [settings.autoDetectLanguage=false] - Auto-detect audio language
 * @param {boolean} [settings.speakerDiarization=false] - Separate different speakers
 * @param {boolean} [settings.includeTimestamps=true] - Include word-level timestamps
 * @param {boolean} [settings.includeConfidence=true] - Include confidence scores
 * @param {Function} [onProgress] - Progress callback function
 * @param {Function} [onStatusUpdate] - Status update callback function
 * 
 * @returns {Promise<APIResponse>} Transcription result with text, speakers, and metadata
 * 
 * @throws {Error} When file validation fails or service is unavailable
 * 
 * @example
 * ```typescript
 * // Basic usage
 * const audioFile = new File([audioBlob], 'recording.wav', { type: 'audio/wav' });
 * const result = await speechToText(audioFile);
 * console.log('Transcription:', result.data.transcribedText);
 * 
 * // Advanced usage with speaker separation
 * const result = await speechToText(audioFile, {
 *   language: 'ar',
 *   speakerDiarization: true,
 *   includeTimestamps: true
 * }, (progress) => {
 *   console.log(`Progress: ${progress.progress}%`);
 * });
 * 
 * // Handle speakers
 * if (result.data.speakers) {
 *   result.data.speakers.forEach(speaker => {
 *     console.log(`${speaker.name}: ${speaker.segments.length} segments`);
 *   });
 * }
 * ```
 * 
 * @supportedServices Local Whisper, Azure Speech, Google Speech-to-Text
 * @errorCodes FILE_TOO_LARGE, UNSUPPORTED_FORMAT, SERVICE_UNAVAILABLE
 */
export async function speechToText(
  file: File,
  settings: {
    language?: string;
    dialect?: string;
    autoDetectLanguage?: boolean;
    speakerDiarization?: boolean;
    includeTimestamps?: boolean;
    includeConfidence?: boolean;
  } = {},
  onProgress?: (progress: any) => void,
  onStatusUpdate?: (status: any) => void
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings first using centralized validator
    if (!validateSettings('speechToText', settings)) {
      const error = new Error('Invalid settings for speech-to-text service');
      return handleServiceError('speechToText', error);
    }

    // Validate input file
    const fileValidation = validator.validateFile(file, {
      allowedTypes: ['audio/wav', 'audio/mp3', 'audio/m4a', 'audio/flac'],
      maxSize: 500 * 1024 * 1024, // 500MB
      required: true
    });

    if (!fileValidation.isValid) {
      const error = new Error(`File validation failed: ${fileValidation.errors.join(', ')}`);
      return handleServiceError('speechToText', error);
    }

    // Prepare request
    const request: APIRequest = {
      service: 'speechToText',
      payload: { file },
      settings: {
        language: 'ar',
        includeTimestamps: true,
        includeConfidence: true,
        ...settings
      },
      onProgress,
      onStatusUpdate,
      timeout: 300000 // 5 minutes
    };

    // Execute request
    const response = await flexibleAPI.executeRequest(request);
    
    if (!response.success) {
      throw new Error(response.error || 'Speech-to-text processing failed');
    }

    return response;

  } catch (error) {
    const result = handleServiceError('speechToText', error);
    if (!result.success && result.canRetry) {
      // Log retry suggestion
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// TRANSLATION SERVICE
// ============================================================================

/**
 * Translate text between languages with context awareness
 * 
 * @description Advanced translation service supporting multiple languages with
 * context understanding, formality levels, and confidence scoring.
 * 
 * @param {string} text - Text to translate (required, max 10,000 characters)
 * @param {string} targetLanguage - Target language code (en, ar, fr, es, de, etc.)
 * @param {Object} options - Translation configuration
 * @param {string} [options.sourceLanguage] - Source language (auto-detect if not specified)
 * @param {string} [options.context] - Context for better translation accuracy
 * @param {'formal'|'informal'} [options.formality='formal'] - Translation formality level
 * @param {boolean} [options.includeAlternatives=false] - Include alternative translations
 * 
 * @returns {Promise<APIResponse>} Translation result with alternatives and confidence
 * 
 * @throws {Error} When text validation fails or translation service is unavailable
 * 
 * @example
 * ```typescript
 * // Basic translation
 * const result = await translateText('Hello, world!', 'ar');
 * console.log('Translation:', result.data.translation);
 * 
 * // Advanced translation with context
 * const result = await translateText(
 *   'The bank is closed today',
 *   'ar',
 *   {
 *     context: 'financial institution',
 *     formality: 'formal',
 *     includeAlternatives: true
 *   }
 * );
 * 
 * // Check alternatives
 * if (result.data.alternatives) {
 *   console.log('Other options:', result.data.alternatives);
 * }
 * ```
 * 
 * @supportedServices Qwen2:7B, GPT-3.5-Turbo, Claude-3
 * @errorCodes TEXT_TOO_LONG, UNSUPPORTED_LANGUAGE, TRANSLATION_FAILED
 */
export async function translateText(
  text: string,
  targetLanguage: string,
  options: {
    sourceLanguage?: string;
    context?: string;
    formality?: 'formal' | 'informal';
    includeAlternatives?: boolean;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    const combinedSettings = { targetLanguage, ...options };
    if (!validateSettings('translation', combinedSettings)) {
      const error = new Error('Invalid settings for translation service');
      return handleServiceError('translation', error);
    }

    // Validate input
    const textValidation = validator.validateText(text, {
      minLength: 1,
      maxLength: 10000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('translation', error);
    }

    if (!targetLanguage) {
      throw new Error('Target language is required');
    }

    // Prepare request
    const request: APIRequest = {
      service: 'translate',
      payload: { text, targetLanguage },
      settings: {
        formality: 'formal',
        includeAlternatives: false,
        ...options
      },
      timeout: 30000
    };

    // Execute request
    const response = await flexibleAPI.executeRequest(request);
    
    if (!response.success) {
      throw new Error(response.error || 'Translation failed');
    }

    return response;

  } catch (error) {
    const result = handleServiceError('translation', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

/**
 * Translate document files (PDF, DOCX, TXT)
 * 
 * @description Extract text from documents and translate with preserved formatting
 * 
 * @param {File} file - Document file to translate
 * @param {string} targetLanguage - Target language code
 * @param {Object} options - Translation options
 * 
 * @returns {Promise<APIResponse>} Translated document content
 * 
 * @example
 * ```typescript
 * const pdfFile = new File([pdfBlob], 'document.pdf', { type: 'application/pdf' });
 * const result = await translateDocument(pdfFile, 'en', { formality: 'formal' });
 * ```
 */
export async function translateDocument(
  file: File,
  targetLanguage: string,
  options: {
    formality?: 'formal' | 'informal';
    preserveFormatting?: boolean;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate file
    const fileValidation = validator.validateFile(file, {
      allowedTypes: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'],
      maxSize: 50 * 1024 * 1024, // 50MB
      required: true
    });

    if (!fileValidation.isValid) {
      throw new Error(`File validation failed: ${fileValidation.errors.join(', ')}`);
    }

    const request: APIRequest = {
      service: 'translateDocument',
      payload: { file, targetLanguage },
      settings: {
        formality: 'formal',
        preserveFormatting: true,
        ...options
      },
      timeout: 120000 // 2 minutes
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    errorHandler.handleError(error as Error, 'translateDocument');
    throw error;
  }
}

// ============================================================================
// SUMMARIZATION SERVICE
// ============================================================================

/**
 * Generate intelligent summaries of text content
 * 
 * @description Create concise, coherent summaries with customizable length and style
 * 
 * @param {string} text - Text to summarize (required, min 100 characters)
 * @param {Object} options - Summarization configuration
 * @param {number} [options.maxLength=500] - Maximum summary length in words
 * @param {'bullet'|'paragraph'} [options.style='paragraph'] - Summary format
 * @param {string} [options.language='ar'] - Output language
 * @param {string} [options.focus] - Specific aspect to focus on
 * 
 * @returns {Promise<APIResponse>} Generated summary with metadata
 * 
 * @throws {Error} When text is too short or summarization fails
 * 
 * @example
 * ```typescript
 * // Basic summarization
 * const longText = "Very long article content...";
 * const result = await summarizeText(longText);
 * console.log('Summary:', result.data.summary);
 * 
 * // Bullet point summary
 * const result = await summarizeText(longText, {
 *   style: 'bullet',
 *   maxLength: 200,
 *   focus: 'key findings'
 * });
 * ```
 * 
 * @supportedServices Qwen2:7B, GPT-4, Claude-3
 * @errorCodes TEXT_TOO_SHORT, SUMMARIZATION_FAILED
 */
export async function summarizeText(
  text: string,
  options: {
    maxLength?: number;
    style?: 'bullet' | 'paragraph';
    language?: string;
    focus?: string;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    if (!validateSettings('summarization', options)) {
      const error = new Error('Invalid settings for summarization service');
      return handleServiceError('summarization', error);
    }

    // Validate input
    const textValidation = validator.validateText(text, {
      minLength: 100,
      maxLength: 50000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('summarization', error);
    }

    const request: APIRequest = {
      service: 'summarize',
      payload: { text },
      settings: {
        maxLength: 500,
        style: 'paragraph',
        language: 'ar',
        ...options
      },
      timeout: 60000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('summarization', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

/**
 * Summarize document files with content extraction
 * 
 * @param {File} file - Document file to summarize
 * @param {Object} options - Summarization options
 * 
 * @returns {Promise<APIResponse>} Document summary
 */
export async function summarizeDocument(
  file: File,
  options: {
    maxLength?: number;
    style?: 'bullet' | 'paragraph';
    language?: string;
  } = {}
): Promise<APIResponse> {
  const request: APIRequest = {
    service: 'summarizeDocument',
    payload: { file },
    settings: options,
    timeout: 120000
  };

  return await flexibleAPI.executeRequest(request);
}

// ============================================================================
// GRAMMAR CHECK SERVICE
// ============================================================================

/**
 * Check and correct grammar, spelling, and style errors
 * 
 * @description Advanced grammar checking with contextual corrections and suggestions
 * 
 * @param {string} text - Text to check and correct
 * @param {Object} options - Grammar check configuration
 * @param {string} [options.language='ar'] - Text language
 * @param {boolean} [options.autoCorrect=true] - Apply automatic corrections
 * @param {boolean} [options.includeSuggestions=true] - Include improvement suggestions
 * @param {'casual'|'formal'|'academic'} [options.style='formal'] - Writing style context
 * 
 * @returns {Promise<APIResponse>} Corrected text with error details and suggestions
 * 
 * @example
 * ```typescript
 * const textWithErrors = "هذا نص يحتوي على اخطاء املائية و��حوية";
 * const result = await checkGrammar(textWithErrors, {
 *   autoCorrect: true,
 *   includeSuggestions: true,
 *   style: 'formal'
 * });
 * 
 * console.log('Corrected:', result.data.correctedText);
 * console.log('Errors found:', result.data.errors.length);
 * ```
 * 
 * @supportedServices Qwen2:7B, GPT-3.5-Turbo
 * @errorCodes LANGUAGE_NOT_SUPPORTED, GRAMMAR_CHECK_FAILED
 */
export async function checkGrammar(
  text: string,
  options: {
    language?: string;
    autoCorrect?: boolean;
    includeSuggestions?: boolean;
    style?: 'casual' | 'formal' | 'academic';
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    if (!validateSettings('grammarCheck', options)) {
      const error = new Error('Invalid settings for grammar check service');
      return handleServiceError('grammarCheck', error);
    }

    const textValidation = validator.validateText(text, {
      minLength: 1,
      maxLength: 10000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('grammarCheck', error);
    }

    const request: APIRequest = {
      service: 'grammarCheck',
      payload: { text },
      settings: {
        language: 'ar',
        autoCorrect: true,
        includeSuggestions: true,
        style: 'formal',
        ...options
      },
      timeout: 45000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('grammarCheck', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// CONTENT GENERATION SERVICE
// ============================================================================

/**
 * Generate high-quality content based on topics and specifications
 * 
 * @description AI-powered content creation with customizable style, length, and audience
 * 
 * @param {string} topic - Content topic or subject (required)
 * @param {string} contentType - Type of content (article, email, report, etc.)
 * @param {Object} options - Content generation parameters
 * @param {'short'|'medium'|'long'} [options.length='medium'] - Content length
 * @param {string} [options.style='professional'] - Writing style
 * @param {string} [options.audience='general'] - Target audience
 * @param {string} [options.tone='neutral'] - Content tone
 * @param {string[]} [options.keywords] - Keywords to include
 * 
 * @returns {Promise<APIResponse>} Generated content with metadata
 * 
 * @example
 * ```typescript
 * // Generate article
 * const result = await generateContent(
 *   'الذكاء الاصطناعي في التعليم',
 *   'article',
 *   {
 *     length: 'long',
 *     style: 'academic',
 *     audience: 'educators',
 *     tone: 'informative',
 *     keywords: ['تعلم آلي', 'تقنية', 'مستقبل']
 *   }
 * );
 * 
 * // Generate email
 * const emailResult = await generateContent(
 *   'meeting reminder',
 *   'email',
 *   {
 *     length: 'short',
 *     style: 'professional',
 *     tone: 'friendly'
 *   }
 * );
 * ```
 * 
 * @supportedServices Qwen2:7B, GPT-4, Claude-3
 * @errorCodes INVALID_TOPIC, CONTENT_GENERATION_FAILED
 */
export async function generateContent(
  topic: string,
  contentType: string,
  options: {
    length?: 'short' | 'medium' | 'long';
    style?: string;
    audience?: string;
    tone?: string;
    keywords?: string[];
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    const combinedSettings = { topic, contentType, ...options };
    if (!validateSettings('contentGeneration', combinedSettings)) {
      const error = new Error('Invalid settings for content generation service');
      return handleServiceError('contentGeneration', error);
    }

    const topicValidation = validator.validateText(topic, {
      minLength: 3,
      maxLength: 200,
      required: true
    });

    if (!topicValidation.isValid) {
      const error = new Error(`Topic validation failed: ${topicValidation.errors.join(', ')}`);
      return handleServiceError('contentGeneration', error);
    }

    if (!contentType) {
      throw new Error('Content type is required');
    }

    const request: APIRequest = {
      service: 'contentGeneration',
      payload: { topic, contentType },
      settings: {
        length: 'medium',
        style: 'professional',
        audience: 'general',
        tone: 'neutral',
        ...options
      },
      timeout: 90000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('contentGeneration', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// CHAT SERVICE
// ============================================================================

/**
 * Interactive chat with specialized AI assistants
 * 
 * @description Multi-turn conversations with specialized AI assistants for different domains
 * 
 * @param {Array} messages - Conversation history
 * @param {Object} options - Chat configuration
 * @param {'general'|'hr'|'cybersecurity'|'tech-support'|'regulations'|'strategic-planning'} [options.assistantId='general'] - Assistant type
 * @param {string} [options.context] - Additional context for conversation
 * @param {number} [options.temperature=0.7] - Response creativity (0-1)
 * @param {number} [options.maxTokens] - Maximum response length
 * 
 * @returns {Promise<APIResponse>} Assistant response with conversation metadata
 * 
 * @example
 * ```typescript
 * // Start conversation
 * const messages = [
 *   { role: 'user', content: 'ما هي أفضل ممارسات الأمن السيبراني؟' }
 * ];
 * 
 * const result = await chatWithAssistant(messages, {
 *   assistantId: 'cybersecurity',
 *   temperature: 0.8
 * });
 * 
 * console.log('Assistant:', result.data.reply);
 * 
 * // Continue conversation
 * messages.push(
 *   { role: 'assistant', content: result.data.reply },
 *   { role: 'user', content: 'أخبرني عن الحماية من الفيروسات' }
 * );
 * 
 * const followUp = await chatWithAssistant(messages, {
 *   assistantId: 'cybersecurity'
 * });
 * ```
 * 
 * @supportedServices Qwen2:7B, GPT-3.5-Turbo
 * @errorCodes INVALID_MESSAGES, ASSISTANT_UNAVAILABLE, CHAT_FAILED
 */
export async function chatWithAssistant(
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp?: string;
  }>,
  options: {
    assistantId?: 'general' | 'hr' | 'cybersecurity' | 'tech-support' | 'regulations' | 'strategic-planning';
    context?: string;
    temperature?: number;
    maxTokens?: number;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();

  try {
    // Validate settings using centralized validator
    if (!validateSettings('chat', options)) {
      const error = new Error('Invalid settings for chat service');
      return handleServiceError('chat', error);
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      const error = new Error('Messages array is required and cannot be empty');
      return handleServiceError('chat', error);
    }

    // Validate message format
    const invalidMessage = messages.find(msg =>
      !msg.role || !msg.content || !['user', 'assistant', 'system'].includes(msg.role)
    );

    if (invalidMessage) {
      const error = new Error('Invalid message format');
      return handleServiceError('chat', error);
    }

    const request: APIRequest = {
      service: 'chat',
      payload: { messages },
      settings: {
        assistantId: 'general',
        temperature: 0.7,
        ...options
      },
      timeout: 30000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('chat', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// CLASSIFICATION SERVICE
// ============================================================================

/**
 * Classify documents and text into predefined or custom categories
 * 
 * @description Intelligent document classification with confidence scoring and subcategories
 * 
 * @param {string} text - Text content to classify
 * @param {Object} options - Classification parameters
 * @param {string[]} [options.categories] - Custom categories (uses default if not provided)
 * @param {number} [options.confidenceThreshold=0.8] - Minimum confidence for classification
 * @param {boolean} [options.includeSubCategories=false] - Include subcategory suggestions
 * @param {string} [options.language='ar'] - Content language
 * 
 * @returns {Promise<APIResponse>} Classification results with confidence and reasoning
 * 
 * @example
 * ```typescript
 * // Basic classification
 * const result = await classifyText(documentText);
 * console.log('Category:', result.data.category);
 * console.log('Confidence:', result.data.confidence);
 * 
 * // Custom categories
 * const customResult = await classifyText(documentText, {
 *   categories: ['عقود', 'فواتير', 'تقارير', 'مراسلات'],
 *   confidenceThreshold: 0.9,
 *   includeSubCategories: true
 * });
 * ```
 * 
 * @supportedServices Qwen2:7B
 * @errorCodes TEXT_TOO_SHORT, CLASSIFICATION_FAILED, LOW_CONFIDENCE
 */
export async function classifyText(
  text: string,
  options: {
    categories?: string[];
    confidenceThreshold?: number;
    includeSubCategories?: boolean;
    language?: string;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    if (!validateSettings('classification', options)) {
      const error = new Error('Invalid settings for classification service');
      return handleServiceError('classification', error);
    }

    const textValidation = validator.validateText(text, {
      minLength: 10,
      maxLength: 50000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('classification', error);
    }

    const request: APIRequest = {
      service: 'classification',
      payload: { text },
      settings: {
        confidenceThreshold: 0.8,
        includeSubCategories: false,
        language: 'ar',
        ...options
      },
      timeout: 45000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('classification', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// ENTITY RECOGNITION SERVICE
// ============================================================================

/**
 * Extract named entities from text with position and confidence information
 * 
 * @description Advanced named entity recognition supporting multiple entity types
 * 
 * @param {string} text - Text to analyze for entities
 * @param {Object} options - Entity recognition parameters
 * @param {string[]} [options.entityTypes] - Specific entity types to extract
 * @param {boolean} [options.includeConfidence=true] - Include confidence scores
 * @param {string} [options.language='ar'] - Text language
 * @param {boolean} [options.includePositions=true] - Include entity positions
 * 
 * @returns {Promise<APIResponse>} Extracted entities with metadata
 * 
 * @example
 * ```typescript
 * const text = "أحمد محمد يعمل في شركة أرامكو في الرياض منذ عام 2020";
 * const result = await extractEntities(text, {
 *   entityTypes: ['PERSON', 'ORGANIZATION', 'LOCATION', 'DATE'],
 *   includeConfidence: true
 * });
 * 
 * result.data.entities.forEach(entity => {
 *   console.log(`${entity.type}: ${entity.text} (${entity.confidence})`);
 * });
 * ```
 * 
 * @supportedServices Qwen2:7B
 * @errorCodes TEXT_TOO_SHORT, ENTITY_EXTRACTION_FAILED
 */
export async function extractEntities(
  text: string,
  options: {
    entityTypes?: string[];
    includeConfidence?: boolean;
    language?: string;
    includePositions?: boolean;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    const analysisSettings = { analysisType: 'entities', ...options };
    if (!validateSettings('textAnalysis', analysisSettings)) {
      const error = new Error('Invalid settings for entity recognition service');
      return handleServiceError('textAnalysis', error);
    }

    const textValidation = validator.validateText(text, {
      minLength: 5,
      maxLength: 10000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('textAnalysis', error);
    }

    const request: APIRequest = {
      service: 'entityRecognition',
      payload: { text },
      settings: {
        includeConfidence: true,
        language: 'ar',
        includePositions: true,
        ...options
      },
      timeout: 45000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('textAnalysis', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// SENTIMENT ANALYSIS SERVICE
// ============================================================================

/**
 * Analyze sentiment and emotions in text content
 * 
 * @description Comprehensive sentiment analysis with emotion detection and intensity scoring
 * 
 * @param {string} text - Text to analyze for sentiment
 * @param {Object} options - Sentiment analysis parameters
 * @param {boolean} [options.includeEmotions=true] - Include emotion analysis
 * @param {'document'|'sentence'} [options.granularity='document'] - Analysis granularity
 * @param {string} [options.language='ar'] - Text language
 * @param {boolean} [options.includeKeywords=true] - Include sentiment keywords
 * 
 * @returns {Promise<APIResponse>} Sentiment analysis with emotions and confidence
 * 
 * @example
 * ```typescript
 * const customerFeedback = "هذا المنتج رائع جداً وأنا سعيد للغاية بالخدمة المقدمة";
 * const result = await analyzeSentiment(customerFeedback, {
 *   includeEmotions: true,
 *   granularity: 'document'
 * });
 * 
 * console.log('Sentiment:', result.data.sentiment);
 * console.log('Confidence:', result.data.confidence);
 * console.log('Emotions:', result.data.emotions);
 * ```
 * 
 * @supportedServices Qwen2:7B
 * @errorCodes TEXT_TOO_SHORT, SENTIMENT_ANALYSIS_FAILED
 */
export async function analyzeSentiment(
  text: string,
  options: {
    includeEmotions?: boolean;
    granularity?: 'document' | 'sentence';
    language?: string;
    includeKeywords?: boolean;
  } = {}
): Promise<APIResponse> {
  const errorHandler = new ErrorHandler();
  const validator = new InputValidator();

  try {
    // Validate settings using centralized validator
    const analysisSettings = { analysisType: 'sentiment', ...options };
    if (!validateSettings('textAnalysis', analysisSettings)) {
      const error = new Error('Invalid settings for sentiment analysis service');
      return handleServiceError('textAnalysis', error);
    }

    const textValidation = validator.validateText(text, {
      minLength: 5,
      maxLength: 10000,
      required: true
    });

    if (!textValidation.isValid) {
      const error = new Error(`Text validation failed: ${textValidation.errors.join(', ')}`);
      return handleServiceError('textAnalysis', error);
    }

    const request: APIRequest = {
      service: 'sentimentAnalysis',
      payload: { text },
      settings: {
        includeEmotions: true,
        granularity: 'document',
        language: 'ar',
        includeKeywords: true,
        ...options
      },
      timeout: 30000
    };

    return await flexibleAPI.executeRequest(request);

  } catch (error) {
    const result = handleServiceError('textAnalysis', error);
    if (!result.success && result.canRetry) {
      console.info(`💡 ${result.recoveryAction}`);
    }
    throw error;
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get health status of all services
 * 
 * @description Check the availability and performance of all API services
 * 
 * @returns {Promise<Object>} Health status for each service
 * 
 * @example
 * ```typescript
 * const health = await getServicesHealth();
 * console.log('Services health:', health);
 * 
 * // Check specific service
 * if (health.speechToText.status === 'healthy') {
 *   console.log('Speech-to-text is available');
 * }
 * ```
 */
export async function getServicesHealth(): Promise<Record<string, { status: 'healthy' | 'unhealthy' | 'unknown'; latency?: number }>> {
  try {
    return await flexibleAPI.getServiceHealth();
  } catch (error) {
    console.error('Failed to get services health:', error);
    return {};
  }
}

/**
 * Test connection to API services
 * 
 * @description Test connectivity and latency to the API backend
 * 
 * @returns {Promise<Object>} Connection test results
 */
export async function testAPIConnection(): Promise<{ success: boolean; provider: string; latency: number; error?: string }> {
  try {
    // This would call a test method on flexibleAPI
    // For now, return a simple test
    const startTime = Date.now();
    const health = await flexibleAPI.getServiceHealth();
    const latency = Date.now() - startTime;
    
    return {
      success: Object.keys(health).length > 0,
      provider: 'Smart Office API',
      latency
    };
  } catch (error) {
    return {
      success: false,
      provider: 'Smart Office API',
      latency: 0,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Initialize real-time communication for progress updates
 * 
 * @description Setup WebSocket or long-polling for real-time service updates
 * 
 * @example
 * ```typescript
 * // Initialize once at app startup
 * initializeRealTimeUpdates();
 * 
 * // Then use with any service
 * const result = await speechToText(audioFile, {}, 
 *   (progress) => console.log('Progress:', progress),
 *   (status) => console.log('Status:', status)
 * );
 * ```
 */
export function initializeRealTimeUpdates(): void {
  flexibleAPI.initializeRealTime();
}

/**
 * Cleanup API resources and connections
 * 
 * @description Clean up WebSocket connections and cached data
 * Should be called when application is closing
 */
export function cleanupAPIResources(): void {
  flexibleAPI.cleanup();
}

// Export all functions as default object for convenience
export default {
  speechToText,
  translateText,
  translateDocument,
  summarizeText,
  summarizeDocument,
  checkGrammar,
  generateContent,
  chatWithAssistant,
  classifyText,
  extractEntities,
  analyzeSentiment,
  getServicesHealth,
  testAPIConnection,
  initializeRealTimeUpdates,
  cleanupAPIResources
};
