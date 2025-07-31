import React from 'react';
import { Brain, Loader2, CheckCircle, AlertCircle, Clock } from 'lucide-react';

// لودر متطور للصفحات
export const PageLoader: React.FC<{ message?: string }> = ({ message = "جاري التحميل..." }) => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
    <div className="text-center">
      <div className="relative mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl mx-auto flex items-center justify-center shadow-2xl">
          <Brain className="h-10 w-10 text-white animate-pulse" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></div>
          <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-400 rounded-full animate-bounce delay-300"></div>
        </div>
        <div className="absolute inset-0 w-20 h-20 mx-auto border-4 border-blue-200 rounded-2xl animate-spin"></div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{message}</h3>
      <p className="text-gray-600 dark:text-gray-400">المكتب الذكي</p>
      <div className="mt-6 flex justify-center space-x-1 space-x-reverse">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </div>
  </div>
);

// لودر للبطاقات
export const CardLoader: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
      </div>
      <div className="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
    </div>
  </div>
);

// لودر للقوائم
export const ListLoader: React.FC<{ items?: number }> = ({ items = 5 }) => (
  <div className="space-y-3">
    {[...Array(items)].map((_, i) => (
      <div key={i} className="flex items-center space-x-4 space-x-reverse p-4 bg-gray-50 dark:bg-gray-800 rounded-lg animate-pulse">
        <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
        <div className="w-20 h-6 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
      </div>
    ))}
  </div>
);

// حالات العمليات المختلفة
export const ProcessingState: React.FC<{ message?: string; type?: 'loading' | 'success' | 'error' | 'warning' }> = ({ 
  message = "جاري المعالجة...", 
  type = 'loading' 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'loading': return <Loader2 className="h-8 w-8 animate-spin" />;
      case 'success': return <CheckCircle className="h-8 w-8 text-green-600" />;
      case 'error': return <AlertCircle className="h-8 w-8 text-red-600" />;
      case 'warning': return <Clock className="h-8 w-8 text-yellow-600" />;
      default: return <Loader2 className="h-8 w-8 animate-spin" />;
    }
  };

  const getColors = () => {
    switch (type) {
      case 'success': return 'from-green-50 to-emerald-50 border-green-200';
      case 'error': return 'from-red-50 to-rose-50 border-red-200';
      case 'warning': return 'from-yellow-50 to-orange-50 border-yellow-200';
      default: return 'from-blue-50 to-purple-50 border-blue-200';
    }
  };

  return (
    <div className={`p-8 rounded-xl border bg-gradient-to-br ${getColors()} text-center`}>
      <div className="flex justify-center mb-4">{getIcon()}</div>
      <p className="text-lg font-medium text-gray-900 dark:text-white">{message}</p>
    </div>
  );
};

// تأثير الهيكل العظمي للنصوص
export const TextSkeleton: React.FC<{ lines?: number; className?: string }> = ({ lines = 3, className = "" }) => (
  <div className={`space-y-3 ${className}`}>
    {[...Array(lines)].map((_, i) => (
      <div
        key={i}
        className={`h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse ${
          i === lines - 1 ? 'w-3/4' : 'w-full'
        }`}
      />
    ))}
  </div>
);
