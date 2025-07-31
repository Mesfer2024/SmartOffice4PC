// Layout Components Export
export { default as PageContentWrapper } from "../PageContentWrapper";
export { default as PageLayout, ContentCard, GridLayout } from "../PageLayout";

// Types
export type {
  PageLayoutProps,
  ContentCardProps,
  GridLayoutProps,
} from "../PageLayout";

// Constants for consistent spacing
export const LAYOUT_CONSTANTS = {
  // Sidebar dimensions
  SIDEBAR_WIDTH_EXPANDED: 288, // 72 * 4 = 288px
  SIDEBAR_WIDTH_COLLAPSED: 64, // 16 * 4 = 64px

  // Content spacing
  CONTENT_PADDING_X: 32, // 8 * 4 = 32px
  CONTENT_PADDING_Y: 32, // 8 * 4 = 32px
  CONTENT_SPACING_FROM_SIDEBAR: 40, // 10 * 4 = 40px

  // Responsive breakpoints (matching Tailwind)
  BREAKPOINTS: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },

  // Spacing scale (Tailwind-based)
  SPACING: {
    xs: 4, // 1 * 4
    sm: 8, // 2 * 4
    md: 16, // 4 * 4
    lg: 24, // 6 * 4
    xl: 32, // 8 * 4
    "2xl": 48, // 12 * 4
    "3xl": 64, // 16 * 4
  },
} as const;

// Utility function to get responsive padding
export const getResponsivePadding = (
  device: "mobile" | "tablet" | "desktop" = "desktop",
) => {
  switch (device) {
    case "mobile":
      return LAYOUT_CONSTANTS.SPACING.md; // 16px
    case "tablet":
      return LAYOUT_CONSTANTS.SPACING.lg; // 24px
    default:
      return LAYOUT_CONSTANTS.SPACING.xl; // 32px
  }
};

// Utility function to get sidebar-adjusted content width
export const getContentWidth = (sidebarOpen: boolean, screenWidth: number) => {
  if (screenWidth < LAYOUT_CONSTANTS.BREAKPOINTS.md) {
    return screenWidth; // Full width on mobile
  }

  const sidebarWidth = sidebarOpen
    ? LAYOUT_CONSTANTS.SIDEBAR_WIDTH_EXPANDED
    : LAYOUT_CONSTANTS.SIDEBAR_WIDTH_COLLAPSED;

  return (
    screenWidth - sidebarWidth - LAYOUT_CONSTANTS.CONTENT_SPACING_FROM_SIDEBAR
  );
};
