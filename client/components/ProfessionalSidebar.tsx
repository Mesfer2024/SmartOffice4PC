import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search, User, Mic, Languages, FileText, Copy,
  Star, Clock, Grid3X3, ChevronDown, MoreHorizontal, X, Pin
} from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import '../styles/professional-sidebar.css';

interface ProfessionalSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const ProfessionalSidebar: React.FC<ProfessionalSidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('الرئيسية');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllServices, setShowAllServices] = useState(false);
  const [modalSearchQuery, setModalSearchQuery] = useState('');
  const { favoriteServices, toggleFavorite, isFavorite } = useFavorites();

  // إدارة الخدمات الرئيسية
  const [pinnedServices, setPinnedServices] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pinnedServices');
      return saved ? JSON.parse(saved) : ['speech-to-text', 'translation', 'summarization', 'ocr', 'grammar-check'];
    } catch {
      return ['speech-to-text', 'translation', 'summarization', 'ocr', 'grammar-check'];
    }
  });

  // حفظ الخدمات الرئيسية في localStorage
  useEffect(() => {
    try {
      localStorage.setItem('pinnedServices', JSON.stringify(pinnedServices));
    } catch (error) {
      console.error('Error saving pinned services:', error);
    }
  }, [pinnedServices]);

  // دالة تبديل حالة التثبيت للخدمة
  const togglePinService = (serviceId: string) => {
    setPinnedServices(prev => {
      if (prev.includes(serviceId)) {
        return prev.filter(id => id !== serviceId);
      } else {
        // التأكد من عدم تجاوز 5 خدمات رئيسية
        if (prev.length >= 5) {
          alert('يمكن تثبيت 5 خدمات رئيسية كحد أقصى');
          return prev;
        }
        return [...prev, serviceId];
      }
    });
  };

  // إحصائيات المفضلة
  const favoritesCount = favoriteServices.length;
  const hasFavorites = favoritesCount > 0;

  // مستمعي الأحداث للمفضلة
  useEffect(() => {
    const handleServiceFavorited = (event: CustomEvent) => {
      // يمكن إضافة منطق إضافي هنا عند إضافة خدمة للمفضلة
      console.log('Service favorited:', event.detail.serviceId);
    };

    const handleServiceUnfavorited = (event: CustomEvent) => {
      // يمكن إضافة منطق إضافي هنا عند حذف خدمة من المفضلة
      console.log('Service unfavorited:', event.detail.serviceId);
    };

    window.addEventListener('SERVICE_FAVORITED', handleServiceFavorited as EventListener);
    window.addEventListener('SERVICE_UNFAVORITED', handleServiceUnfavorited as EventListener);

    return () => {
      window.removeEventListener('SERVICE_FAVORITED', handleServiceFavorited as EventListener);
      window.removeEventListener('SERVICE_UNFAVORITED', handleServiceUnfavorited as EventListener);
    };
  }, []);

  // جميع الخدمات المتوفرة في ال����ظام
  const allSystemServices = [
    { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', icon: Mic, path: '/speech-to-text', color: 'emerald' },
    { id: 'translation', name: 'الترجمة', icon: Languages, path: '/translation', color: 'orange' },
    { id: 'summarization', name: 'التلخيص', icon: Copy, path: '/summarization', color: 'purple' },

    { id: 'service-evaluation', name: 'تقييم الخدمات', icon: Star, path: '/service-evaluation', color: 'yellow' },
    { id: 'ocr', name: 'تحويل الصور إلى نص', icon: FileText, path: '/ocr', color: 'green' },

    { id: 'grammar-check', name: 'ا��مدقق اللغوي والنحوي', icon: FileText, path: '/grammar-check', color: 'red' },
    { id: 'content-generation', name: 'إنتاج المحتوى', icon: FileText, path: '/content-generation', color: 'yellow' },
    { id: 'presentation-creator', name: 'إنشاء ��لعروض', icon: FileText, path: '/presentation-creator', color: 'indigo' },
    { id: 'meeting-management', name: 'إدارة الاجتماعات', icon: User, path: '/meeting-management', color: 'cyan' },
    { id: 'committee-management', name: 'إدارة اللجان', icon: User, path: '/committee-management', color: 'teal' },
    { id: 'smart-classification', name: 'التصنيف الذكي', icon: FileText, path: '/smart-classification', color: 'violet' },
    { id: 'entity-recognition', name: 'التعرف على ا��كيانات', icon: Search, path: '/entity-recognition', color: 'rose' },
    { id: 'digital-assistant', name: 'المساعد الرقمي', icon: User, path: '/digital-assistant', color: 'amber' },
    { id: 'analytics', name: 'التحليلات', icon: FileText, path: '/analytics', color: 'lime' },
    { id: 'user-management', name: 'إدارة المستخدمين', icon: User, path: '/user-management', color: 'emerald' },
    { id: 'reports', name: 'التقار��ر', icon: FileText, path: '/reports', color: 'orange' },
    { id: 'settings', name: 'الإعدادات', icon: FileText, path: '/settings', color: 'purple' }
  ];

  // Most used services exactly like in the image
  const mostUsedServices = [
    {
      id: 'speech-to-text',
      name: 'تحويل الصوت والفيديو إلى نص',
      usage: 95,
      icon: Mic,
      path: '/speech-to-text',
      color: 'emerald'
    },
    {
      id: 'translation', 
      name: 'التر��مة',
      usage: 87,
      icon: Languages,
      path: '/translation',
      color: 'orange'
    },
    {
      id: 'summarization',
      name: 'التلخيص',
      usage: 78,
      icon: Copy,
      path: '/summarization',
      color: 'purple'
    },
    {
      id: 'ocr',
      name: 'تحويل الصور إلى نص',
      usage: 75,
      icon: FileText,
      path: '/ocr',
      color: 'green'
    },
    {
      id: 'grammar-check',
      name: 'المدقق اللغوي والنحوي',
      usage: 72,
      icon: FileText,
      path: '/grammar-check',
      color: 'red'
    },
    {
      id: 'content-generation',
      name: 'إ��تاج المحتوى',
      usage: 68,
      icon: FileText,
      path: '/content-generation',
      color: 'yellow'
    },
    {
      id: 'smart-classification',
      name: 'التصنيف الذكي',
      usage: 70,
      icon: FileText,
      path: '/smart-classification',
      color: 'violet'
    },
    {
      id: 'entity-recognition',
      name: 'التعرف على الكيانات',
      usage: 65,
      icon: Search,
      path: '/entity-recognition',
      color: 'rose'
    }

  ];

  const tabs = [
    { id: 'الرئيسية', name: 'الرئيسية', icon: Grid3X3 },
    { id: 'المفضلة', name: 'المفضلة', icon: Star }
  ];



  // فلتر�� الخدمات حسب التبويب الن��ط والبحث
  const getFilteredServices = () => {
    let services;

    // إذا كان هناك نص بحث، ابحث في جميع الخدمات
    if (searchQuery.trim()) {
      services = allSystemServices.filter(service =>
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.id.toLowerCase().includes(searchQuery.toLowerCase())
      );

      // ثم فلتر حسب التبويب النشط
      if (activeTab === 'المفضلة') {
        services = services.filter(service => favoriteServices.includes(service.id));
      }
    } else {
      // ب��ون بحث، است��دم الخدمات الأساسية
      switch (activeTab) {
        case 'المفضلة':
          // عرض جميع الخدمات المفضلة من جميع الخدمات المتوفرة
          services = allSystemServices.filter(service => favoriteServices.includes(service.id));
          break;
        default:
          services = mostUsedServices;
          break;
      }
    }

    return services;
  };

  // فلترة خدمات المودال حسب البحث مع تحسين النص العربي
  const getFilteredAllServices = () => {
    if (!modalSearchQuery.trim()) {
      return allSystemServices;
    }

    // تنظيف النص العربي من التشكيل والرموز الخاصة
    const normalizeArabicText = (text: string) => {
      return text
        .toLowerCase()
        .replace(/[ًٌٍَُِّْ]/g, '') // إزالة التشك��ل
        .replace(/[أإآا]/g, 'ا') // توحيد الألف
        .replace(/[ة]/g, 'ه') // توحيد التاء المربوطة
        .replace(/[ي]/g, 'ى') // توحيد الياء
        .trim();
    };

    const normalizedQuery = normalizeArabicText(modalSearchQuery);

    return allSystemServices.filter(service => {
      const normalizedName = normalizeArabicText(service.name);
      const normalizedId = normalizeArabicText(service.id);

      return normalizedName.includes(normalizedQuery) ||
             normalizedId.includes(normalizedQuery) ||
             service.name.toLowerCase().includes(modalSearchQuery.toLowerCase()) ||
             service.id.toLowerCase().includes(modalSearchQuery.toLowerCase());
    });
  };

  const getUsageColor = (usage: number) => {
    if (usage >= 90) return 'text-green-600';
    if (usage >= 80) return 'text-orange-500'; 
    if (usage >= 70) return 'text-blue-500';
    return 'text-gray-500';
  };

  const getStarColor = (usage: number) => {
    if (usage >= 90) return 'text-yellow-500';
    if (usage >= 80) return 'text-yellow-400';
    return 'text-gray-300';
  };

  if (isCollapsed) {
    return (
      <aside className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-16 bg-white border-l border-gray-200 z-30 shadow-lg">
        <div className="p-3 text-center">
          <button onClick={onToggle} className="p-2 hover:bg-gray-100 rounded-lg">
            <Grid3X3 className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside className="professional-sidebar fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 z-30 flex flex-col">

      {/* Top Section - User Profile */}
      <div className="user-section p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="user-avatar w-10 h-10 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div className="text-right arabic-text">
              <p className="text-sm font-semibold text-gray-800">محتويات المكتب الذكي</p>
            </div>
          </div>
          <button onClick={onToggle} className="p-2 hover:bg-white/50 rounded-lg">
            <MoreHorizontal className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div className="search-section p-4">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="البحث في الخدمات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input w-full pr-10 pl-10 py-2.5 rounded-lg arabic-text"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 transition-colors"
              title="إلغاء البحث"
            >
              <X className="h-3 w-3 text-gray-500" />
            </button>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-button flex-1 flex flex-col items-center py-3 px-2 text-xs font-medium ${
                activeTab === tab.id ? 'active' : ''
              }`}
            >
              <div className="relative">
                <tab.icon className="h-4 w-4 mb-1" />
                {tab.id === 'المفضلة' && favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                    {favoritesCount > 9 ? '9+' : favoritesCount}
                  </span>
                )}
              </div>
              <span className="arabic-text">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Most Used Services Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {searchQuery.trim() ? (
            <h3 className="text-sm font-semibold text-gray-700 mb-4 arabic-text">
              نتائج البحث ({getFilteredServices().length} خدمة)
            </h3>
          ) : activeTab === 'المفضلة' && hasFavorites ? (
            <h3 className="text-sm font-semibold text-gray-700 mb-4 arabic-text">
              خدماتي المفضلة ({getFilteredServices().length} خدمة)
            </h3>
          ) : null}

          <div className="space-y-2">
            {getFilteredServices().length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchQuery.trim() ? (
                <>
                  <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm arabic-text">لم يتم العثور على خدمات</p>

                </>
              ) : activeTab === 'المفضلة' ? (
                <>
                  <Star className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <Star className="h-8 w-8 text-yellow-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 arabic-text mb-2">لا توجد خدمات مفضلة</h3>
                  <p className="text-sm text-gray-600 arabic-text text-center leading-relaxed mb-4">
                    لا توجد خدمات مفضلة حالياً. يمكنك إضافة خدمات إلى المفض��ة من خلال الضغط على أيقونة النجمة بجانب الخدمة.
                  </p>
                  <button
                    onClick={() => setActiveTab('الرئيسية')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm arabic-text font-medium"
                  >
                    تصفح الخدمات المتاحة
                  </button>
                </>
              ) : null}
            </div>
          ) : null}
            {getFilteredServices().map((service) => (
              <Link
                key={service.id}
                to={service.path}
                className={`service-card block p-2 rounded-lg transition-all duration-200 ${
                  location.pathname === service.path
                    ? 'bg-blue-50 border-2 border-blue-300 shadow-md'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className={`service-icon ${service.color} w-8 h-8 rounded-lg flex items-center justify-center ${
                      location.pathname === service.path ? 'ring-2 ring-blue-400' : ''
                    }`}>
                      <service.icon className="icon h-4 w-4" />
                    </div>
                    <span className={`text-sm font-medium arabic-text ${
                      location.pathname === service.path
                        ? 'text-blue-700 font-semibold'
                        : 'text-gray-900'
                    }`}>
                      {service.name}
                    </span>
                  </div>

                  <div className="flex items-center">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(service.id);
                        // التبديل إلى تيويب المفضلة عند إضافة خدمة للمفضلة
                        if (!favoriteServices.includes(service.id)) {
                          setActiveTab('المفضلة');
                        }
                      }}
                      className="p-1 hover:bg-gray-100 rounded-sm"
                    >
                      <Star
                        className={`star-rating h-3 w-3 ${
                          favoriteServices.includes(service.id) ? 'gold' : 'silver'
                        } ${favoriteServices.includes(service.id) ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>
                </div>


              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section - Show All Services */}
      <div className="p-4 border-t border-gray-100">
        <button
          onClick={() => setShowAllServices(true)}
          className="action-button w-full flex items-center justify-center py-3 px-4 rounded-lg group hover:bg-blue-50 hover:border-blue-200"
        >
          <Grid3X3 className="h-4 w-4 text-gray-600 group-hover:text-blue-600 ml-2" />
          <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700 arabic-text">
            عرض جميع الخدمات
          </span>
          <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full mr-2">
            {allSystemServices.length}
          </span>
        </button>
      </div>

      {/* Modal لعرض جميع ال��دمات */}
      {showAllServices && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 arabic-text">
                  جميع الخدمات المتوفرة ({getFilteredAllServices().length} من {allSystemServices.length})
                </h2>
                <button
                  onClick={() => {
                    setShowAllServices(false);
                    setModalSearchQuery('');
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* حقل البحث في الم��دال */}
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="البحث في جميع الخدمات... (يمكنك البحث بالعربية أو الإنجليزية)"
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  className="w-full pr-12 pl-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 arabic-text text-sm bg-gray-50 focus:bg-white transition-colors"
                  autoFocus
                />
                {modalSearchQuery && (
                  <button
                    onClick={() => setModalSearchQuery('')}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-sm"
                  >
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="p-4 overflow-y-auto" style={{maxHeight: 'calc(90vh - 140px)'}}>
              {getFilteredAllServices().length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <h3 className="text-lg font-medium text-gray-900 arabic-text mb-2">لم يتم العثور على خدمات</h3>
                  <p className="text-sm arabic-text mb-4">تأكد م�� كتابة النص بشكل صحيح أ�� جرب مصطلحات بحث أخرى</p>
                  <button
                    onClick={() => setModalSearchQuery('')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm arabic-text"
                  >
                    مسح البحث وعرض جميع الخدمات
                  </button>
                  <p className="text-xs arabic-text mt-1">جرب مصطلحات بحث أخر��</p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-3">
                  {getFilteredAllServices().map((service) => (
                    <div
                      key={service.id}
                      className="service-card group block bg-white border border-gray-200 rounded-xl p-3 hover:border-blue-300 hover:shadow-sm transition-all duration-200 relative cursor-pointer"
                      onClick={(e) => {
                        // تجنب فتح الرابط إذا كان النقر على زر المفضلة
                        if (e.target.closest('.favorite-button')) {
                          return;
                        }
                        setShowAllServices(false);
                        window.location.href = service.path;
                      }}
                    >
                      <div className="flex flex-col items-center text-center space-y-2">
                        {/* Service Icon */}
                        <div className={`service-icon ${service.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <service.icon className="icon h-6 w-6" />
                        </div>

                        {/* Service Name */}
                        <span className="text-xs font-medium text-gray-900 arabic-text leading-tight">
                          {service.name}
                        </span>

                        {/* Favorite Star */}
                        <button
                          className="favorite-button absolute top-1 left-1 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(service.id);
                            // التبديل إلى تيويب المفضلة عند إضافة خدمة للمفضلة
                            if (!favoriteServices.includes(service.id)) {
                              setActiveTab('المفضلة');
                            }
                          }}
                        >
                          <Star
                            className={`h-3 w-3 ${
                              favoriteServices.includes(service.id)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
