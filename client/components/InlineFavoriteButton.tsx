import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLocation } from 'react-router-dom';

// قائمة جميع الخدمات المتوفرة
const allServices = [
  { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', path: '/speech-to-text' },
  { id: 'translation', name: 'الترجمة', path: '/translation' },
  { id: 'summarization', name: 'التلخيص', path: '/summarization' },
  { id: 'service-evaluation', name: 'تقييم الخدمات', path: '/service-evaluation' },
  { id: 'ocr', name: 'تحويل الصور إلى نص', path: '/ocr' },
  { id: 'grammar-check', name: 'المدقق اللغوي والنحوي', path: '/grammar-check' },
  { id: 'content-generation', name: 'إنتاج المحتوى', path: '/content-generation' },
  { id: 'presentation-creator', name: 'إنشاء العروض', path: '/presentation-creator' },
  { id: 'meeting-management', name: 'إدارة الاجتماعات', path: '/meeting-management' },
  { id: 'committee-management', name: 'إدارة اللجان', path: '/committee-management' },
  { id: 'smart-classification', name: 'التصنيف الذكي', path: '/smart-classification' },
  { id: 'entity-recognition', name: 'التعرف على الكيانات', path: '/entity-recognition' },
  { id: 'digital-assistant', name: 'المساعد الرقمي', path: '/digital-assistant' },
  { id: 'analytics', name: 'التحليلات', path: '/analytics' },
  { id: 'user-management', name: 'إدارة المستخدمين', path: '/user-management' },
  { id: 'reports', name: 'التقارير', path: '/reports' },
  { id: 'settings', name: 'الإعدادات', path: '/settings' }
];

export const InlineFavoriteButton: React.FC = () => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const location = useLocation();
  const [currentService, setCurrentService] = useState<{id: string, name: string} | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    // البحث عن الخدمة الحالية بناءً على المسار
    const service = allServices.find(s => s.path === location.pathname);
    setCurrentService(service || null);
  }, [location.pathname]);

  if (!currentService) {
    return null; // لا تظهر الزر إذا لم نتمكن من تحديد الخدمة
  }

  const isCurrentlyFavorite = isFavorite(currentService.id);

  const handleToggleFavorite = () => {
    toggleFavorite(currentService.id);
    setShowAnimation(true);
    setTimeout(() => setShowAnimation(false), 600);
  };

  return (
    <div
      onClick={handleToggleFavorite}
      className={`bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors relative ${
        isCurrentlyFavorite ? 'bg-yellow-50 border-yellow-300' : ''
      }`}
      title={isCurrentlyFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
    >
      <Star 
        className={`h-4 w-4 transition-all duration-300 ${
          isCurrentlyFavorite 
            ? 'fill-current text-yellow-500' 
            : 'text-blue-500'
        } ${showAnimation ? 'animate-pulse scale-125' : ''}`}
      />
      <span className={`text-xs ${
        isCurrentlyFavorite ? 'text-yellow-700' : 'text-blue-700'
      }`}>
        {isCurrentlyFavorite ? 'مُفضلة' : 'المفضلة'}
      </span>

      {/* تأثير الانيميشن عند الإضافة */}
      {showAnimation && isCurrentlyFavorite && (
        <div className="absolute inset-0 rounded-lg border-2 border-yellow-400 animate-ping"></div>
      )}

      {/* رسالة تأكيد صغيرة */}
      {showAnimation && (
        <div className={`absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded text-xs font-medium transition-all duration-500 z-10 whitespace-nowrap ${
          isCurrentlyFavorite 
            ? 'bg-green-500 text-white' 
            : 'bg-gray-500 text-white'
        }`}>
          {isCurrentlyFavorite ? 'تم إضافة للمفضلة' : 'تم إزالة من المفضلة'}
        </div>
      )}
    </div>
  );
};
