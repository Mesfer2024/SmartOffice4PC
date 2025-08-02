/**
 * Centralized Error Handler for All Services
 * 
 * Purpose: Unified error management system across all Smart Office services
 * Provides centralized error handling, validation, and user notifications
 * 
 * @fileoverview Centralized error management system with service-specific handling
 * @version 1.0.0
 */

import { ErrorHandler as BaseErrorHandler, ErrorInfo, ErrorHandlerOptions } from './error-handling';

// ============================================================================
// SERVICE-SPECIFIC ERROR TYPES
// ============================================================================

export interface ServiceError {
  service: string;
  code: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recoverable: boolean;
  userAction: string;
  context?: any;
  timestamp: Date;
}

export interface ServiceValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  context: string;
}

export interface ServiceErrorHandlerResult {
  success: boolean;
  message: string;
  error?: ServiceError;
  recoveryAction?: string;
  canRetry?: boolean;
}

// Service-specific settings validation schemas
interface ServiceSettings {
  speechToText: {
    language?: string;
    dialect?: string;
    speakerDiarization?: boolean;
    includeTimestamps?: boolean;
    includeConfidence?: boolean;
    autoDetectLanguage?: boolean;
  };
  translation: {
    targetLanguage: string;
    sourceLanguage?: string;
    context?: string;
    formality?: 'formal' | 'informal';
  };
  textAnalysis: {
    analysisType: 'sentiment' | 'entities' | 'classification';
    language?: string;
    confidenceThreshold?: number;
  };
  summarization: {
    maxLength?: number;
    style?: 'bullet' | 'paragraph';
    language?: string;
  };
  grammarCheck: {
    language?: string;
    autoCorrect?: boolean;
    style?: 'formal' | 'informal' | 'academic';
  };
  contentGeneration: {
    topic: string;
    contentType: string;
    length?: 'short' | 'medium' | 'long';
    style?: string;
  };
  chat: {
    assistantId?: string;
    temperature?: number;
    maxTokens?: number;
  };
  classification: {
    categories?: string[];
    confidenceThreshold?: number;
  };
}

// ============================================================================
// SERVICE ERROR CODES AND MESSAGES
// ============================================================================

const SERVICE_ERROR_CODES = {
  speechToText: {
    FILE_TOO_LARGE: 'ملف الصوت كبير جداً (الحد الأقصى 500 ميجابايت)',
    UNSUPPORTED_FORMAT: 'تنسيق الملف غير مدعوم (المدعوم: MP3, WAV, M4A)',
    TRANSCRIPTION_FAILED: 'فشل في تحويل الصوت إلى نص',
    INVALID_AUDIO: 'ملف الصوت تالف أو غير صالح',
    LANGUAGE_NOT_SUPPORTED: 'اللغة المحددة غير مدعومة',
    PROCESSING_TIMEOUT: 'انتهت مهلة معالجة الصوت',
    NETWORK_ERROR: 'خطأ في الشبكة أثناء رفع الملف'
  },
  translation: {
    TEXT_TOO_LONG: 'النص طويل جداً للترجمة (الحد الأقصى 10,000 حرف)',
    UNSUPPORTED_LANGUAGE: 'اللغة المطلوبة غير مدعومة',
    TRANSLATION_FAILED: 'فشل في ترجمة النص',
    INVALID_TEXT: 'النص المدخل غير صالح',
    QUOTA_EXCEEDED: 'تجاوزت الحد المسموح من الترجمات اليومية'
  },
  textAnalysis: {
    TEXT_TOO_SHORT: 'النص قصير جداً للتحليل (الحد الأدنى 10 أحرف)',
    ANALYSIS_FAILED: 'فشل في تحليل النص',
    INVALID_ANALYSIS_TYPE: 'نوع التحليل غير صالح',
    LOW_CONFIDENCE: 'نتائج التحليل غير دقيقة بما فيه الكفاية'
  },
  summarization: {
    TEXT_TOO_SHORT: 'النص قصير جداً للتلخيص (الحد الأدنى 100 حرف)',
    SUMMARIZATION_FAILED: 'فشل في تلخيص النص',
    INVALID_STYLE: 'نمط التلخيص غير صالح'
  },
  grammarCheck: {
    TEXT_EMPTY: 'لا يوجد نص للتدقيق',
    GRAMMAR_CHECK_FAILED: 'فشل في تدقيق النص',
    LANGUAGE_NOT_SUPPORTED: 'لغة النص غير مدعومة للتدقيق'
  },
  contentGeneration: {
    TOPIC_MISSING: 'الموضوع مطلوب لتوليد المحتوى',
    GENERATION_FAILED: 'فشل في توليد المحتوى',
    INAPPROPRIATE_CONTENT: 'المحتوى المطلوب غير مناسب',
    QUOTA_EXCEEDED: 'تجاوزت الحد المسموح من توليد المحتوى'
  },
  chat: {
    MESSAGES_EMPTY: 'لا توجد رسائل للمحادثة',
    ASSISTANT_UNAVAILABLE: 'المساعد المطلوب غير متاح',
    CHAT_FAILED: 'فشل في المحادثة',
    RATE_LIMITED: 'تجاوزت الحد المسموح من الرسائل'
  },
  classification: {
    TEXT_TOO_SHORT: 'النص قصير جداً للتصنيف',
    CLASSIFICATION_FAILED: 'فشل في تصنيف النص',
    INVALID_CATEGORIES: 'فئات التصنيف غير صالحة',
    LOW_CONFIDENCE: 'مستوى الثقة في التصنيف منخفض'
  }
} as const;

