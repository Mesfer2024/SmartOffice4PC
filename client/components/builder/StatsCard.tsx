'use client';

import React from "react";
import { 
  TrendingUp, TrendingDown, CheckCircle, Clock, Target, Calendar,
  BarChart3, Users, Activity, Zap, FileText, Settings
} from "lucide-react";

interface StatsCardProps {
  title?: string;
  value?: string;
  change?: string;
  icon?: string;
  color?: string;
  trend?: 'up' | 'down' | 'neutral';
}

// Map icon names to components
const iconMap: { [key: string]: any } = {
  TrendingUp,
  TrendingDown,
  CheckCircle,
  Clock,
  Target,
  Calendar,
  BarChart3,
  Users,
  Activity,
  Zap,
  FileText,
  Settings,
};

export const StatsCard: React.FC<StatsCardProps> = ({
  title = "إحصائية",
  value = "0",
  change = "+0%",
  icon = "TrendingUp",
  color = "#3B82F6",
  trend = "up",
}) => {
  const IconComponent = iconMap[icon] || TrendingUp;

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      case 'neutral':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3" />;
      case 'down':
        return <TrendingDown className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getBackgroundColor = (color: string) => {
    // Convert hex color to RGB and create a light background
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, 0.1)`;
  };

  const getBorderColor = (color: string) => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, 0.2)`;
  };

  return (
    <div className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-200 group">
      {/* Background Gradient */}
      <div 
        className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-200"
        style={{ 
          background: `linear-gradient(135deg, ${color}, transparent)`,
          transform: 'translate(25%, -25%)'
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between space-y-0 pb-3">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 tracking-wide">
          {title}
        </h3>
        <div 
          className="h-10 w-10 rounded-lg flex items-center justify-center"
          style={{ 
            backgroundColor: getBackgroundColor(color),
            border: `1px solid ${getBorderColor(color)}`
          }}
        >
          <IconComponent 
            className="h-5 w-5" 
            style={{ color: color }}
          />
        </div>
      </div>

      {/* Value */}
      <div className="space-y-2">
        <div className="text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </div>
        
        {/* Change Indicator */}
        {change && (
          <div className={`flex items-center space-x-1 space-x-reverse rtl:space-x-reverse text-sm ${getTrendColor(trend)}`}>
            {getTrendIcon(trend)}
            <span className="font-medium">{change}</span>
            <span className="text-gray-500 dark:text-gray-400 text-xs">
              من الشهر الماضي
            </span>
          </div>
        )}
      </div>

      {/* Bottom Accent Line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ 
          background: `linear-gradient(90deg, ${color}, transparent)`
        }}
      />
    </div>
  );
};
