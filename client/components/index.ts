/**
 * تصدير شامل لجميع مكونات النظام
 * Comprehensive export for all system components
 */

// Layout Components
export { default as MainLayout } from "./MainLayout";
export { default as PageContentWrapper } from "./PageContentWrapper";
export { default as PageLayout, ContentCard, GridLayout } from "./PageLayout";

// Layout Utilities
export { default as useLayout } from "../hooks/useLayout";
export {
  LAYOUT_CONFIG,
  getResponsiveSpacing,
  getContentWidth,
  getSpacingClasses,
  getCSSVariables,
  getDeviceType,
} from "../config/layout.config";

// Re-export from layout folder
export * from "./layout";

// Types
export type {
  PageLayoutProps,
  ContentCardProps,
  GridLayoutProps,
} from "./PageLayout";

// Feature Components
export { FloatingFavoriteButton } from "./FloatingFavoriteButton";
export { InlineFavoriteButton } from "./InlineFavoriteButton";

// UI Components (if needed for convenience)
export { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
export { Button } from "./ui/button";
export { Badge } from "./ui/badge";
export { Input } from "./ui/input";

/**
 * مثال على كيفية الاستخدام:
 *
 * ```tsx
 * import {
 *   PageLayout,
 *   ContentCard,
 *   GridLayout,
 *   useLayout,
 *   LAYOUT_CONFIG
 * } from "@/components";
 *
 * export default function MyPage() {
 *   const { sidebarOpen, isMobile } = useLayout();
 *
 *   return (
 *     <PageLayout
 *       title="عنوان الصفحة"
 *       contentType="wide"
 *     >
 *       <GridLayout cols={{ sm: 1, md: 2, lg: 3 }}>
 *         <ContentCard title="البطاقة الأولى">
 *           المحتوى هنا
 *         </ContentCard>
 *       </GridLayout>
 *     </PageLayout>
 *   );
 * }
 * ```
 */