// ============================================================================
// CENTRALIZED ERROR HANDLER CLASS
// ============================================================================

class CentralizedErrorHandler {
  private baseErrorHandler = BaseErrorHandler;
  private serviceMetrics: Map<string, { errorCount: number; lastError: Date }> = new Map();
  private logLevel: 'error' | 'warn' | 'info' | 'debug' = 'error';
  private notifyUser: boolean = true;

  constructor() {
    this.initializeServiceMetrics();
  }

  // ============================================================================
  // MAIN SERVICE ERROR HANDLER
  // ============================================================================

  /**
   * Handle service-specific errors with enhanced context and recovery options
   * 
   * @param service - Service name (speechToText, translation, etc.)
   * @param error - Error object or string
   * @param context - Additional context information
   * @returns Service error handling result
   */
  handleServiceError(
    service: string,
    error: any,
    context?: any
  ): ServiceErrorHandlerResult {
    try {
      // Create service error object
      const serviceError = this.createServiceError(service, error, context);
      
      // Log the error using base error handler
      const errorInfo = this.baseErrorHandler.handleError(
        error,
        `Service: ${service}`,
        {
          showToast: this.notifyUser && serviceError.severity !== 'low',
          logToConsole: this.shouldLog('error'),
          logToServer: serviceError.severity === 'critical' || serviceError.severity === 'high',
          onError: (errorInfo) => this.onServiceError(service, serviceError, errorInfo)
        }
      );

      // Update service metrics
      this.updateServiceMetrics(service);

      // Determine recovery action
      const recoveryAction = this.getRecoveryAction(service, serviceError);
      
      return {
        success: false,
        message: serviceError.userAction,
        error: serviceError,
        recoveryAction,
        canRetry: serviceError.recoverable && this.canRetryService(service)
      };

    } catch (handlingError) {
      // Fallback error handling
      console.error('Error in handleServiceError:', handlingError);
      
      return {
        success: false,
        message: 'حدث خطأ غير متوقع في النظام',
        canRetry: false
      };
    }
  }

  // ============================================================================
  // SETTINGS VALIDATION
  // ============================================================================

  /**
   * Validate service settings before processing
   * 
   * @param service - Service name
   * @param settings - Settings object to validate
   * @returns Validation result with errors and warnings
   */
  validateSettings(service: string, settings: any): boolean {
    try {
      const validationResult = this.performSettingsValidation(service, settings);
      
      if (!validationResult.isValid) {
        // Log validation errors
        this.baseErrorHandler.handleError(
          new Error(`Settings validation failed: ${validationResult.errors.join(', ')}`),
          `${service} Settings Validation`,
          {
            showToast: this.notifyUser,
            logToConsole: this.shouldLog('warn'),
            logToServer: false
          }
        );
        
        return false;
      }

      // Log warnings if any
      if (validationResult.warnings.length > 0 && this.shouldLog('warn')) {
        console.warn(`[${service}] Validation warnings:`, validationResult.warnings);
      }

      return true;

    } catch (error) {
      this.handleServiceError(service, error, { action: 'settings_validation' });
      return false;
    }
  }

