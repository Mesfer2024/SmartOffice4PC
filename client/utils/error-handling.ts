/**
 * نظام معالجة الأخطاء الشامل
 * Universal Error Handling System
 */

export interface ErrorInfo {
  code: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  context?: any;
  stack?: string;
  userAction?: string;
  recoverable: boolean;
}

export interface ErrorHandlerOptions {
  showToast?: boolean;
  logToConsole?: boolean;
  logToServer?: boolean;
  fallbackValue?: any;
  retryable?: boolean;
  maxRetries?: number;
  onError?: (error: ErrorInfo) => void;
}

class ErrorHandlerClass {
  private errorHistory: ErrorInfo[] = [];
  private maxHistorySize = 100;
  private defaultOptions: ErrorHandlerOptions = {
    showToast: true,
    logToConsole: true,
    logToServer: false,
    retryable: false,
    maxRetries: 3
  };

  /**
   * معالج الأخطاء ��لرئيسي
   */
  handleError(
    error: Error | string,
    context: string = 'Unknown',
    options: ErrorHandlerOptions = {}
  ): ErrorInfo {
    const finalOptions = { ...this.defaultOptions, ...options };
    
    const errorInfo: ErrorInfo = {
      code: this.generateErrorCode(error, context),
      message: typeof error === 'string' ? error : error.message,
      severity: this.determineSeverity(error, context),
      timestamp: new Date(),
      context,
      stack: typeof error === 'object' ? error.stack : undefined,
      userAction: this.generateUserAction(error, context),
      recoverable: this.isRecoverable(error, context)
    };

    // إضافة للسجل
    this.addToHistory(errorInfo);

    // تسجيل في وحدة التحكم
    if (finalOptions.logToConsole) {
      this.logToConsole(errorInfo);
    }

    // إظهار إشعار للمستخدم
    if (finalOptions.showToast) {
      this.showToast(errorInfo);
    }

    // تسجيل في الخادم
    if (finalOptions.logToServer) {
      this.logToServer(errorInfo);
    }

    // استدعاء callback مخصص
    if (finalOptions.onError) {
      finalOptions.onError(errorInfo);
    }

    return errorInfo;
  }

  /**
   * Decorator للدوال لمعالجة الأخطاء تلق��ئياً
   */
  withErrorHandling<T extends (...args: any[]) => any>(
    fn: T,
    context: string,
    options: ErrorHandlerOptions = {}
  ): T {
    return ((...args: any[]) => {
      try {
        const result = fn(...args);
        
        // إذا كانت النتيجة Promise
        if (result instanceof Promise) {
          return result.catch((error) => {
            this.handleError(error, context, options);
            return options.fallbackValue;
          });
        }
        
        return result;
      } catch (error) {
        this.handleError(error as Error, context, options);
        return options.fallbackValue;
      }
    }) as T;
  }

