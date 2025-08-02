/**
 * نظام التحقق من الدخل الشامل
 * Universal Input Validation System
 */

export interface ValidationRule {
  minLength?: number;
  maxLength?: number;
  maxWords?: number;
  allowedChars?: RegExp;
  required?: boolean;
  customValidator?: (value: string) => boolean;
  errorMessage?: string;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
  sanitizedValue?: string;
}

export class InputValidator {
  private static defaultRules: ValidationRule = {
    minLength: 1,
    maxWords: 100,
    allowedChars: /^[a-zA-Z0-9\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF_\-\s.,!?()[\]{}":;]+$/,
    required: true,
    errorMessage: "مدخل غير صالح، يرجى التصحيح والمحاولة مرة أخرى"
  };

  /**
   * التحقق من صحة النص
   */
  static validateText(value: string, rules: Partial<ValidationRule> = {}): ValidationResult {
    const appliedRules = { ...this.defaultRules, ...rules };
    
    try {
      // التحقق من الإلزامية
      if (appliedRules.required && (!value || value.trim().length === 0)) {
        return {
          isValid: false,
          error: "هذا الحقل مطلوب"
        };
      }

      // إذا كان الحقل فارغًا وغير مطلوب
      if (!value || value.trim().length === 0) {
        return {
          isValid: true,
          sanitizedValue: ""
        };
      }

      const trimmedValue = value.trim();

      // التحقق من الحد الأدنى للطول
      if (appliedRules.minLength && trimmedValue.length < appliedRules.minLength) {
        return {
          isValid: false,
          error: `يجب أن يكون النص على الأقل ${appliedRules.minLength} حرف`
        };
      }

      // التحقق من الحد الأقصى للطول
      if (appliedRules.maxLength && trimmedValue.length > appliedRules.maxLength) {
        return {
          isValid: false,
          error: `يجب أن لا يزيد النص عن ${appliedRules.maxLength} حرف`
        };
      }

      // التحقق من عدد الكلمات
      if (appliedRules.maxWords) {
        const wordCount = trimmedValue.split(/\s+/).filter(word => word.length > 0).length;
        if (wordCount > appliedRules.maxWords) {
          return {
            isValid: false,
            error: `يجب أن لا يزيد عدد الكلمات عن ${appliedRules.maxWords} كلمة`
          };
        }
      }

      // التحقق من الأحرف المسموحة
      if (appliedRules.allowedChars && !appliedRules.allowedChars.test(trimmedValue)) {
        return {
          isValid: false,
          error: appliedRules.errorMessage || "يحتوي النص على أحرف غير مسموحة"
        };
      }

      // التحقق المخصص
      if (appliedRules.customValidator && !appliedRules.customValidator(trimmedValue)) {
        return {
          isValid: false,
          error: appliedRules.errorMessage || "النص لا يلبي المتطلبات المطلوبة"
        };
      }

      // تنظيف النص
      const sanitizedValue = this.sanitizeInput(trimmedValue);

      return {
        isValid: true,
        sanitizedValue
      };

    } catch (error) {
      console.error('Input validation error:', error);
      return {
        isValid: false,
        error: "حدث خطأ أثناء التحقق من صحة الإدخال"
      };
    }
  }

  /**
   * تنظيف الإدخال من المحتوى الضار
   */
  static sanitizeInput(value: string): string {
    if (!value) return "";
    
    return value
      .trim()
      // إزالة النصوص البرمجية الضارة
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/vbscript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      // تنظيف HTML tags الأساسية
      .replace(/<(?!\/?(b|i|u|strong|em|br|p)\b)[^>]*>/gi, '')
      // إزالة المسافات الزائدة
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * التحقق من البريد الإلكتروني
   */
  static validateEmail(email: string): ValidationResult {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email || email.trim().length === 0) {
      return {
        isValid: false,
        error: "البريد الإلكتروني مطلوب"
      };
    }

    if (!emailRegex.test(email)) {
      return {
        isValid: false,
        error: "صيغة البريد الإلكتروني غير صحيحة"
      };
    }

    return {
      isValid: true,
      sanitizedValue: email.toLowerCase().trim()
    };
  }

  /**
   * التحقق من رقم الهاتف
   */
  static validatePhone(phone: string): ValidationResult {
    const phoneRegex = /^[+]?[\d\s\-()]{8,15}$/;
    
    if (!phone || phone.trim().length === 0) {
      return {
        isValid: false,
        error: "رقم الهاتف مطلوب"
      };
    }

    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    
    if (!phoneRegex.test(phone)) {
      return {
        isValid: false,
        error: "صيغة رقم الهاتف غير صحيحة"
      };
    }

    return {
      isValid: true,
      sanitizedValue: cleanPhone
    };
  }

  /**
   * التحقق من كلمة المرور
   */
  static validatePassword(password: string, minLength: number = 8): ValidationResult {
    if (!password || password.length === 0) {
      return {
        isValid: false,
        error: "كلمة المرور مطلوبة"
      };
    }

    if (password.length < minLength) {
      return {
        isValid: false,
        error: `كلمة المرور يجب أن تكون على الأقل ${minLength} أحرف`
      };
    }

    // التحقق من قوة كلمة المرور
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    const strength = [hasLower, hasUpper, hasNumbers, hasSpecial].filter(Boolean).length;

    if (strength < 2) {
      return {
        isValid: false,
        error: "كلمة المرور ضعيفة. يجب أن تحتوي على أحرف كبيرة وصغيرة وأرقام"
      };
    }

    return {
      isValid: true,
      sanitizedValue: password
    };
  }

  /**
   * التحقق من الملفات المرفوعة
   */
  static validateFile(
    file: File, 
    options: {
      maxSize?: number;
      allowedTypes?: string[];
      allowedExtensions?: string[];
    } = {}
  ): ValidationResult {
    const {
      maxSize = 100 * 1024 * 1024, // 100MB default
      allowedTypes = [],
      allowedExtensions = []
    } = options;

    if (!file) {
      return {
        isValid: false,
        error: "لم يتم اختيار ملف"
      };
    }

    // التحقق من حجم الملف
    if (file.size > maxSize) {
      const maxSizeMB = Math.round(maxSize / (1024 * 1024));
      return {
        isValid: false,
        error: `حجم الملف كبير جداً. الحد الأقصى هو ${maxSizeMB} ميجابايت`
      };
    }

    // التحقق من نوع الملف
    if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `نوع الملف غير مدعوم. الأنواع المدعومة: ${allowedTypes.join(', ')}`
      };
    }

