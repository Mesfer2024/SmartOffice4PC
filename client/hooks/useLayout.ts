import { useState, useEffect } from "react";
import { LAYOUT_CONSTANTS } from "../components/layout";

interface LayoutState {
  sidebarOpen: boolean;
  screenWidth: number;
  screenHeight: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  contentWidth: number;
  sidebarWidth: number;
  theme: "light" | "dark" | "day" | "night" | "blue";
}

interface UseLayoutReturn extends LayoutState {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: LayoutState["theme"]) => void;
  getResponsivePadding: () => number;
  getContentSpacing: () => {
    paddingX: number;
    paddingY: number;
    spacingFromSidebar: number;
  };
}

/**
 * Hook مخصص لإدارة حالة التخ��يط والمسافات
 */
export const useLayout = (): UseLayoutReturn => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );
  const [screenHeight, setScreenHeight] = useState(
    typeof window !== "undefined" ? window.innerHeight : 768,
  );
  const [theme, setTheme] = useState<LayoutState["theme"]>("light");

  // Update screen dimensions on resize
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
      setScreenHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-collapse sidebar on mobile
  useEffect(() => {
    if (screenWidth < LAYOUT_CONSTANTS.BREAKPOINTS.md) {
      setSidebarOpen(false);
    }
  }, [screenWidth]);

  // Derived values
  const isMobile = screenWidth < LAYOUT_CONSTANTS.BREAKPOINTS.md;
  const isTablet =
    screenWidth >= LAYOUT_CONSTANTS.BREAKPOINTS.md &&
    screenWidth < LAYOUT_CONSTANTS.BREAKPOINTS.lg;
  const isDesktop = screenWidth >= LAYOUT_CONSTANTS.BREAKPOINTS.lg;

  const sidebarWidth = sidebarOpen
    ? LAYOUT_CONSTANTS.SIDEBAR_WIDTH_EXPANDED
    : LAYOUT_CONSTANTS.SIDEBAR_WIDTH_COLLAPSED;

  const contentWidth = isMobile
    ? screenWidth
    : screenWidth -
      sidebarWidth -
      LAYOUT_CONSTANTS.CONTENT_SPACING_FROM_SIDEBAR;

  // Helper functions
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const getResponsivePadding = () => {
    if (isMobile) return LAYOUT_CONSTANTS.SPACING.md; // 16px
    if (isTablet) return LAYOUT_CONSTANTS.SPACING.lg; // 24px
    return LAYOUT_CONSTANTS.SPACING.xl; // 32px
  };

  const getContentSpacing = () => {
    const basePadding = getResponsivePadding();
    const spacingFromSidebar = sidebarOpen
      ? LAYOUT_CONSTANTS.CONTENT_SPACING_FROM_SIDEBAR
      : LAYOUT_CONSTANTS.CONTENT_SPACING_FROM_SIDEBAR / 2;

    return {
      paddingX: basePadding,
      paddingY: basePadding,
      spacingFromSidebar: isMobile ? 0 : spacingFromSidebar,
    };
  };

  return {
    // State
    sidebarOpen,
    screenWidth,
    screenHeight,
    isMobile,
    isTablet,
    isDesktop,
    contentWidth,
    sidebarWidth,
    theme,

    // Actions
    toggleSidebar,
    setSidebarOpen,
    setTheme,

    // Helpers
    getResponsivePadding,
    getContentSpacing,
  };
};

/**
 * Hook لاستخدام context التخطيط (يمكن تطويره لاحقاً)
 */
export const useLayoutContext = () => {
  // يمكن ربطه بـ Context API لاحقاً للمشاركة بين المكونات
  return useLayout();
};

export default useLayout;