  // ============================================================================
  // SERVICE-SPECIFIC VALIDATION LOGIC
  // ============================================================================

  private performSettingsValidation(service: string, settings: any): ServiceValidationResult {
    const result: ServiceValidationResult = {
      isValid: true,
      errors: [],
      warnings: [],
      context: service
    };

    switch (service) {
      case 'speechToText':
        return this.validateSpeechToTextSettings(settings);
      
      case 'translation':
        return this.validateTranslationSettings(settings);
      
      case 'textAnalysis':
        return this.validateTextAnalysisSettings(settings);
      
      case 'summarization':
        return this.validateSummarizationSettings(settings);
        
      case 'grammarCheck':
        return this.validateGrammarCheckSettings(settings);
        
      case 'contentGeneration':
        return this.validateContentGenerationSettings(settings);
        
      case 'chat':
        return this.validateChatSettings(settings);
        
      case 'classification':
        return this.validateClassificationSettings(settings);
      
      default:
        result.warnings.push(`Unknown service: ${service}`);
        return result;
    }
  }

  private validateSpeechToTextSettings(settings: ServiceSettings['speechToText']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'speechToText' };

    // Language validation
    if (settings.language && !this.isValidLanguageCode(settings.language)) {
      result.errors.push(`Invalid language code: ${settings.language}`);
    }

    // Dialect validation
    if (settings.dialect && !settings.language) {
      result.warnings.push('Dialect specified without language');
    }

