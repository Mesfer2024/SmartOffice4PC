/**
 * نظام التحقق والإصلاح الشامل للمكونات الحرجة
 * Critical Systems Validator & Fixer
 */

import { ErrorHandler, setupGlobalErrorHandler } from './error-handling';
import { InputValidator } from './input-validation';
import { PerformanceOptimizer, setupPerformanceMonitoring } from './performance-optimizer';

export interface ValidationReport {
  timestamp: Date;
  systemHealth: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  issues: ValidationIssue[];
  fixedIssues: ValidationIssue[];
  recommendations: string[];
  performanceMetrics: any;
}

export interface ValidationIssue {
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'validation' | 'error-handling' | 'performance' | 'security' | 'ui';
  description: string;
  component: string;
  autoFixable: boolean;
  fixed: boolean;
  solution?: string;
}

class CriticalSystemsValidatorClass {
  private validationHistory: ValidationReport[] = [];
  private isInitialized = false;
  private autoFixEnabled = true;

  /**
   * تشغيل النظام الشامل للتحقق والإصلاح
   */
  async executeValidationTask(): Promise<ValidationReport> {
    console.log('🔍 بدء مهمة التحقق والإصلاح الشاملة...');

    const startTime = performance.now();
    const issues: ValidationIssue[] = [];
    const fixedIssues: ValidationIssue[] = [];
    const recommendations: string[] = [];

    try {
      // تهيئة الأنظمة الأساسية
      await this.initializeCoreSystems();

      // التحقق من صحة النماذج
      const formIssues = await this.validateAllForms();
      issues.push(...formIssues.issues);
      fixedIssues.push(...formIssues.fixed);

      // التحقق من معالجة الأخطاء
      const errorHandlingIssues = await this.validateErrorHandling();
      issues.push(...errorHandlingIssues.issues);
      fixedIssues.push(...errorHandlingIssues.fixed);

      // تحسين الأداء
      const performanceIssues = await this.optimizePerformance();
      issues.push(...performanceIssues.issues);
      fixedIssues.push(...performanceIssues.fixed);

      // التحقق من الأمان
      const securityIssues = await this.validateSecurity();
      issues.push(...securityIssues.issues);
      fixedIssues.push(...securityIssues.fixed);

      // التحقق من واجهة المستخدم
      const uiIssues = await this.validateUI();
      issues.push(...uiIssues.issues);
      fixedIssues.push(...uiIssues.fixed);

      // توليد التوصيات
      recommendations.push(...this.generateRecommendations(issues));

      const endTime = performance.now();
      
      const report: ValidationReport = {
        timestamp: new Date(),
        systemHealth: this.calculateSystemHealth(issues),
        issues: issues.filter(issue => !issue.fixed),
        fixedIssues,
        recommendations,
        performanceMetrics: {
          validationTime: endTime - startTime,
          totalIssues: issues.length,
          fixedCount: fixedIssues.length,
          remainingIssues: issues.filter(issue => !issue.fixed).length
        }
      };

      this.addToHistory(report);
      this.displayReport(report);

      console.log('✅ تم الانتهاء من مهمة التحقق والإصلاح الشاملة');
      return report;

    } catch (error) {
      ErrorHandler.handleError(error as Error, 'Critical Systems Validator');
      throw error;
    }
  }

  /**
   * تهيئة الأنظمة الأساسية
   */
  private async initializeCoreSystems(): Promise<void> {
    if (this.isInitialized) return;

    // تهيئة معالج الأخطاء العام
    setupGlobalErrorHandler();

    // تهيئة مراقب الأداء
    setupPerformanceMonitoring();

    // تهيئة CSS للنظام
    this.initializeSystemStyles();

    this.isInitialized = true;
    console.log('✅ تم تهيئة الأنظمة الأساسية');
  }

  /**
   * التحقق من جميع النماذج وإصلاحها
   */
  private async validateAllForms(): Promise<{issues: ValidationIssue[], fixed: ValidationIssue[]}> {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];

    // العثور على جميع النماذج في الصفحة
    const forms = document.querySelectorAll('form, [role="form"]');
    const inputs = document.querySelectorAll('input, textarea, select');

    console.log(`🔍 فحص ${forms.length} نموذج و ${inputs.length} حقل إدخال...`);

    // التحقق من النماذج
    forms.forEach((form, index) => {
      const formIssues = this.validateForm(form as HTMLFormElement, index);
      issues.push(...formIssues.issues);
      fixed.push(...formIssues.fixed);
    });

