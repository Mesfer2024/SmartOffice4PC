import React, { useState } from 'react';
import { RefreshCw, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import { CacheClearUtil } from '../utils/cache-clear';

interface CacheClearButtonProps {
  variant?: 'button' | 'floating' | 'inline';
  size?: 'sm' | 'md' | 'lg';
  showStatus?: boolean;
}

export const CacheClearButton: React.FC<CacheClearButtonProps> = ({
  variant = 'button',
  size = 'md',
  showStatus = true
}) => {
  const [isClearing, setIsClearing] = useState(false);
  const [lastClearTime, setLastClearTime] = useState<Date | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClearCache = async () => {
    setIsClearing(true);
    try {
      await CacheClearUtil.clearAllCaches();
      setLastClearTime(new Date());
      setShowSuccess(true);
      
      // إخفاء رسالة النجاح بعد 3 ثوان
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('خطأ في مسح الذاكرة المؤقتة:', error);
    } finally {
      setIsClearing(false);
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'px-3 py-1.5 text-sm';
      case 'lg': return 'px-6 py-3 text-lg';
      default: return 'px-4 py-2 text-base';
    }
  };

  if (variant === 'floating') {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={handleClearCache}
          disabled={isClearing}
          className={`bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-full shadow-lg transition-all duration-200 hover:scale-105 ${getSizeClasses()}`}
          title="مسح الذاكرة المؤقتة"
        >
          {isClearing ? (
            <RefreshCw className="h-5 w-5 animate-spin" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
        </button>
        
        {showStatus && lastClearTime && (
          <div className="absolute bottom-full right-0 mb-2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
            آخر مسح: {lastClearTime.toLocaleTimeString('ar-SA')}
          </div>
        )}
        
        {showSuccess && (
          <div className="absolute bottom-full right-0 mb-2 bg-green-600 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              تم المسح بنجاح
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="inline-flex items-center gap-3">
        <button
          onClick={handleClearCache}
          disabled={isClearing}
          className={`bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg transition-colors ${getSizeClasses()}`}
        >
          {isClearing ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin ml-2" />
              جاري المسح...
            </>
          ) : (
            <>
              <Trash2 className="h-4 w-4 ml-2" />
              مسح الذاكرة المؤقتة
            </>
          )}
        </button>
        
        {showStatus && lastClearTime && (
          <span className="text-sm text-gray-600">
            آخر مسح: {lastClearTime.toLocaleTimeString('ar-SA')}
          </span>
        )}
        
        {showSuccess && (
          <div className="flex items-center gap-1 text-green-600 text-sm">
            <CheckCircle className="h-4 w-4" />
            تم المسح بنجاح
          </div>
        )}
      </div>
    );
  }

  // Default button variant
  return (
    <div className="relative">
      <button
        onClick={handleClearCache}
        disabled={isClearing}
        className={`bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg transition-all duration-200 hover:shadow-lg ${getSizeClasses()}`}
      >
        <div className="flex items-center gap-2">
          {isClearing ? (
            <RefreshCw className="h-5 w-5 animate-spin" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
          <span>
            {isClearing ? 'جاري المسح...' : 'مسح الذاكرة المؤقتة'}
          </span>
        </div>
      </button>
      
      {showStatus && lastClearTime && (
        <div className="mt-2 text-sm text-gray-600 text-center">
          آخر مسح: {lastClearTime.toLocaleString('ar-SA')}
        </div>
      )}
      
      {showSuccess && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-green-600 text-white text-sm px-3 py-2 rounded-lg shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            تم المسح بنجاح
          </div>
        </div>
      )}
    </div>
  );
};

export default CacheClearButton;
