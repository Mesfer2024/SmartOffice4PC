// أدوات دعم اللغة العربية والـ RTL

// تحقق من كون النص عربي
export const isArabicText = (text: string): boolean => {
  const arabicRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  return arabicRegex.test(text);
};

// تحديد اتجاه النص
export const getTextDirection = (text: string): 'rtl' | 'ltr' => {
  return isArabicText(text) ? 'rtl' : 'ltr';
};

// تنسيق الأرقام العربية
export const formatArabicNumbers = (text: string, useHindiDigits: boolean = false): string => {
  if (useHindiDigits) {
    const englishToArabic: { [key: string]: string } = {
      '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
      '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
    };
    return text.replace(/[0-9]/g, (digit) => englishToArabic[digit] || digit);
  } else {
    const arabicToEnglish: { [key: string]: string } = {
      '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
      '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9'
    };
    return text.replace(/[٠-٩]/g, (digit) => arabicToEnglish[digit] || digit);
  }
};

// تحويل التاريخ للتقويم الهجري
export const toHijriDate = (date: Date): string => {
  try {
    const hijriFormatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    return hijriFormatter.format(date);
  } catch (error) {
    const hijriYear = Math.floor(((date.getFullYear() - 622) * 365.25) / 354.37) + 1;
    const months = [
      'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الثانية',
      'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${hijriYear} هـ`;
  }
};

// تنسيق العملة السعودية
export const formatSaudiCurrency = (amount: number): string => {
  const formatter = new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    minimumFractionDigits: 2
  });
  return formatter.format(amount);
};

// تنسيق الأرقام بالفواصل العربية
export const formatArabicNumber = (number: number): string => {
  return new Intl.NumberFormat('ar-SA').format(number);
};

// معالجة النصوص العربية المختلطة
export const processArabicText = (text: string): string => {
  const withoutDiacritics = text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
  const cleanSpaces = withoutDiacritics.replace(/\s+/g, ' ').trim();
  const fixedPunctuation = cleanSpaces
    .replace(/،\s*/g, '، ')
    .replace(/؛\s*/g, '؛ ')
    .replace(/:\s*/g, ': ')
    .replace(/\?\s*/g, '؟ ');
  
  return fixedPunctuation;
};

// فحص صحة البريد الإلكتروني مع الدومينات العربية
export const validateArabicEmail = (email: string): boolean => {
  const arabicEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return arabicEmailRegex.test(email);
};

// تحويل النص إلى رابط آمن (slug)
export const createArabicSlug = (text: string): string => {
  return text
    .trim()
    .toLowerCase()
    .replace(/[\u0600-\u06FF\u0750-\u077F]/g, (char) => {
      const arabicToLatin: { [key: string]: string } = {
        'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j',
        'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r',
        'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd',
        'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'gh', 'ف': 'f',
        'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n',
        'ه': 'h', 'و': 'w', 'ي': 'y', 'ة': 'h', 'ى': 'a'
      };
      return arabicToLatin[char] || char;
    })
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

// إعدادات خطوط اللغة العربية
export const arabicFontSettings = {
  primary: "'Tajawal', 'Segoe UI Arabic', 'Tahoma', sans-serif",
  secondary: "'Amiri', 'Times New Roman', serif",
  code: "'Courier New', 'Monaco', monospace",
  
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    heavy: 800
  }
};

// Hook لإدارة الاتجاه
export const useRTL = () => {
  const setRTL = (isRTL: boolean) => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = isRTL ? 'ar' : 'en';
  };

  const toggleRTL = () => {
    const currentDir = document.documentElement.dir;
    setRTL(currentDir !== 'rtl');
  };

  const isRTL = () => document.documentElement.dir === 'rtl';

  return { setRTL, toggleRTL, isRTL: isRTL() };
};

// مساعد لتحويل CSS للـ RTL
export const rtlCSS = {
  mirror: (property: string, value: string): { [key: string]: string } => {
    const rtlProperties: { [key: string]: string } = {
      'margin-left': 'margin-right',
      'margin-right': 'margin-left',
      'padding-left': 'padding-right',
      'padding-right': 'padding-left',
      'border-left': 'border-right',
      'border-right': 'border-left',
      'left': 'right',
      'right': 'left',
      'text-align': value === 'left' ? 'right' : value === 'right' ? 'left' : value,
    };

    return {
      [rtlProperties[property] || property]: value
    };
  },

  createRule: (selector: string, styles: { [key: string]: string }) => {
    const rtlStyles = Object.entries(styles).map(([prop, value]) => {
      const mirrored = rtlCSS.mirror(prop, value);
      return `${Object.keys(mirrored)[0]}: ${Object.values(mirrored)[0]};`;
    }).join(' ');

    return `[dir="rtl"] ${selector} { ${rtlStyles} }`;
  }
};

// إعدادات التوطين
export const localizationConfig = {
  ar: {
    direction: 'rtl' as const,
    locale: 'ar-SA',
    calendar: 'islamic',
    currency: 'SAR',
    numberSystem: 'arab',
    timeZone: 'Asia/Riyadh'
  },
  en: {
    direction: 'ltr' as const,
    locale: 'en-US',
    calendar: 'gregory',
    currency: 'USD',
    numberSystem: 'latn',
    timeZone: 'UTC'
  }
};

// مساعد لتحويل الكيبورد العربي
export const arabicKeyboard = {
  convertToArabic: (text: string): string => {
    const keyMap: { [key: string]: string } = {
      'q': 'ض', 'w': 'ص', 'e': 'ث', 'r': 'ق', 't': 'ف',
      'y': 'غ', 'u': 'ع', 'i': 'ه', 'o': 'خ', 'p': 'ح',
      'a': 'ش', 's': 'س', 'd': 'ي', 'f': 'ب', 'g': 'ل',
      'h': 'ا', 'j': 'ت', 'k': 'ن', 'l': 'م', ';': 'ك',
      'z': 'ئ', 'x': 'ء', 'c': 'ؤ', 'v': 'ر', 'b': 'لا',
      'n': 'ى', 'm': 'ة', ',': 'و', '.': 'ز', '/': 'ظ'
    };
    
    return text.split('').map(char => keyMap[char.toLowerCase()] || char).join('');
  },

  detectMistype: (text: string): boolean => {
    const englishChars = text.match(/[a-zA-Z]/g);
    const arabicWords = ['hgf', 'hgn', 'hgl', 'hge'];
    
    if (englishChars && englishChars.length > text.length * 0.7) {
      return arabicWords.some(word => text.includes(word));
    }
    
    return false;
  }
};

// مساعد لتحسين إدخال النصوص العربية
export const enhanceArabicInput = (inputElement: HTMLInputElement | HTMLTextAreaElement) => {
  inputElement.style.imeMode = 'active';
  inputElement.lang = 'ar';
  inputElement.dir = 'rtl';
  
  inputElement.addEventListener('input', (e) => {
    const target = e.target as HTMLInputElement;
    const value = target.value;
    
    if (arabicKeyboard.detectMistype(value)) {
      const arabicText = arabicKeyboard.convertToArabic(value);
      console.log('اقتراح تصحيح:', arabicText);
    }
  });
};

// دوال مساعدة للتصدير الافتراضي
export const ArabicUtils = {
  isArabicText,
  getTextDirection,
  formatArabicNumbers,
  toHijriDate,
  formatSaudiCurrency,
  formatArabicNumber,
  processArabicText,
  validateArabicEmail,
  createArabicSlug,
  arabicFontSettings,
  useRTL,
  rtlCSS,
  localizationConfig,
  arabicKeyboard,
  enhanceArabicInput
};

export default ArabicUtils;