    // Speaker diarization validation
    if (settings.speakerDiarization && settings.language && !this.supportsSpeakerDiarization(settings.language)) {
      result.warnings.push(`Speaker diarization not fully supported for language: ${settings.language}`);
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateTranslationSettings(settings: ServiceSettings['translation']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'translation' };

    // Target language is required
    if (!settings.targetLanguage) {
      result.errors.push('Target language is required');
    } else if (!this.isValidLanguageCode(settings.targetLanguage)) {
      result.errors.push(`Invalid target language code: ${settings.targetLanguage}`);
    }

    // Source language validation
    if (settings.sourceLanguage && !this.isValidLanguageCode(settings.sourceLanguage)) {
      result.errors.push(`Invalid source language code: ${settings.sourceLanguage}`);
    }

    // Same language check
    if (settings.sourceLanguage && settings.targetLanguage && settings.sourceLanguage === settings.targetLanguage) {
      result.warnings.push('Source and target languages are the same');
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateTextAnalysisSettings(settings: ServiceSettings['textAnalysis']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'textAnalysis' };

    // Analysis type is required
    if (!settings.analysisType) {
      result.errors.push('Analysis type is required');
    } else if (!['sentiment', 'entities', 'classification'].includes(settings.analysisType)) {
      result.errors.push(`Invalid analysis type: ${settings.analysisType}`);
    }

    // Confidence threshold validation
    if (settings.confidenceThreshold !== undefined) {
      if (settings.confidenceThreshold < 0 || settings.confidenceThreshold > 1) {
        result.errors.push('Confidence threshold must be between 0 and 1');
      } else if (settings.confidenceThreshold < 0.5) {
        result.warnings.push('Low confidence threshold may produce unreliable results');
      }
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateSummarizationSettings(settings: ServiceSettings['summarization']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'summarization' };

    // Max length validation
    if (settings.maxLength !== undefined) {
      if (settings.maxLength < 50) {
        result.errors.push('Maximum length must be at least 50 words');
      } else if (settings.maxLength > 1000) {
        result.warnings.push('Very long summaries may not be effective');
      }
    }

    // Style validation
    if (settings.style && !['bullet', 'paragraph'].includes(settings.style)) {
      result.errors.push(`Invalid summary style: ${settings.style}`);
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateGrammarCheckSettings(settings: ServiceSettings['grammarCheck']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'grammarCheck' };

    // Language validation
    if (settings.language && !this.isValidLanguageCode(settings.language)) {
      result.errors.push(`Invalid language code: ${settings.language}`);
    }

    // Style validation
    if (settings.style && !['formal', 'informal', 'academic'].includes(settings.style)) {
      result.errors.push(`Invalid writing style: ${settings.style}`);
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateContentGenerationSettings(settings: ServiceSettings['contentGeneration']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'contentGeneration' };

    // Topic is required
    if (!settings.topic || settings.topic.trim().length === 0) {
      result.errors.push('Topic is required for content generation');
    } else if (settings.topic.length < 3) {
      result.errors.push('Topic must be at least 3 characters long');
    } else if (settings.topic.length > 200) {
      result.warnings.push('Very long topics may produce unfocused content');
    }

    // Content type is required
    if (!settings.contentType || settings.contentType.trim().length === 0) {
      result.errors.push('Content type is required');
    }

    // Length validation
    if (settings.length && !['short', 'medium', 'long'].includes(settings.length)) {
      result.errors.push(`Invalid content length: ${settings.length}`);
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateChatSettings(settings: ServiceSettings['chat']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'chat' };

    // Assistant ID validation
    const validAssistants = ['general', 'hr', 'cybersecurity', 'tech-support', 'regulations', 'strategic-planning'];
    if (settings.assistantId && !validAssistants.includes(settings.assistantId)) {
      result.errors.push(`Invalid assistant ID: ${settings.assistantId}`);
    }

    // Temperature validation
    if (settings.temperature !== undefined) {
      if (settings.temperature < 0 || settings.temperature > 1) {
        result.errors.push('Temperature must be between 0 and 1');
      } else if (settings.temperature > 0.9) {
        result.warnings.push('High temperature may produce unpredictable responses');
      }
    }

    // Max tokens validation
    if (settings.maxTokens !== undefined && settings.maxTokens < 1) {
      result.errors.push('Max tokens must be positive');
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  private validateClassificationSettings(settings: ServiceSettings['classification']): ServiceValidationResult {
    const result: ServiceValidationResult = { isValid: true, errors: [], warnings: [], context: 'classification' };

    // Categories validation
    if (settings.categories && settings.categories.length === 0) {
      result.warnings.push('No custom categories specified, using defaults');
    }

    // Confidence threshold validation
    if (settings.confidenceThreshold !== undefined) {
      if (settings.confidenceThreshold < 0 || settings.confidenceThreshold > 1) {
        result.errors.push('Confidence threshold must be between 0 and 1');
      } else if (settings.confidenceThreshold > 0.95) {
        result.warnings.push('Very high confidence threshold may reject valid classifications');
      }
    }

    result.isValid = result.errors.length === 0;
    return result;
  }

  // ============================================================================
  // HELPER METHODS
  // ============================================================================

  private createServiceError(service: string, error: any, context?: any): ServiceError {
    const errorMessage = typeof error === 'string' ? error : error.message || 'Unknown error';
    const errorCode = this.getServiceErrorCode(service, errorMessage);
    
    return {
      service,
      code: errorCode,
      message: this.getServiceErrorMessage(service, errorCode) || errorMessage,
      severity: this.getErrorSeverity(service, errorCode),
      recoverable: this.isErrorRecoverable(service, errorCode),
      userAction: this.getUserAction(service, errorCode),
      context,
      timestamp: new Date()
    };
  }

  private getServiceErrorCode(service: string, message: string): string {
    const serviceCodes = SERVICE_ERROR_CODES[service as keyof typeof SERVICE_ERROR_CODES];
    if (!serviceCodes) return 'UNKNOWN_ERROR';

    // Match error message to specific codes
    const lowerMessage = message.toLowerCase();
    
    for (const [code, description] of Object.entries(serviceCodes)) {
      if (lowerMessage.includes(code.toLowerCase().replace('_', ' ')) ||
          lowerMessage.includes(description.toLowerCase())) {
        return code;
      }
    }

    // Default mapping based on common error patterns
    if (lowerMessage.includes('network') || lowerMessage.includes('fetch')) return 'NETWORK_ERROR';
    if (lowerMessage.includes('timeout')) return 'PROCESSING_TIMEOUT';
    if (lowerMessage.includes('file') || lowerMessage.includes('format')) return 'INVALID_FORMAT';
    if (lowerMessage.includes('quota') || lowerMessage.includes('limit')) return 'QUOTA_EXCEEDED';
    
    return 'UNKNOWN_ERROR';
  }

  private getServiceErrorMessage(service: string, code: string): string {
    const serviceCodes = SERVICE_ERROR_CODES[service as keyof typeof SERVICE_ERROR_CODES];
    return serviceCodes?.[code as keyof typeof serviceCodes] || 'حدث خطأ غير متوقع';
  }

  private getErrorSeverity(service: string, code: string): ServiceError['severity'] {
    // Critical errors
    if (code.includes('SECURITY') || code.includes('AUTH')) return 'critical';
    
    // High severity errors
    if (code.includes('FAILED') || code.includes('TIMEOUT') || code.includes('NETWORK')) return 'high';
    
    // Medium severity errors
    if (code.includes('INVALID') || code.includes('UNSUPPORTED')) return 'medium';
    
    // Low severity errors
    return 'low';
  }

  private isErrorRecoverable(service: string, code: string): boolean {
    // Non-recoverable errors
    const nonRecoverableCodes = ['QUOTA_EXCEEDED', 'UNSUPPORTED_FORMAT', 'INVALID_TEXT'];
    return !nonRecoverableCodes.includes(code);
  }

  private getUserAction(service: string, code: string): string {
    const commonActions: Record<string, string> = {
      'NETWORK_ERROR': 'تحقق من اتصال الإنترنت وحاول مرة أخرى',
      'PROCESSING_TIMEOUT': 'العملية تستغرق وقتاً أطول من المعتاد، حاول مرة أخرى',
      'FILE_TOO_LARGE': 'اختر ملفاً أصغر حجماً وحاول مرة أخرى',
      'UNSUPPORTED_FORMAT': 'اختر ملفاً بتنسيق مدعوم وحاول مرة أخرى',
      'TEXT_TOO_LONG': 'قم بتقصير النص وحاول مرة أخرى',
      'QUOTA_EXCEEDED': 'تجاوزت الحد المسموح، حاول مرة أخرى لاحقاً',
      'INVALID_LANGUAGE': 'اختر لغة مدعومة وحاول مرة أخرى'
    };

    return commonActions[code] || 'حاول مرة أخرى أو تواصل مع الدعم الفني';
  }

  private getRecoveryAction(service: string, serviceError: ServiceError): string {
    if (!serviceError.recoverable) return 'لا يمكن الاستعادة التلقائية';
    
    const recoveryActions: Record<string, string> = {
      'speechToText': 'جرب ملفاً صوتياً آخر أو اختر إعدادات مختلفة',
      'translation': 'تحقق من النص والإعدادات وحاول مرة أخرى',
      'textAnalysis': 'تحقق من طول النص ونوع التحليل',
      'summarization': 'جرب نصاً أطول أو إعدادات تلخيص مختلفة',
      'grammarCheck': 'تحقق من لغة النص وحاول مرة أخرى',
      'contentGeneration': 'جرب موضوعاً أكثر تحديداً',
      'chat': 'أعد صياغة رسالتك وحاول مرة أخرى',
      'classification': 'جرب نصاً أطول أو فئات مختلفة'
    };

    return recoveryActions[service] || 'حاول مرة أخرى بإعدادات مختلفة';
  }

  private canRetryService(service: string): boolean {
    const serviceMetrics = this.serviceMetrics.get(service);
    if (!serviceMetrics) return true;
    
    // Don't retry if there were too many recent errors
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    return serviceMetrics.errorCount < 3 || serviceMetrics.lastError < fiveMinutesAgo;
  }

  private updateServiceMetrics(service: string): void {
    const existing = this.serviceMetrics.get(service) || { errorCount: 0, lastError: new Date(0) };
    
    // Reset count if last error was more than 5 minutes ago
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const errorCount = existing.lastError < fiveMinutesAgo ? 1 : existing.errorCount + 1;
    
    this.serviceMetrics.set(service, {
      errorCount,
      lastError: new Date()
    });
  }

  private onServiceError(service: string, serviceError: ServiceError, errorInfo: ErrorInfo): void {
    // Custom handling for specific services
    if (service === 'speechToText' && serviceError.code === 'FILE_TOO_LARGE') {
      this.suggestFileCompression();
    } else if (service === 'translation' && serviceError.code === 'QUOTA_EXCEEDED') {
      this.showQuotaInfo();
    }
  }

  private suggestFileCompression(): void {
    console.info('💡 Suggestion: Try compressing your audio file or using a different format');
  }

  private showQuotaInfo(): void {
    console.info('💡 Quota Info: Daily translation limit reached. Reset at midnight.');
  }

  private isValidLanguageCode(code: string): boolean {
    const validCodes = ['ar', 'en', 'fr', 'es', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'tr', 'ur', 'fa', 'he'];
    return validCodes.includes(code) || code.includes('-'); // Accept language-region codes
  }

  private supportsSpeakerDiarization(language: string): boolean {
    const supportedLanguages = ['ar', 'en', 'fr', 'es', 'de'];
    return supportedLanguages.includes(language);
  }

  private initializeServiceMetrics(): void {
    const services = ['speechToText', 'translation', 'textAnalysis', 'summarization', 'grammarCheck', 'contentGeneration', 'chat', 'classification'];
    services.forEach(service => {
      this.serviceMetrics.set(service, { errorCount: 0, lastError: new Date(0) });
    });
  }

  private shouldLog(level: string): boolean {
    const levels = ['debug', 'info', 'warn', 'error'];
    const currentLevelIndex = levels.indexOf(this.logLevel);
    const requestedLevelIndex = levels.indexOf(level);
    return requestedLevelIndex >= currentLevelIndex;
  }

  // ============================================================================
  // PUBLIC CONFIGURATION METHODS
  // ============================================================================

  /**
   * Configure error handler settings
   */
  configure(options: {
    logLevel?: 'error' | 'warn' | 'info' | 'debug';
    notifyUser?: boolean;
  }): void {
    if (options.logLevel) this.logLevel = options.logLevel;
    if (options.notifyUser !== undefined) this.notifyUser = options.notifyUser;
  }

  /**
   * Get service error statistics
   */
  getServiceStats(): Record<string, { errorCount: number; lastError: Date }> {
    const stats: Record<string, { errorCount: number; lastError: Date }> = {};
    this.serviceMetrics.forEach((metrics, service) => {
      stats[service] = { ...metrics };
    });
    return stats;
  }

  /**
   * Reset service error counts
   */
  resetServiceStats(service?: string): void {
    if (service) {
      this.serviceMetrics.set(service, { errorCount: 0, lastError: new Date(0) });
    } else {
      this.initializeServiceMetrics();
    }
  }
}

// ============================================================================
// SINGLETON INSTANCE AND EXPORTS
// ============================================================================

export const centralizedErrorHandler = new CentralizedErrorHandler();

// Configure for production use
centralizedErrorHandler.configure({
  logLevel: 'error',
  notifyUser: true
});

/**
 * Handle service errors with centralized management
 * @param service Service name
 * @param error Error object or message
 * @returns Service error handling result
 */
export function handleServiceError(service: string, error: any): ServiceErrorHandlerResult {
  return centralizedErrorHandler.handleServiceError(service, error);
}

/**
 * Validate service settings before processing
 * @param service Service name
 * @param settings Settings object
 * @returns Whether settings are valid
 */
export function validateSettings(service: string, settings: any): boolean {
  return centralizedErrorHandler.validateSettings(service, settings);
}

/**
 * React hook for centralized error handling
 */
export function useCentralizedErrorHandler() {
  return {
    handleServiceError: (service: string, error: any) => centralizedErrorHandler.handleServiceError(service, error),
    validateSettings: (service: string, settings: any) => centralizedErrorHandler.validateSettings(service, settings),
    getServiceStats: () => centralizedErrorHandler.getServiceStats(),
    resetServiceStats: (service?: string) => centralizedErrorHandler.resetServiceStats(service),
    configure: (options: any) => centralizedErrorHandler.configure(options)
  };
}

export default centralizedErrorHandler;
