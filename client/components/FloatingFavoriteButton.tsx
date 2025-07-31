import React, { useState, useEffect } from 'react';
import { Star, Heart } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { useLocation } from 'react-router-dom';

// قائمة جميع الخدمات المتوفرة
const allServices = [
  { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', path: '/speech-to-text' },
  { id: 'translation', name: 'الترجمة', path: '/translation' },
  { id: 'summarization', name: 'التلخيص', path: '/summarization' },
  { id: 'service-evaluation', name: 'تقييم الخدمات', path: '/service-evaluation' },
  { id: 'ocr', name: 'تحويل الصور إلى نص', path: '/ocr' },
  { id: 'grammar-check', name: 'المد��ق اللغوي والنحوي', path: '/grammar-check' },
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

export const FloatingFavoriteButton: React.FC = () => {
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
    <div className="fixed bottom-6 left-6 rtl:right-6 rtl:left-auto z-50">
      <button
        onClick={handleToggleFavorite}
        className={`relative group flex items-center gap-3 px-4 py-3 rounded-full shadow-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
          isCurrentlyFavorite
            ? 'bg-yellow-500 text-white border-yellow-400 hover:bg-yellow-600'
            : 'bg-white/90 text-gray-700 border-gray-200 hover:bg-gray-50'
        }`}
        title={isCurrentlyFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
      >
        <Star 
          className={`h-5 w-5 transition-all duration-300 ${
            isCurrentlyFavorite ? 'fill-current text-white' : 'text-gray-600'
          } ${showAnimation ? 'animate-pulse scale-125' : ''}`}
        />
        
        <span className="hidden md:block text-sm font-medium">
          {isCurrentlyFavorite ? 'مُضاف للمفضلة' : 'إضافة للمفضلة'}
        </span>

        {/* تأثير الانيميشن عند الإضافة */}
        {showAnimation && isCurrentlyFavorite && (
          <div className="absolute inset-0 rounded-full border-2 border-yellow-400 animate-ping"></div>
        )}

        {/* تولتيب للموبايل */}
        <div className="md:hidden absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {isCurrentlyFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        </div>
      </button>

      {/* رسالة تأكيد */}
      {showAnimation && (
        <div className={`absolute -top-16 left-1/2 transform -translate-x-1/2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-500 ${
          isCurrentlyFavorite 
            ? 'bg-green-500 text-white' 
            : 'bg-gray-500 text-white'
        }`}>
          {isCurrentlyFavorite ? 'تم إضافة الخدمة للمفضلة' : 'تم إزالة الخدمة من المفضلة'}
        </div>
      )}
    </div>
  );
};
