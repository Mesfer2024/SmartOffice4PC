import * as React from "react";
import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "btn-primary-professional hover:shadow-lg hover:scale-[1.02]",
        secondary: "btn-secondary-professional hover:shadow-sm",
        success: "btn-success-professional hover:shadow-lg hover:scale-[1.02]",
        accent: "btn-accent-professional hover:shadow-lg hover:scale-[1.02]",
        destructive: "bg-danger-600 text-white hover:bg-danger-700 dark:bg-danger-700 dark:hover:bg-danger-800",
        outline: "border border-primary bg-transparent text-text-primary hover:bg-bg-tertiary hover:text-text-primary dark:border-border-primary dark:hover:bg-bg-tertiary",
        ghost: "hover:bg-bg-tertiary hover:text-text-primary dark:hover:bg-bg-tertiary",
        link: "text-primary-600 underline-offset-4 hover:underline dark:text-primary-400",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        default: "h-10 px-4 py-2",
        lg: "h-11 px-8",
        xl: "h-12 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const ProfessionalButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? "span" : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
ProfessionalButton.displayName = "ProfessionalButton";

export { ProfessionalButton, buttonVariants };
