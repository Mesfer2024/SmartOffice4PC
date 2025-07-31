'use client';

import React from "react";
import { 
  Brain, Languages, FileText, Image, Mic, MessageSquare, Search, 
  BarChart3, Users, Shield, TrendingUp, CheckCircle, Clock, Target
} from "lucide-react";

interface ServiceCardProps {
  title?: string;
  description?: string;
  icon?: string;
  color?: string;
  gradient?: string;
  usage?: number;
  requests?: string;
  status?: 'نشط' | 'غير نشط' | 'تجريبي' | 'صيانة';
  href?: string;
}

// Map icon names to components
const iconMap: { [key: string]: any } = {
  Brain,
  Languages,
  FileText,
  Image,
  Mic,
  MessageSquare,
  Search,
  BarChart3,
  Users,
  Shield,
  TrendingUp,
  CheckCircle,
  Clock,
  Target,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title = "خدمة ذكية",
  description = "وصف الخدمة",
  icon = "Brain",
  color = "#3B82F6",
  gradient = "from-blue-500 to-cyan-500",
  usage = 0,
  requests = "0",
  status = "نشط",
  href = "#",
}) => {
  const IconComponent = iconMap[icon] || Brain;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'نشط':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'غير نشط':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'تجريبي':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'صيانة':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUsageColor = (usage: number) => {
    if (usage >= 80) return 'text-green-600';
    if (usage >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <a href={href} className="block">
      <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 cursor-pointer group bg-white dark:bg-gray-800 hover:scale-[1.02]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-left">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
              معدل الاستخدام
            </div>
            <div className={`text-2xl font-bold ${getUsageColor(usage)}`}>
              {usage}%
            </div>
          </div>
          
          <div className="text-center flex-1 mx-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">
              {title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {description}
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-3">
            <div
              className={`w-14 h-14 rounded-xl bg-gradient-to-r ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-lg`}
            >
              <IconComponent className="h-7 w-7 text-white" />
            </div>
            <span
              className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(status)}`}
            >
              {status}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${gradient} transition-all duration-500 ease-out`}
              style={{ width: `${Math.min(usage, 100)}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500 dark:text-gray-400">الطلبات اليومية</span>
            <span className="font-semibold text-gray-900 dark:text-white">{requests}</span>
          </div>
        </div>

        {/* Hover Effect Indicator */}
        <div className="mt-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
            انقر للوصول إلى الخدمة ←
          </div>
        </div>
      </div>
    </a>
  );
};