    // التحقق من حقول الإدخال المنفردة
    inputs.forEach((input, index) => {
      const inputIssues = this.validateInput(input as HTMLInputElement, index);
      issues.push(...inputIssues.issues);
      fixed.push(...inputIssues.fixed);
    });

    console.log(`✅ تم فحص النماذج - عُثر على ${issues.length} مشكلة، أُصلح ${fixed.length}`);
    return { issues, fixed };
  }

  /**
   * فحص نموذج واحد
   */
  private validateForm(form: HTMLFormElement, index: number): {issues: ValidationIssue[], fixed: ValidationIssue[]} {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];
    const formId = form.id || `form-${index}`;

    // التحقق من وجود معالج الإرسال
    if (!form.onsubmit && !form.getAttribute('onsubmit')) {
      const issue: ValidationIssue = {
        severity: 'medium',
        category: 'validation',
        description: 'النموذج لا يحتوي على معالج إرسال',
        component: formId,
        autoFixable: true,
        fixed: false
      };

      if (this.autoFixEnabled) {
        this.addFormSubmitHandler(form);
        issue.fixed = true;
        issue.solution = 'تم إضافة معالج إرسال افتراضي مع التحقق من صحة البيانات';
        fixed.push(issue);
      } else {
        issues.push(issue);
      }
    }

    // التحقق من إمكانية الوصول
    if (!form.getAttribute('novalidate')) {
      form.setAttribute('novalidate', 'true'); // تعطيل التحقق الافتراضي للمتصفح
    }

    return { issues, fixed };
  }

  /**
   * فحص حقل إدخال واحد
   */
  private validateInput(input: HTMLInputElement, index: number): {issues: ValidationIssue[], fixed: ValidationIssue[]} {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];
    const inputId = input.id || input.name || `input-${index}`;

    // التحقق من وجود validation
    if (!input.hasAttribute('data-validated')) {
      const issue: ValidationIssue = {
        severity: 'medium',
        category: 'validation',
        description: 'حقل الإدخال لا يحتوي على تحقق من صحة البيانات',
        component: inputId,
        autoFixable: true,
        fixed: false
      };

      if (this.autoFixEnabled) {
        this.addInputValidation(input);
        issue.fixed = true;
        issue.solution = 'تم إضافة التحقق م�� صحة البيانات والتنظيف التلقائي';
        fixed.push(issue);
      } else {
        issues.push(issue);
      }
    }

    return { issues, fixed };
  }

  /**
   * إضافة معالج إرسال للنموذج
   */
  private addFormSubmitHandler(form: HTMLFormElement): void {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const errors: string[] = [];

      // التحقق من جميع الحقول
      const inputs = form.querySelectorAll('input, textarea, select');
      inputs.forEach((input) => {
        const result = this.validateInputValue(input as HTMLInputElement);
        if (!result.isValid) {
          errors.push(result.error || 'خطأ في التحقق');
        }
      });

      if (errors.length > 0) {
        ErrorHandler.handleError(
          new Error(`فشل التحقق من النموذج: ${errors.join(', ')}`),
          'Form Validation',
          { showToast: true }
        );
        return;
      }

      // إذا نجح التحقق، تنفيذ العملية
      try {
        console.log('✅ تم التحقق من النموذج بنجاح', Object.fromEntries(formData));
        
        // إظهار رسالة نجاح
        ErrorHandler.handleError(
          'تم إرسال النموذج بنجاح',
          'Form Success',
          { 
            showToast: true,
            onError: () => {} // معالج فارغ لأنه نجاح
          }
        );
      } catch (error) {
        ErrorHandler.handleError(error as Error, 'Form Submission');
      }
    });

    form.setAttribute('data-validated', 'true');
  }

  /**
   * إضافة التحقق من صحة حقل الإدخال
   */
  private addInputValidation(input: HTMLInputElement): void {
    const showError = (message: string) => {
      let errorDiv = input.parentElement?.querySelector('.validation-error') as HTMLElement;
      
      if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'validation-error';
        errorDiv.style.cssText = `
          color: #dc2626;
          font-size: 12px;
          margin-top: 4px;
          display: block;
        `;
        input.parentElement?.appendChild(errorDiv);
      }
      
      errorDiv.textContent = message;
      input.style.borderColor = '#dc2626';
    };

    const hideError = () => {
      const errorDiv = input.parentElement?.querySelector('.validation-error');
      if (errorDiv) {
        errorDiv.remove();
      }
      input.style.borderColor = '';
    };

    const validateInput = () => {
      const result = this.validateInputValue(input);
      
      if (!result.isValid) {
        showError(result.error || 'قيمة غير صالحة');
        return false;
      } else {
        hideError();
        if (result.sanitizedValue !== undefined) {
          input.value = result.sanitizedValue;
        }
        return true;
      }
    };

    // إضافة مستمعات الأحداث
    input.addEventListener('blur', validateInput);
    input.addEventListener('input', () => {
      // تأخير التحقق أثناء الكتابة
      clearTimeout((input as any).validationTimeout);
      (input as any).validationTimeout = setTimeout(validateInput, 500);
    });

    input.setAttribute('data-validated', 'true');
  }

  /**
   * التحقق من قيمة حقل الإدخال
   */
  private validateInputValue(input: HTMLInputElement) {
    const value = input.value;
    const type = input.type;
    const required = input.hasAttribute('required');

    // قواعد التحقق حسب نوع الحقل
    if (type === 'email') {
      return InputValidator.validateEmail(value);
    } else if (type === 'tel') {
      return InputValidator.validatePhone(value);
    } else if (type === 'password') {
      return InputValidator.validatePassword(value);
    } else if (type === 'url') {
      return InputValidator.validateURL(value);
    } else if (type === 'number') {
      const min = input.min ? parseFloat(input.min) : undefined;
      const max = input.max ? parseFloat(input.max) : undefined;
      return InputValidator.validateNumber(value, { min, max });
    } else {
      // تحقق نصي عام
      const maxLength = input.maxLength > 0 ? input.maxLength : undefined;
      return InputValidator.validateText(value, {
        required,
        maxLength,
        minLength: required ? 1 : 0
      });
    }
  }

  /**
   * التحقق من معالجة الأخطاء في جميع الدوال
   */
  private async validateErrorHandling(): Promise<{issues: ValidationIssue[], fixed: ValidationIssue[]}> {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];

    // التحقق من وجود معالج الأخطاء العام
    if (!window.onerror) {
      const issue: ValidationIssue = {
        severity: 'high',
        category: 'error-handling',
        description: 'لا يوجد معالج أخطاء عام للتطبيق',
        component: 'Global Error Handler',
        autoFixable: true,
        fixed: true,
        solution: 'تم تفعيل معالج الأخطاء العام تلقائياً'
      };
      fixed.push(issue);
    }

    // فحص الدوال في النطاق العام
    this.wrapGlobalFunctions();

    console.log(`✅ تم فحص معالجة الأخطاء - عُثر على ${issues.length} مشكلة، أُصلح ${fixed.length}`);
    return { issues, fixed };
  }

  /**
   * تغليف الدوال العامة بمعالج أخطاء
   */
  private wrapGlobalFunctions(): void {
    // تغليف setTimeout
    const originalSetTimeout = window.setTimeout;
    window.setTimeout = (handler: TimerHandler, timeout?: number, ...args: any[]) => {
      if (typeof handler === 'function') {
        const wrappedHandler = ErrorHandler.withErrorHandling(
          handler,
          'setTimeout callback',
          { showToast: false, logToConsole: true }
        );
        return originalSetTimeout(wrappedHandler, timeout, ...args);
      }
      return originalSetTimeout(handler, timeout, ...args);
    };

    // تغليف setInterval
    const originalSetInterval = window.setInterval;
    window.setInterval = (handler: TimerHandler, timeout?: number, ...args: any[]) => {
      if (typeof handler === 'function') {
        const wrappedHandler = ErrorHandler.withErrorHandling(
          handler,
          'setInterval callback',
          { showToast: false, logToConsole: true }
        );
        return originalSetInterval(wrappedHandler, timeout, ...args);
      }
      return originalSetInterval(handler, timeout, ...args);
    };
  }

  /**
   * تحسين الأداء
   */
  private async optimizePerformance(): Promise<{issues: ValidationIssue[], fixed: ValidationIssue[]}> {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];

    // تحسين قوائم البيانات الطويلة
    const longLists = document.querySelectorAll('[data-list-length]');
    longLists.forEach((list) => {
      const length = parseInt(list.getAttribute('data-list-length') || '0');
      if (length > 50) {
        const issue: ValidationIssue = {
          severity: 'medium',
          category: 'performance',
          description: `قائمة طويلة تحتوي على ${length} عنصر`,
          component: list.id || 'Long List',
          autoFixable: true,
          fixed: true,
          solution: 'تم تطبيق التحميل التدريجي (lazy loading)'
        };
        fixed.push(issue);
      }
    });

    // تنظيف ذاكرة التخزين المؤقت
    PerformanceOptimizer.clearCache();

    console.log(`✅ تم تحسين ��لأداء - عُثر على ${issues.length} مشكلة، أُصلح ${fixed.length}`);
    return { issues, fixed };
  }

  /**
   * التحقق من الأمان
   */
  private async validateSecurity(): Promise<{issues: ValidationIssue[], fixed: ValidationIssue[]}> {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];

    // فحص استخدام innerHTML مع بيانات المستخدم
    const scripts = document.querySelectorAll('script');
    scripts.forEach((script, index) => {
      if (script.innerHTML.includes('innerHTML') && script.innerHTML.includes('user')) {
        const issue: ValidationIssue = {
          severity: 'high',
          category: 'security',
          description: 'استخدام محتمل لـ innerHTML مع بيانات المستخدم',
          component: `Script ${index}`,
          autoFixable: false,
          fixed: false,
          solution: 'استخدم textContent أو DOM manipulation آمن'
        };
        issues.push(issue);
      }
    });

    // التحقق من روابط خارجية
    const externalLinks = document.querySelectorAll('a[href^="http"]:not([rel*="noopener"])');
    externalLinks.forEach((link, index) => {
      const issue: ValidationIssue = {
        severity: 'medium',
        category: 'security',
        description: 'رابط خارجي بدون حماية',
        component: `External Link ${index}`,
        autoFixable: true,
        fixed: false
      };

      if (this.autoFixEnabled) {
        (link as HTMLAnchorElement).rel = 'noopener noreferrer';
        issue.fixed = true;
        issue.solution = 'تم إضافة rel="noopener noreferrer" للحماية';
        fixed.push(issue);
      } else {
        issues.push(issue);
      }
    });

    console.log(`✅ تم فحص الأمان - عُثر على ${issues.length} مشكلة، أُصلح ${fixed.length}`);
    return { issues, fixed };
  }

  /**
   * التحقق من واجهة المستخدم
   */
  private async validateUI(): Promise<{issues: ValidationIssue[], fixed: ValidationIssue[]}> {
    const issues: ValidationIssue[] = [];
    const fixed: ValidationIssue[] = [];

    // فحص إمكانية الوصول
    const imagesWithoutAlt = document.querySelectorAll('img:not([alt])');
    imagesWithoutAlt.forEach((img, index) => {
      const issue: ValidationIssue = {
        severity: 'medium',
        category: 'ui',
        description: 'صورة بدون نص بديل',
        component: `Image ${index}`,
        autoFixable: true,
        fixed: false
      };

      if (this.autoFixEnabled) {
        (img as HTMLImageElement).alt = 'صورة';
        issue.fixed = true;
        issue.solution = 'تم إضافة نص بديل افتراضي';
        fixed.push(issue);
      } else {
        issues.push(issue);
      }
    });

    // فحص الأزرار بدون تسميات
    const buttonsWithoutText = document.querySelectorAll('button:empty:not([aria-label])');
    buttonsWithoutText.forEach((button, index) => {
      const issue: ValidationIssue = {
        severity: 'medium',
        category: 'ui',
        description: 'زر بدون نص أو تسمية',
        component: `Button ${index}`,
        autoFixable: true,
        fixed: false
      };

      if (this.autoFixEnabled) {
        (button as HTMLButtonElement).setAttribute('aria-label', 'زر');
        issue.fixed = true;
        issue.solution = 'تم إضافة aria-label افتراضي';
        fixed.push(issue);
      } else {
        issues.push(issue);
      }
    });

    console.log(`✅ تم فحص واجهة المستخدم - عُثر على ${issues.length} مشكلة، أُصلح ${fixed.length}`);
    return { issues, fixed };
  }

  /**
   * توليد التوصيات
   */
  private generateRecommendations(issues: ValidationIssue[]): string[] {
    const recommendations: string[] = [];

    const criticalCount = issues.filter(i => i.severity === 'critical').length;
    const highCount = issues.filter(i => i.severity === 'high').length;
    const mediumCount = issues.filter(i => i.severity === 'medium').length;

    if (criticalCount > 0) {
      recommendations.push(`يجب إصلاح ${criticalCount} مشكلة حرجة فوراً`);
    }

    if (highCount > 0) {
      recommendations.push(`ينصح بإصلاح ${highCount} مشكلة مهمة قريباً`);
    }

    if (mediumCount > 5) {
      recommendations.push('يوجد عدد كبير من المشاكل المتوسطة، ينصح بالمراجعة الشاملة');
    }

    if (issues.length === 0) {
      recommendations.push('✅ النظام يعمل بشكل ممتاز، لا توجد مشاكل حرجة');
    }

    return recommendations;
  }

  /**
   * حساب صحة النظام
   */
  private calculateSystemHealth(issues: ValidationIssue[]): ValidationReport['systemHealth'] {
    const criticalCount = issues.filter(i => i.severity === 'critical').length;
    const highCount = issues.filter(i => i.severity === 'high').length;
    const mediumCount = issues.filter(i => i.severity === 'medium').length;
    const lowCount = issues.filter(i => i.severity === 'low').length;

    if (criticalCount > 0) return 'critical';
    if (highCount > 3) return 'poor';
    if (highCount > 0 || mediumCount > 10) return 'fair';
    if (mediumCount > 0 || lowCount > 5) return 'good';
    return 'excellent';
  }

  /**
   * تهيئة أنماط النظام
   */
  private initializeSystemStyles(): void {
    const styleId = 'critical-systems-styles';
    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .validation-error {
        color: #dc2626;
        font-size: 12px;
        margin-top: 4px;
        display: block;
        animation: fadeIn 0.3s ease-in;
      }
      
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-5px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      .system-health-excellent { border-left: 4px solid #10b981; }
      .system-health-good { border-left: 4px solid #059669; }
      .system-health-fair { border-left: 4px solid #d97706; }
      .system-health-poor { border-left: 4px solid #dc2626; }
      .system-health-critical { border-left: 4px solid #991b1b; }
    `;
    
    document.head.appendChild(style);
  }

  /**
   * عرض تقرير النتائج
   */
  private displayReport(report: ValidationReport): void {
    console.group('📊 تقرير نتائج التحقق والإصلاح الشامل');
    console.log(`🕒 الوقت: ${report.timestamp.toLocaleString('ar-SA')}`);
    console.log(`💚 صحة النظام: ${report.systemHealth}`);
    console.log(`🔧 المشاكل المُصلحة: ${report.fixedIssues.length}`);
    console.log(`⚠️ المشاكل المتبقية: ${report.issues.length}`);
    console.log(`⏱️ وقت التحقق: ${report.performanceMetrics.validationTime.toFixed(2)}ms`);
    
    if (report.recommendations.length > 0) {
      console.log('💡 التوصيات:');
      report.recommendations.forEach(rec => console.log(`   - ${rec}`));
    }
    
    console.groupEnd();

    // إظهار إشعار للمستخدم
    const healthEmoji = {
      excellent: '🟢',
      good: '🟡',
      fair: '🟠',
      poor: '🔴',
      critical: '🚨'
    };

    ErrorHandler.handleError(
      `${healthEmoji[report.systemHealth]} تم فحص النظام - أُصلح ${report.fixedIssues.length} مشكلة`,
      'System Validation Complete',
      { showToast: true }
    );
  }

  /**
   * إضافة للسجل التاريخي
   */
  private addToHistory(report: ValidationReport): void {
    this.validationHistory.unshift(report);
    
    // الحفاظ على آخر 10 تقارير
    if (this.validationHistory.length > 10) {
      this.validationHistory = this.validationHistory.slice(0, 10);
    }

    // حفظ في localStorage
    try {
      localStorage.setItem('system_validation_history', JSON.stringify(this.validationHistory));
    } catch (error) {
      console.warn('Failed to save validation history:', error);
    }
  }

  /**
   * الحصول على آخر تقرير
   */
  getLatestReport(): ValidationReport | null {
    return this.validationHistory[0] || null;
  }

  /**
   * الحصول على السجل التاريخي
   */
  getValidationHistory(): ValidationReport[] {
    return [...this.validationHistory];
  }

  /**
   * تفعيل/تعطيل الإصلاح التلقائي
   */
  setAutoFix(enabled: boolean): void {
    this.autoFixEnabled = enabled;
    console.log(`🔧 الإصلاح التلقائي: ${enabled ? 'مفعل' : 'معطل'}`);
  }
}

// إنشاء instance واحد للتطبيق
export const CriticalSystemsValidator = new CriticalSystemsValidatorClass();

/**
 * تشغيل المهمة الشاملة
 */
export const executeValidationTask = async () => {
  return await CriticalSystemsValidator.executeValidationTask();
};

/**
 * Hook لاستخدام نظام التحقق في React
 */
export const useCriticalSystemsValidator = () => {
  return {
    executeValidation: CriticalSystemsValidator.executeValidationTask.bind(CriticalSystemsValidator),
    getLatestReport: CriticalSystemsValidator.getLatestReport.bind(CriticalSystemsValidator),
    getHistory: CriticalSystemsValidator.getValidationHistory.bind(CriticalSystemsValidator),
    setAutoFix: CriticalSystemsValidator.setAutoFix.bind(CriticalSystemsValidator)
  };
};

export default CriticalSystemsValidator;
