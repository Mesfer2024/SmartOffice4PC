/**
 * محسن الطباعة العربية ومعالج مشاكل الترميز
 * Arabic Typography Enhancer and Encoding Fixer
 * 
 * يوفر أدوات شاملة لتحسين عرض النصوص العربية وإصلاح مشاكل الترميز
 */

// خريطة إصلاح الأحرف المعطوبة الشائعة
const ENCODING_FIXES = new Map<string, string>([
  // رموز UTF-8 المعطوبة
  ['���', ''],
  ['â€œ', '"'],
  ['â€', '"'],
  ['â€™', "'"],
  ['â€"', '–'],
  ['â€"', '—'],
  ['â€¢', '•'],
  
  // أحرف عربية معطوبة (أمثلة شائعة)
  ['Ø§', 'ا'],
  ['Ø¨', 'ب'],
  ['Øª', 'ت'],
  ['Ø«', 'ث'],
  ['Ø¬', 'ج'],
  ['Ø­', 'ح'],
  ['Ø®', 'خ'],
  ['Ø¯', 'د'],
  ['Ø°', 'ذ'],
  ['Ø±', 'ر'],
  ['Ø²', 'ز'],
  ['Ø³', 'س'],
  ['Ø´', 'ش'],
  ['Øµ', 'ص'],
  ['Ø¶', 'ض'],
  ['Ø·', 'ط'],
  ['Ø¸', 'ظ'],
  ['Ø¹', 'ع'],
  ['Øº', 'غ'],
  ['Ù ', 'ف'],
  ['Ù‚', 'ق'],
  ['Ùƒ', 'ك'],
  ['Ù„', 'ل'],
  ['Ù…', 'م'],
  ['Ù†', 'ن'],
  ['Ù‡', 'ه'],
  ['Ùˆ', 'و'],
  ['ÙŠ', 'ي'],
  ['Ø©', 'ة'],
  ['Ø¡', 'ء'],
  ['Ø¢', 'آ'],
  ['Ø£', 'أ'],
  ['Ø¤', 'ؤ'],
  ['Ø¦', 'ئ'],
  ['Ù‰', 'ى'],
  
  // أرقام عربية معطوبة
  ['Ù ', '٠'],
  ['Ù¡', '١'],
  ['Ù¢', '٢'],
  ['Ù£', '٣'],
  ['Ù¤', '٤'],
  ['Ù¥', '٥'],
  ['Ù¦', '٦'],
  ['Ù§', '٧'],
  ['Ù¨', '٨'],
  ['Ù©', '٩'],
  
  // علامات ترقيم عربية
  ['ØŒ', '،'],
  ['Ø›', '؛'],
  ['Ø؟', '؟'],
]);

