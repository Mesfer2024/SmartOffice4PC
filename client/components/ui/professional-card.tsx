import * as React from "react";
import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";

const cardVariants = cva(
  "card-professional theme-transition",
  {
    variants: {
      variant: {
        default: "hover:shadow-professional-md",
        elevated: "card-professional-elevated",
        outlined: "border-2 border-border-secondary",
        filled: "bg-bg-tertiary",
        glass: "glass-effect",
      },
      size: {
        sm: "p-3",
        default: "p-4",
        lg: "p-6",
        xl: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const cardHeaderVariants = cva(
  "flex flex-col space-y-1.5 pb-4",
  {
    variants: {
      variant: {
        default: "",
        centered: "text-center",
        spaceBetween: "flex-row items-center justify-between space-y-0",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const cardTitleVariants = cva(
  "text-lg font-semibold leading-none tracking-tight text-text-primary",
  {
    variants: {
      size: {
        sm: "text-base",
        default: "text-lg",
        lg: "text-xl",
        xl: "text-2xl",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const cardDescriptionVariants = cva(
  "text-sm text-text-tertiary",
  {
    variants: {
      variant: {
        default: "",
        muted: "text-text-muted",
        secondary: "text-text-secondary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderVariants> {}

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof cardTitleVariants> {}

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof cardDescriptionVariants> {}

const ProfessionalCard = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, size, className }))}
      {...props}
    />
  )
);
ProfessionalCard.displayName = "ProfessionalCard";

const ProfessionalCardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardHeaderVariants({ variant, className }))}
      {...props}
    />
  )
);
ProfessionalCardHeader.displayName = "ProfessionalCardHeader";

const ProfessionalCardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, size, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(cardTitleVariants({ size, className }))}
      {...props}
    />
  )
);
ProfessionalCardTitle.displayName = "ProfessionalCardTitle";

const ProfessionalCardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, variant, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(cardDescriptionVariants({ variant, className }))}
      {...props}
    />
  )
);
ProfessionalCardDescription.displayName = "ProfessionalCardDescription";

const ProfessionalCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("pt-0", className)} {...props} />
  )
);
ProfessionalCardContent.displayName = "ProfessionalCardContent";

const ProfessionalCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center pt-4", className)}
      {...props}
    />
  )
);
ProfessionalCardFooter.displayName = "ProfessionalCardFooter";

export {
  ProfessionalCard,
  ProfessionalCardHeader,
  ProfessionalCardFooter,
  ProfessionalCardTitle,
  ProfessionalCardDescription,
  ProfessionalCardContent,
};
