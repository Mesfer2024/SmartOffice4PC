import React from 'react';
import { cn } from '@/lib/utils';
import { VariantProps, cva } from 'class-variance-authority';

/**
 * مكون الطباعة الموحد للمكتب الذكي
 * Unified Typography Component for Smart Office
 * 
 * يوفر نصوص متناسقة مع دعم كامل للعربية وإصلاح مشاكل الترميز
 */

// أنماط النصوص الموحدة
const typographyVariants = cva(
  "font-arabic text-arabic transition-all duration-200",
  {
    variants: {
      variant: {
        h1: "heading-1 text-4xl font-bold leading-tight tracking-tight text-text-primary",
        h2: "heading-2 text-3xl font-semibold leading-tight tracking-tight text-text-primary", 
        h3: "heading-3 text-2xl font-semibold leading-snug text-text-primary",
        h4: "heading-4 text-xl font-medium leading-snug text-text-primary",
        h5: "heading-5 text-lg font-medium leading-normal text-text-secondary",
        h6: "heading-6 text-base font-medium leading-normal text-text-secondary uppercase tracking-wide",
        body: "text-body text-base font-normal leading-relaxed text-text-primary",
        large: "text-large text-lg font-normal leading-relaxed text-text-primary",
        small: "text-small text-sm font-normal leading-normal text-text-tertiary",
        caption: "text-caption text-xs font-normal leading-normal text-text-muted uppercase tracking-wide",
        mono: "text-mono text-sm font-normal leading-snug font-mono",
      },
      align: {
        right: "text-right",
        left: "text-left", 
        center: "text-center",
        justify: "text-justify",
        auto: "text-start",
      },
      weight: {
        thin: "font-thin",
        light: "font-light",
        normal: "font-normal",
        medium: "font-medium", 
        semibold: "font-semibold",
        bold: "font-bold",
        extrabold: "font-extrabold",
      },
    },
    defaultVariants: {
      variant: "body",
      align: "auto",
      weight: "normal",
    },
  }
);

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: keyof JSX.IntrinsicElements;
  children: React.ReactNode;
}

const UnifiedTypography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant, align, weight, as, children, ...props }, ref) => {
    // تحديد العنصر بناءً على النوع أو الخاصية 'as'
    const Component = as || getElementFromVariant(variant || 'body');
    
    // تنظيف النص من مشاكل الترميز الشائعة
    const cleanedChildren = cleanArabicText(children);
    
    return (
      <Component
        className={cn(typographyVariants({ variant, align, weight }), className)}
        ref={ref}
        dir="auto"
        {...props}
      >
        {cleanedChildren}
      </Component>
    );
  }
);

UnifiedTypography.displayName = "UnifiedTypography";

// مكونات مخصصة للعناوين
export const Heading1 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h1" as="h1" {...props} />
);

export const Heading2 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h2" as="h2" {...props} />
);

export const Heading3 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h3" as="h3" {...props} />
);

export const Heading4 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h4" as="h4" {...props} />
);

export const Heading5 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h5" as="h5" {...props} />
);

export const Heading6 = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="h6" as="h6" {...props} />
);

// مكونات مخصصة للنصوص
export const BodyText = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="body" as="p" {...props} />
);

export const LargeText = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="large" as="p" {...props} />
);

export const SmallText = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="small" as="span" {...props} />
);

export const CaptionText = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="caption" as="span" {...props} />
);

export const MonoText = (props: Omit<TypographyProps, 'variant'>) => (
  <UnifiedTypography variant="mono" as="code" {...props} />
);

// وظائف مساعدة
function getElementFromVariant(variant: string): keyof JSX.IntrinsicElements {
  const elementMap: Record<string, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2', 
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    body: 'p',
    large: 'p',
    small: 'span',
    caption: 'span',
    mono: 'code',
  };
  
  return elementMap[variant] || 'span';
}

function cleanArabicText(children: React.ReactNode): React.ReactNode {
  if (typeof children === 'string') {
    // إزالة رموز الترميز المعطوبة الشائعة
    let cleanText = children
      .replace(/[���]+/g, '') // إزالة الرموز الغريبة
      .replace(/â€[œ""]/g, '"') // إصلاح علامات الاقتباس
      .replace(/â€[™']/g, "'") // إصلاح الفواصل العليا
      .replace(/â€[–—]/g, '–') // إصلاح الشرطات
      .replace(/[\uFFFD\uFEFF]/g, '') // إزالة أحرف الاستبدال و BOM
      .replace(/[\u200B-\u200F\u202A-\u202E]/g, ''); // إزالة الرموز غير المرئية
    
    // تطبيع الهمزات العربية
    cleanText = cleanText
      .replace(/[أإآ]/g, 'ا')
      .replace(/[ؤ]/g, 'و') 
      .replace(/[ئ]/g, 'ي')
      .replace(/[ى]/g, 'ي');
    
    return cleanText;
  }
  
  return children;
}

// هوك للتحكم في اتجاه النص تلقائياً
export function useTextDirection(text: string): 'rtl' | 'ltr' | 'auto' {
  // تحديد إذا كان النص يحتوي على أحرف عربية
  const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(text);
  const hasLatin = /[a-zA-Z]/.test(text);
  
  if (hasArabic && !hasLatin) return 'rtl';
  if (hasLatin && !hasArabic) return 'ltr';
  return 'auto';
}

// مكون تخطيط النص المختلط
export const MixedTextLayout: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <div 
      className={cn("mixed-content", className)}
      dir="auto"
    >
      {children}
    </div>
  );
};

export { UnifiedTypography, typographyVariants };
