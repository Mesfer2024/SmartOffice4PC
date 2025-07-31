import React from "react";

interface PageContentWrapperProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full" | "none";
}

/**
 * مكون wrapper موحد لجميع صفحات النظام
 * يضمن تطبيق المسافات الموحدة والتخطيط المتسق
 */
export const PageContentWrapper: React.FC<PageContentWrapperProps> = ({
  children,
  className = "",
  noPadding = false,
  maxWidth = "none",
}) => {
  const maxWidthClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    full: "max-w-full",
    none: "",
  };

  const paddingClasses = noPadding ? "" : "p-6 sm:p-8 lg:p-10";

  return (
    <div
      className={`
        ${maxWidthClasses[maxWidth]} 
        ${paddingClasses}
        ${className}
        mx-auto
        w-full
        min-h-[calc(100vh-200px)]
        transition-all
        duration-300
        ease-in-out
      `}
      dir="rtl"
    >
      {children}
    </div>
  );
};

export default PageContentWrapper;
