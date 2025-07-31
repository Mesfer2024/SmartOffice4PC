/**
 * إعدادات التخطيط والمسافات الموحدة
 * Layout and Spacing Configuration
 */

export const LAYOUT_CONFIG = {
  // أبعاد الشريط الجانبي
  sidebar: {
    widthExpanded: 288, // 72 * 4px (w-72 في Tailwind)
    widthCollapsed: 64, // 16 * 4px (w-16 في Tailwind)
    animationDuration: 300, // milliseconds
  },

  // مسافات المحتوى الرئيسي
  content: {
    // المسافة من الشريط الجانبي
    spacingFromSidebar: {
      expanded: 40, // 10 * 4px
      collapsed: 24, // 6 * 4px
    },
    // المسافات الداخلية
    padding: {
      mobile: 16, // 4 * 4px
      tablet: 24, // 6 * 4px
      desktop: 32, // 8 * 4px
      large: 40, // 10 * 4px
    },
    // أقصى عرض للمحتوى
    maxWidth: {
      default: "none",
      minimal: "1200px",
      standard: "1400px",
      wide: "1600px",
    },
  },

  // نقاط التوقف للشاشات (متوافقة مع Tailwind)
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },

  // مقاييس المسافات (متوافقة مع Tailwind spacing scale)
  spacing: {
    xs: 4, // 1 * 4px
    sm: 8, // 2 * 4px
    md: 16, // 4 * 4px
    lg: 24, // 6 * 4px
    xl: 32, // 8 * 4px
    "2xl": 48, // 12 * 4px
    "3xl": 64, // 16 * 4px
    "4xl": 80, // 20 * 4px
    "5xl": 96, // 24 * 4px
  },

  // إعدادات الرسوم المتحركة
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
    ease: "cubic-bezier(0.4, 0, 0.2, 1)",
  },

  // مقاييس الظلال
  shadows: {
    sidebar: "2px 0 8px rgba(0, 0, 0, 0.1)",
    card: "0 1px 3px rgba(0, 0, 0, 0.1)",
    cardHover: "0 4px 12px rgba(0, 0, 0, 0.15)",
    modal: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  },

  // مقاييس الحدود
  borders: {
    radius: {
      sm: "6px",
      md: "8px",
      lg: "12px",
      xl: "16px",
      "2xl": "20px",
    },
    width: {
      thin: "1px",
      normal: "2px",
      thick: "4px",
    },
  },
} as const;

/**
 * دالة للحصول على المسافة المتجاوبة حسب حجم الشاشة
 */
export function getResponsiveSpacing(
  device: "mobile" | "tablet" | "desktop" | "large" = "desktop",
): number {
  return LAYOUT_CONFIG.content.padding[device];
}

/**
 * دالة للحصول على عرض المحتوى مع مراعاة الشريط الجانبي
 */
export function getContentWidth(
  sidebarOpen: boolean,
  screenWidth: number,
): number {
  // على الشاشات الصغيرة، استخدم العرض الكامل
  if (screenWidth < LAYOUT_CONFIG.breakpoints.md) {
    return screenWidth;
  }

  const sidebarWidth = sidebarOpen
    ? LAYOUT_CONFIG.sidebar.widthExpanded
    : LAYOUT_CONFIG.sidebar.widthCollapsed;

  const spacingFromSidebar = sidebarOpen
    ? LAYOUT_CONFIG.content.spacingFromSidebar.expanded
    : LAYOUT_CONFIG.content.spacingFromSidebar.collapsed;

  return screenWidth - sidebarWidth - spacingFromSidebar;
}

/**
 * دالة للحصول على فئات CSS للمسافات
 */
export function getSpacingClasses(
  sidebarOpen: boolean,
  device: "mobile" | "tablet" | "desktop" = "desktop",
): {
  container: string;
  content: string;
  sidebar: string;
} {
  const basePadding = getResponsiveSpacing(device);
  const spacingFromSidebar = sidebarOpen
    ? LAYOUT_CONFIG.content.spacingFromSidebar.expanded
    : LAYOUT_CONFIG.content.spacingFromSidebar.collapsed;

  return {
    container: `main-content-container ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`,
    content: `page-content-wrapper p-${basePadding / 4}`, // تحويل px إلى Tailwind units
    sidebar: `main-sidebar ${!sidebarOpen ? "collapsed" : ""}`,
  };
}

/**
 * دالة للحصول على متغيرات CSS للمسافات
 */
export function getCSSVariables(): Record<string, string> {
  return {
    "--sidebar-width-expanded": `${LAYOUT_CONFIG.sidebar.widthExpanded}px`,
    "--sidebar-width-collapsed": `${LAYOUT_CONFIG.sidebar.widthCollapsed}px`,
    "--content-padding-mobile": `${LAYOUT_CONFIG.content.padding.mobile}px`,
    "--content-padding-tablet": `${LAYOUT_CONFIG.content.padding.tablet}px`,
    "--content-padding-desktop": `${LAYOUT_CONFIG.content.padding.desktop}px`,
    "--content-spacing-from-sidebar-expanded": `${LAYOUT_CONFIG.content.spacingFromSidebar.expanded}px`,
    "--content-spacing-from-sidebar-collapsed": `${LAYOUT_CONFIG.content.spacingFromSidebar.collapsed}px`,
    "--animation-duration": `${LAYOUT_CONFIG.animation.normal}ms`,
    "--animation-ease": LAYOUT_CONFIG.animation.ease,
  };
}

/**
 * دالة مساعدة لتحديد نوع الجهاز بناءً على عرض الشاشة
 */
export function getDeviceType(
  screenWidth: number,
): "mobile" | "tablet" | "desktop" | "large" {
  if (screenWidth < LAYOUT_CONFIG.breakpoints.md) return "mobile";
  if (screenWidth < LAYOUT_CONFIG.breakpoints.lg) return "tablet";
  if (screenWidth < LAYOUT_CONFIG.breakpoints["2xl"]) return "desktop";
  return "large";
}

export default LAYOUT_CONFIG;
