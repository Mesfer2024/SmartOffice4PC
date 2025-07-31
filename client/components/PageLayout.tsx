import React from "react";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
  contentType?: "default" | "dense" | "minimal" | "wide";
  className?: string;
  noPadding?: boolean;
}

/**
 * مكون تخطيط محسن للصفحات الفردية
 * يدعم العناوين والإجراءات ومختلف أنواع المحتوى
 */
export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title,
  subtitle,
  headerActions,
  contentType = "default",
  className = "",
  noPadding = false,
}) => {
  const getContentTypeClasses = () => {
    switch (contentType) {
      case "dense":
        return "dense-content";
      case "minimal":
        return "minimal-content";
      case "wide":
        return "max-w-full";
      default:
        return "";
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Page Header */}
      {(title || subtitle || headerActions) && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="space-y-2">
            {title && (
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
          {headerActions && (
            <div className="flex flex-wrap items-center gap-3">
              {headerActions}
            </div>
          )}
        </div>
      )}

      {/* Page Content */}
      <div
        className={`
          ${getContentTypeClasses()}
          ${noPadding ? "" : "space-y-6"}
          transition-all
          duration-300
          ease-in-out
        `}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * مكون بطاقة للمحتوى مع مسافات موحدة
 */
interface ContentCardProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
  noPadding?: boolean;
  spacing?: "tight" | "normal" | "loose";
}

export const ContentCard: React.FC<ContentCardProps> = ({
  children,
  title,
  description,
  className = "",
  noPadding = false,
  spacing = "normal",
}) => {
  const getSpacingClasses = () => {
    switch (spacing) {
      case "tight":
        return noPadding ? "" : "p-4";
      case "loose":
        return noPadding ? "" : "p-8";
      default:
        return noPadding ? "" : "p-6";
    }
  };

  return (
    <div
      className={`
        bg-white 
        dark:bg-gray-800 
        rounded-xl 
        shadow-sm 
        border 
        border-gray-200 
        dark:border-gray-700 
        transition-all 
        duration-300 
        hover:shadow-md
        ${getSpacingClasses()}
        ${className}
      `}
    >
      {(title || description) && (
        <div className={`${noPadding ? "mb-0" : "mb-6"} space-y-2`}>
          {title && (
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-gray-600 dark:text-gray-300">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

/**
 * مكون شبكة responsive للبطاقات
 */
interface GridLayoutProps {
  children: React.ReactNode;
  cols?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const GridLayout: React.FC<GridLayoutProps> = ({
  children,
  cols = { sm: 1, md: 2, lg: 3, xl: 4 },
  gap = "md",
  className = "",
}) => {
  const getGridClasses = () => {
    const colClasses = [
      `grid-cols-${cols.sm || 1}`,
      cols.md && `sm:grid-cols-${cols.md}`,
      cols.lg && `md:grid-cols-${cols.lg}`,
      cols.xl && `lg:grid-cols-${cols.xl}`,
    ]
      .filter(Boolean)
      .join(" ");

    const gapClasses = {
      sm: "gap-4",
      md: "gap-6",
      lg: "gap-8",
      xl: "gap-10",
    };

    return `grid ${colClasses} ${gapClasses[gap]}`;
  };

  return <div className={`${getGridClasses()} ${className}`}>{children}</div>;
};

export default PageLayout;
