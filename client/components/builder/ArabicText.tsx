'use client';

import React from "react";

interface ArabicTextProps {
  text?: string;
  size?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  color?: string;
  alignment?: 'right' | 'center' | 'left' | 'justify';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export const ArabicText: React.FC<ArabicTextProps> = ({
  text = "نص",
  size = "base",
  color = "#6B7280",
  alignment = "right",
  weight = "normal",
}) => {
  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'base':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      case '2xl':
        return 'text-2xl';
      default:
        return 'text-base';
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
      case 'justify':
        return 'text-justify';
      default:
        return 'text-right';
    }
  };

  const getWeightClasses = (weight: string) => {
    switch (weight) {
      case 'normal':
        return 'font-normal';
      case 'medium':
        return 'font-medium';
      case 'semibold':
        return 'font-semibold';
      case 'bold':
        return 'font-bold';
      default:
        return 'font-normal';
    }
  };

  return (
    <p
      className={`${getSizeClasses(size)} ${getAlignmentClasses(alignment)} ${getWeightClasses(weight)} dark:text-gray-300 leading-relaxed`}
      style={{ color }}
      dir="rtl"
    >
      {text}
    </p>
  );
};