    // التحقق من امتداد الملف
    if (allowedExtensions.length > 0) {
      const fileExtension = file.name.toLowerCase().split('.').pop();
      if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
        return {
          isValid: false,
          error: `امتداد الملف غير مدعوم. الامتدادات المدعومة: ${allowedExtensions.join(', ')}`
        };
      }
    }

    return {
      isValid: true,
      sanitizedValue: file.name
    };
  }

  /**
   * التحقق من URL
   */
  static validateURL(url: string): ValidationResult {
    if (!url || url.trim().length === 0) {
      return {
        isValid: false,
        error: "الرابط مطلوب"
      };
    }

    try {
      new URL(url);
      return {
        isValid: true,
        sanitizedValue: url.trim()
      };
    } catch {
      return {
        isValid: false,
        error: "صيغة الرابط غير صحيحة"
      };
    }
  }

  /**
   * التحقق من الأرقام
   */
  static validateNumber(
    value: string | number, 
    options: {
      min?: number;
      max?: number;
      integer?: boolean;
    } = {}
  ): ValidationResult {
    const { min, max, integer = false } = options;

    if (value === '' || value === null || value === undefined) {
      return {
        isValid: false,
        error: "الرقم مطلوب"
      };
    }

    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (isNaN(num)) {
      return {
        isValid: false,
        error: "يجب إدخال رقم صحيح"
      };
    }

    if (integer && !Number.isInteger(num)) {
      return {
        isValid: false,
        error: "يجب إدخال رقم صحيح بدون كسور"
      };
    }

    if (min !== undefined && num < min) {
      return {
        isValid: false,
        error: `يجب أن يكون الرقم على الأقل ${min}`
      };
    }

    if (max !== undefined && num > max) {
      return {
        isValid: false,
        error: `��جب أن لا يزيد الرقم عن ${max}`
      };
    }

    return {
      isValid: true,
      sanitizedValue: num.toString()
    };
  }
}

/**
 * Hook للتحقق من الإدخال في React
 */
export const useInputValidation = () => {
  return {
    validateText: InputValidator.validateText,
    validateEmail: InputValidator.validateEmail,
    validatePhone: InputValidator.validatePhone,
    validatePassword: InputValidator.validatePassword,
    validateFile: InputValidator.validateFile,
    validateURL: InputValidator.validateURL,
    validateNumber: InputValidator.validateNumber,
    sanitizeInput: InputValidator.sanitizeInput
  };
};

export default InputValidator;
