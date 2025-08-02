/**
 * إصلاح فوري لمشاكل الترميز في الوقت الفعلي
 * Instant encoding fix in real-time
 */

// خريطة الإصلاحات السريعة
const QUICK_FIXES = new Map([
  ['���', ''],
  ['â€œ', '"'],
  ['â€', '"'],
  ['â€™', "'"],
  ['â€"', '–'],
  ['â€"', '—'],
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
]);

/**
 * إصلاح النص
 */
export function fixText(text: string): string {
  if (!text || typeof text !== 'string') return text;
  
  let fixed = text;
  
  // تطبيق الإصلاحات السريعة
  for (const [broken, correct] of QUICK_FIXES.entries()) {
    if (fixed.includes(broken)) {
      fixed = fixed.replace(new RegExp(broken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), correct);
    }
  }
  
  // إزالة الأحرف غير المرئية
  fixed = fixed.replace(/[\u200B-\u200F\u202A-\u202E]/g, '');
  
  return fixed.trim();
}

/**
 * إصلاح عنصر DOM
 */
export function fixElement(element: Element): void {
  // إصلاح النصوص
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    null
  );
  
  const textNodes: Text[] = [];
  let node;
  
  while (node = walker.nextNode()) {
    textNodes.push(node as Text);
  }
  
  textNodes.forEach(textNode => {
    const original = textNode.textContent || '';
    const fixed = fixText(original);
    if (fixed !== original) {
      textNode.textContent = fixed;
    }
  });
  
  // إضافة فئات الخط العربي
  if (element instanceof HTMLElement) {
    const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(element.textContent || '');
    if (hasArabic) {
      element.classList.add('arabic-text');
      element.dir = 'rtl';
    }
  }
}

/**
 * إصلاح الصفحة بالكامل
 */
export function fixPage(): void {
  try {
    // إصلاح body
    fixElement(document.body);
    
    // تطبيق النظام العربي
    document.body.classList.add('arabic-text', 'theme-transition');
    
    console.log('✅ تم إصلاح الترميز في الصفحة');
  } catch (error) {
    console.error('❌ خطأ في إصلاح الترميز:', error);
  }
}

/**
 * مراقبة التغييرات الجديدة
 */
export function startMonitoring(): void {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          fixElement(node as Element);
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
  
  console.log('🔍 تم تفعيل مراقبة الترميز التلقائية');
}

/**
 * بدء النظام التلقائي
 */
export function initializeInstantFix(): void {
  // إصلاح فوري
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      fixPage();
      startMonitoring();
    });
  } else {
    fixPage();
    startMonitoring();
  }
  
  // إصلاح دوري كل 5 ثوان
  setInterval(() => {
    fixPage();
  }, 5000);
}

// تشغيل تلقائي
if (typeof window !== 'undefined') {
  initializeInstantFix();
}