// أنماط لاكتشاف النصوص المعطوبة
const BROKEN_PATTERNS = [
  // رموز UTF-8 معطوبة
  /[���]+/g,
  /â€[œ""'–—]/g,
  /Ã[\u0080-\u00FF]/g,
  /[\uFFFD\uFEFF]/g,
  
  // أحرف عربية معطوبة
  /[Ø-Ù][^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s][\x80-\xFF]/g,
];

/**
 * واجهة إعدادات التحسين
 */
interface EnhancementOptions {
  fixEncoding: boolean;
  normalizeArabic: boolean;
  removeInvisibleChars: boolean;
  fixPunctuation: boolean;
  preserveFormatting: boolean;
  autoDirection: boolean;
}

/**
 * إعدادات افتراضية للتحسين
 */
const DEFAULT_OPTIONS: EnhancementOptions = {
  fixEncoding: true,
  normalizeArabic: true,
  removeInvisibleChars: true,
  fixPunctuation: true,
  preserveFormatting: true,
  autoDirection: true,
};

/**
 * فئة محسن الطباعة العربية
 */
export class ArabicTypographyEnhancer {
  private options: EnhancementOptions;
  
  constructor(options: Partial<EnhancementOptions> = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  /**
   * إصلاح شامل للنص
   */
  enhance(text: string): string {
    if (!text || typeof text !== 'string') return text;
    
    let enhanced = text;
    
    // إصلاح مشاكل الترميز
    if (this.options.fixEncoding) {
      enhanced = this.fixEncoding(enhanced);
    }
    
    // إزالة الأحرف غير المرئية
    if (this.options.removeInvisibleChars) {
      enhanced = this.removeInvisibleCharacters(enhanced);
    }
    
    // تطبيع النصوص العربية
    if (this.options.normalizeArabic) {
      enhanced = this.normalizeArabicText(enhanced);
    }
    
    // إصلاح علامات الترقيم
    if (this.options.fixPunctuation) {
      enhanced = this.fixPunctuation(enhanced);
    }
    
    return enhanced.trim();
  }

  /**
   * إصلاح مشاكل الترميز
   */
  private fixEncoding(text: string): string {
    let fixed = text;
    
    // إصلاح الأحرف المعطوبة باستخدام الخريطة
    for (const [broken, correct] of ENCODING_FIXES.entries()) {
      if (fixed.includes(broken)) {
        fixed = fixed.replace(new RegExp(this.escapeRegex(broken), 'g'), correct);
      }
    }
    
    // إصلاح الأنماط المعطوبة
    for (const pattern of BROKEN_PATTERNS) {
      fixed = fixed.replace(pattern, '');
    }
    
    // إزالة BOM إذا وجد
    if (fixed.charCodeAt(0) === 0xFEFF) {
      fixed = fixed.slice(1);
    }
    
    return fixed;
  }

  /**
   * إزالة الأحرف غير المرئية
   */
  private removeInvisibleCharacters(text: string): string {
    return text
      .replace(/[\u200B-\u200F\u202A-\u202E]/g, '') // أحرف التحكم في الاتجاه
      .replace(/[\u2028\u2029]/g, '') // فواصل الأسطر الخاصة
      .replace(/[\uFEFF]/g, '') // Zero Width No-Break Space
      .replace(/[\u00AD]/g, ''); // Soft Hyphen
  }

  /**
   * تطبيع النصوص العربية
   */
  private normalizeArabicText(text: string): string {
    if (!this.hasArabicText(text)) return text;
    
    let normalized = text;
    
    // تطبيع الهمزات
    normalized = normalized
      .replace(/[أإآ]/g, 'ا')
      .replace(/[ؤ]/g, 'و')
      .replace(/[ئ]/g, 'ي')
      .replace(/[ى]/g, 'ي');
    
    // تطبيع التاء المربوطة والهاء
    normalized = normalized.replace(/[ة]/g, 'ة');
    
    // إزالة التشكيل المكرر (اختياري)
    if (!this.options.preserveFormatting) {
      normalized = normalized.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    }
    
    return normalized;
  }

  /**
   * إصلاح علامات الترقيم
   */
  private fixPunctuation(text: string): string {
    return text
      // إصلاح الفواصل المزدوجة
      .replace(/،{2,}/g, '،')
      .replace(/\.{2,}/g, '...')
      
      // إصلاح المسافات حول علامات الترقيم
      .replace(/\s*،\s*/g, '، ')
      .replace(/\s*؛\s*/g, '؛ ')
      .replace(/\s*؟\s*/g, '؟ ')
      .replace(/\s*!\s*/g, '! ')
      
      // إصلاح الاقتباس
      .replace(/"/g, '"')
      .replace(/'/g, "'")
      
      // إزالة المسافات المتعددة
      .replace(/\s{2,}/g, ' ');
  }

  /**
   * فحص وجود نص عربي
   */
  private hasArabicText(text: string): boolean {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
  }

  /**
   * تحديد اتجاه النص تلقائياً
   */
  getTextDirection(text: string): 'rtl' | 'ltr' | 'auto' {
    if (!text) return 'auto';
    
    const arabicChars = (text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) || []).length;
    const latinChars = (text.match(/[a-zA-Z]/g) || []).length;
    const totalChars = arabicChars + latinChars;
    
    if (totalChars === 0) return 'auto';
    
    const arabicRatio = arabicChars / totalChars;
    
    if (arabicRatio > 0.7) return 'rtl';
    if (arabicRatio < 0.3) return 'ltr';
    return 'auto';
  }

  /**
   * فحص وجود مشاكل ترميز
   */
  hasEncodingIssues(text: string): boolean {
    if (!text) return false;
    
    // فحص وجود رموز معطوبة
    for (const broken of ENCODING_FIXES.keys()) {
      if (text.includes(broken)) return true;
    }
    
    // فحص الأنماط المعطوبة
    for (const pattern of BROKEN_PATTERNS) {
      if (pattern.test(text)) return true;
    }
    
    return false;
  }

  /**
   * تقرير مفصل عن المشاكل
   */
  generateReport(text: string) {
    const issues = {
      encodingIssues: this.hasEncodingIssues(text),
      hasInvisibleChars: /[\u200B-\u200F\u202A-\u202E]/.test(text),
      hasBom: text.charCodeAt(0) === 0xFEFF,
      direction: this.getTextDirection(text),
      arabicChars: (text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) || []).length,
      latinChars: (text.match(/[a-zA-Z]/g) || []).length,
      length: text.length,
    };
    
    return {
      original: text,
      enhanced: this.enhance(text),
      issues,
      hasProblems: issues.encodingIssues || issues.hasInvisibleChars || issues.hasBom,
    };
  }

  /**
   * هروب الرموز الخاصة في regex
   */
  private escapeRegex(string: string): string {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

/**
 * مثيل مشارك من المحسن
 */
export const arabicEnhancer = new ArabicTypographyEnhancer();

/**
 * دوال مساعدة سريعة
 */
export const enhanceArabicText = (text: string) => arabicEnhancer.enhance(text);
export const getTextDirection = (text: string) => arabicEnhancer.getTextDirection(text);
export const hasEncodingIssues = (text: string) => arabicEnhancer.hasEncodingIssues(text);
export const generateEncodingReport = (text: string) => arabicEnhancer.generateReport(text);

/**
 * هوك React للتحسين التلقائي
 */
export function useEnhancedText(originalText: string, options?: Partial<EnhancementOptions>) {
  const enhancer = new ArabicTypographyEnhancer(options);
  
  const enhanced = enhancer.enhance(originalText);
  const direction = enhancer.getTextDirection(enhanced);
  const hasIssues = enhancer.hasEncodingIssues(originalText);
  
  return {
    original: originalText,
    enhanced,
    direction,
    hasIssues,
    report: enhancer.generateReport(originalText),
  };
}

/**
 * دالة تنظيف شاملة للنصوص في العناصر
 */
export function cleanElementText(element: HTMLElement): void {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    null,
  );
  
  const textNodes: Text[] = [];
  let node;
  
  while (node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) {
      textNodes.push(node as Text);
    }
  }
  
  textNodes.forEach(textNode => {
    const enhanced = enhanceArabicText(textNode.textContent || '');
    if (enhanced !== textNode.textContent) {
      textNode.textContent = enhanced;
    }
  });
}

/**
 * معالج أحداث لتنظيف النصوص تلقائياً
 */
export function setupAutoTextCleaning(): void {
  // تنظيف النصوص عند تحميل الصفحة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      cleanElementText(document.body);
    });
  } else {
    cleanElementText(document.body);
  }
  
  // مراقبة التغييرات الجديدة
  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          cleanElementText(node as HTMLElement);
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