  /**
   * معالج async/await
   */
  async handleAsync<T>(
    operation: () => Promise<T>,
    context: string,
    options: ErrorHandlerOptions = {}
  ): Promise<T | null> {
    const finalOptions = { ...this.defaultOptions, ...options };
    let retries = 0;

    while (retries <= (finalOptions.maxRetries || 0)) {
      try {
        return await operation();
      } catch (error) {
        const errorInfo = this.handleError(error as Error, context, {
          ...finalOptions,
          showToast: retries === (finalOptions.maxRetries || 0) // إظهار Toast فقط في المحاولة الأخيرة
        });

        if (!finalOptions.retryable || retries === (finalOptions.maxRetries || 0)) {
          return finalOptions.fallbackValue || null;
        }

        retries++;
        
        // انتظار متزايد بين المحاولات
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, retries) * 1000));
      }
    }

    return finalOptions.fallbackValue || null;
  }

  /**
   * تنظيم أكواد الأخطاء
   */
  private generateErrorCode(error: Error | string, context: string): string {
    const contextCode = context.toUpperCase().replace(/\s+/g, '_');
    
    if (typeof error === 'string') {
      return `${contextCode}_CUSTOM_ERROR`;
    }

    // أكواد أخطاء محددة
    if (error.name === 'TypeError') return `${contextCode}_TYPE_ERROR`;
    if (error.name === 'ReferenceError') return `${contextCode}_REFERENCE_ERROR`;
    if (error.name === 'SyntaxError') return `${contextCode}_SYNTAX_ERROR`;
    if (error.name === 'NetworkError') return `${contextCode}_NETWORK_ERROR`;
    if (error.message.includes('fetch')) return `${contextCode}_FETCH_ERROR`;
    if (error.message.includes('permission')) return `${contextCode}_PERMISSION_ERROR`;
    if (error.message.includes('timeout')) return `${contextCode}_TIMEOUT_ERROR`;

    return `${contextCode}_UNKNOWN_ERROR`;
  }

  /**
   * تحديد مستوى خطورة الخطأ
   */
  private determineSeverity(error: Error | string, context: string): ErrorInfo['severity'] {
    const errorMessage = typeof error === 'string' ? error : error.message;
    
    // أخطاء حرجة
    if (
      errorMessage.includes('security') ||
      errorMessage.includes('authentication') ||
      errorMessage.includes('authorization') ||
      context.includes('auth')
    ) {
      return 'critical';
    }

    // أخطاء عالية
    if (
      errorMessage.includes('network') ||
      errorMessage.includes('server') ||
      errorMessage.includes('database') ||
      context.includes('save') ||
      context.includes('upload')
    ) {
      return 'high';
    }

    // أخطاء متوسطة
    if (
      errorMessage.includes('validation') ||
      errorMessage.includes('format') ||
      context.includes('form')
    ) {
      return 'medium';
    }

    // أخطاء منخفضة
    return 'low';
  }

  /**
   * تحديد إذا كان الخطأ قابل للإصلاح
   */
  private isRecoverable(error: Error | string, context: string): boolean {
    const errorMessage = typeof error === 'string' ? error : error.message;
    
    // أخطاء غير قابلة للإصلاح
    if (
      errorMessage.includes('security') ||
      errorMessage.includes('authentication') ||
      errorMessage.includes('critical')
    ) {
      return false;
    }

    return true;
  }

  /**
   * توليد إرشادات للمستخدم
   */
  private generateUserAction(error: Error | string, context: string): string {
    const errorMessage = typeof error === 'string' ? error : error.message;
    
    if (errorMessage.includes('network')) {
      return 'يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى';
    }
    
    if (errorMessage.includes('permission')) {
      return 'يرجى التحقق من الصلاحيات والمحاولة مرة أخرى';
    }
    
    if (errorMessage.includes('validation') || context.includes('form')) {
      return 'يرجى مراجعة البيانات المدخلة والتأكد من صحتها';
    }
    
    if (errorMessage.includes('timeout')) {
      return 'انتهت مهلة الاستجابة، يرجى المحاولة مرة أخرى';
    }
    
    if (context.includes('upload')) {
      return 'فشل في رفع الملف، يرجى التحقق من حجم ونوع الملف';
    }

    return 'حدث خطأ غير متوقع، يرجى المحاول�� مرة أخرى أو التواصل مع الدعم الفني';
  }

  /**
   * إضافة للسجل التاريخي
   */
  private addToHistory(errorInfo: ErrorInfo): void {
    this.errorHistory.unshift(errorInfo);
    
    // الحفاظ على حجم السجل
    if (this.errorHistory.length > this.maxHistorySize) {
      this.errorHistory = this.errorHistory.slice(0, this.maxHistorySize);
    }

    // حفظ في localStorage
    try {
      const recentErrors = this.errorHistory.slice(0, 10).map(err => ({
        code: err.code,
        message: err.message,
        severity: err.severity,
        timestamp: err.timestamp,
        context: err.context,
        recoverable: err.recoverable
      }));
      
      localStorage.setItem('app_error_history', JSON.stringify(recentErrors));
    } catch (error) {
      console.warn('Failed to save error history to localStorage:', error);
    }
  }

  /**
   * تسجيل في وحدة التحكم
   */
  private logToConsole(errorInfo: ErrorInfo): void {
    const logMethod = errorInfo.severity === 'critical' ? 'error' : 
                     errorInfo.severity === 'high' ? 'error' : 
                     errorInfo.severity === 'medium' ? 'warn' : 'log';

    console[logMethod](`[${errorInfo.severity.toUpperCase()}] ${errorInfo.code}:`, {
      message: errorInfo.message,
      context: errorInfo.context,
      timestamp: errorInfo.timestamp,
      stack: errorInfo.stack,
      userAction: errorInfo.userAction
    });
  }

  /**
   * إظهار إشعار للمستخدم
   */
  private showToast(errorInfo: ErrorInfo): void {
    // إنشاء إشعار مخصص
    this.createToast(errorInfo);
  }

  /**
   * إنشاء إشعار مرئي
   */
  private createToast(errorInfo: ErrorInfo): void {
    const toastContainer = document.getElementById('toast-container') || this.createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${errorInfo.severity}`;
    toast.style.cssText = `
      background: ${this.getToastColor(errorInfo.severity)};
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      display: flex;
      align-items: center;
      gap: 8px;
      animation: slideIn 0.3s ease-out;
      direction: rtl;
      font-family: 'Arial', sans-serif;
      font-size: 14px;
      max-width: 400px;
      word-wrap: break-word;
    `;

    const icon = this.getToastIcon(errorInfo.severity);
    const message = errorInfo.severity === 'low' ? errorInfo.message : errorInfo.userAction;

    toast.innerHTML = `
      <span style="font-size: 18px;">${icon}</span>
      <div style="flex: 1;">
        <div style="font-weight: bold; margin-bottom: 4px;">${this.getSeverityText(errorInfo.severity)}</div>
        <div style="font-size: 13px; opacity: 0.9;">${message}</div>
      </div>
      <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; font-size: 18px; cursor: pointer; opacity: 0.7; margin-right: 8px;">×</button>
    `;

    toastContainer.appendChild(toast);

    // إزالة تلقائية
    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
      }
    }, 5000);
  }

  /**
   * إنشاء حاوية الإشعارات
   */
  private createToastContainer(): HTMLElement {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      pointer-events: none;
    `;

    // إضافة CSS للانيميشن
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
      .toast { pointer-events: auto; }
    `;
    document.head.appendChild(style);

    document.body.appendChild(container);
    return container;
  }

  /**
   * ألوان الإشعارات
   */
  private getToastColor(severity: ErrorInfo['severity']): string {
    switch (severity) {
      case 'critical': return '#dc2626'; // أحمر
      case 'high': return '#ea580c';     // برتقالي
      case 'medium': return '#d97706';   // أصفر
      case 'low': return '#2563eb';      // أزرق
      default: return '#6b7280';         // رمادي
    }
  }

  /**
   * أيقونات الإشعارات
   */
  private getToastIcon(severity: ErrorInfo['severity']): string {
    switch (severity) {
      case 'critical': return '🚨';
      case 'high': return '⚠️';
      case 'medium': return '⚡';
      case 'low': return 'ℹ️';
      default: return '📝';
    }
  }

  /**
   * نصوص مستوى الخطورة
   */
  private getSeverityText(severity: ErrorInfo['severity']): string {
    switch (severity) {
      case 'critical': return 'خطأ حرج';
      case 'high': return 'خطأ مهم';
      case 'medium': return 'تحذير';
      case 'low': return 'إشعار';
      default: return 'خطأ';
    }
  }

  /**
   * إرسال للخادم
   */
  private async logToServer(errorInfo: ErrorInfo): Promise<void> {
    try {
      await fetch('/api/errors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...errorInfo,
          url: window.location.href,
          userAgent: navigator.userAgent,
          userId: this.getCurrentUserId()
        }),
      });
    } catch (error) {
      console.warn('Failed to log error to server:', error);
    }
  }

  /**
   * الحصول على معرف المستخدم الحالي
   */
  private getCurrentUserId(): string | null {
    try {
      return localStorage.getItem('userId') || sessionStorage.getItem('userId') || null;
    } catch {
      return null;
    }
  }

  /**
   * الحصول على سجل الأخطاء
   */
  getErrorHistory(): ErrorInfo[] {
    return [...this.errorHistory];
  }

  /**
   * مسح سجل الأخطاء
   */
  clearErrorHistory(): void {
    this.errorHistory = [];
    try {
      localStorage.removeItem('app_error_history');
    } catch (error) {
      console.warn('Failed to clear error history from localStorage:', error);
    }
  }

  /**
   * إحصائيات الأخطاء
   */
  getErrorStats(): {
    total: number;
    bySeverity: Record<ErrorInfo['severity'], number>;
    recent: number;
  } {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

    const stats = {
      total: this.errorHistory.length,
      bySeverity: {
        low: 0,
        medium: 0,
        high: 0,
        critical: 0
      } as Record<ErrorInfo['severity'], number>,
      recent: 0
    };

    this.errorHistory.forEach(error => {
      stats.bySeverity[error.severity]++;
      if (error.timestamp >= oneHourAgo) {
        stats.recent++;
      }
    });

    return stats;
  }
}

// إنشاء instance واحد للتطبيق
export const ErrorHandler = new ErrorHandlerClass();

/**
 * Hook للاستخدام في React Components
 */
export const useErrorHandler = () => {
  return {
    handleError: ErrorHandler.handleError.bind(ErrorHandler),
    withErrorHandling: ErrorHandler.withErrorHandling.bind(ErrorHandler),
    handleAsync: ErrorHandler.handleAsync.bind(ErrorHandler),
    getErrorHistory: ErrorHandler.getErrorHistory.bind(ErrorHandler),
    clearErrorHistory: ErrorHandler.clearErrorHistory.bind(ErrorHandler),
    getErrorStats: ErrorHandler.getErrorStats.bind(ErrorHandler)
  };
};

/**
 * معالج الأخطاء العام للتطبيق
 */
export const setupGlobalErrorHandler = () => {
  // معالج أخطاء JavaScript غير المتوقعة
  window.addEventListener('error', (event) => {
    ErrorHandler.handleError(
      new Error(event.message),
      'Global Error Handler',
      { 
        showToast: true,
        logToServer: true,
        logToConsole: true
      }
    );
  });

  // معالج Promise rejections غير المعالجة
  window.addEventListener('unhandledrejection', (event) => {
    ErrorHandler.handleError(
      new Error(event.reason),
      'Unhandled Promise Rejection',
      { 
        showToast: true,
        logToServer: true,
        logToConsole: true
      }
    );
    
    // منع عرض الخطأ في وحدة التحكم
    event.preventDefault();
  });

  console.log('✅ Global error handler initialized');
};

export default ErrorHandler;
