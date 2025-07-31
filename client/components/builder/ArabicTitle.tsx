'use client';

import React from "react";

interface ArabicTitleProps {
  text?: string;
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  color?: string;
  alignment?: 'right' | 'center' | 'left';
  gradient?: boolean;
}

export const ArabicTitle: React.FC<ArabicTitleProps> = ({
  text = "عنوان",
  level = "h2",
  color = "#1F2937",
  alignment = "right",
  gradient = false,
}) => {
  const getSizeClasses = (level: string) => {
    switch (level) {
      case 'h1':
        return 'text-5xl md:text-6xl font-bold';
      case 'h2':
        return 'text-3xl md:text-4xl font-bold';
      case 'h3':
        return 'text-2xl md:text-3xl font-bold';
      case 'h4':
        return 'text-xl md:text-2xl font-semibold';
      case 'h5':
        return 'text-lg md:text-xl font-semibold';
      case 'h6':
        return 'text-base md:text-lg font-medium';
      default:
        return 'text-2xl md:text-3xl font-bold';
    }
  };

  const getAlignmentClasses = (alignment: string) => {
    switch (alignment) {
      case 'right':
        return 'text-right';
      case 'center':
        return 'text-center';
      case 'left':
        return 'text-left';
      default:
        return 'text-right';
    }
  };

  const getColorStyles = () => {
    if (gradient) {
      return {
        background: `linear-gradient(135deg, ${color}, #6366F1)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      };
    }
    return { color };
  };

  const Component = level as keyof JSX.IntrinsicElements;

  return (
    <div className={`mb-6 ${getAlignmentClasses(alignment)}`}>
      <Component
        className={`${getSizeClasses(level)} ${getAlignmentClasses(alignment)} dark:text-white leading-tight tracking-wide`}
        style={getColorStyles()}
        dir="rtl"
      >
        {text}
      </Component>
      
      {/* Decorative underline for larger headings */}
      {(level === 'h1' || level === 'h2') && (
        <div className={`mt-4 ${alignment === 'center' ? 'mx-auto' : alignment === 'left' ? 'ml-0' : 'mr-0'}`}>
          <div 
            className="h-1 w-20 rounded-full"
            style={{ 
              background: gradient 
                ? `linear-gradient(90deg, ${color}, #6366F1)` 
                : color 
            }}
          />
        </div>
      )}
    </div>
  );
};
