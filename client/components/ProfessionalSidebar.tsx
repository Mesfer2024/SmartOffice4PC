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

  // جميع الخدمات المتوفرة في النظام
  const allSystemServices = [
    { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', icon: Mic, path: '/speech-to-text', color: 'emerald' },
    { id: 'translation', name: 'الترجمة', icon: Languages, path: '/translation', color: 'orange' },
    { id: 'summarization', name: 'التلخيص', icon: Copy, path: '/summarization', color: 'purple' },
    { id: 'service-evaluation', name: 'تقييم الخدمات', icon: Star, path: '/service-evaluation', color: 'yellow' },
    { id: 'ocr', name: 'تحويل الصور إلى نص', icon: FileText, path: '/ocr', color: 'green' },
    { id: 'grammar-check', name: 'المدقق اللغوي والنحوي', icon: FileText, path: '/grammar-check', color: 'red' },
    { id: 'content-generation', name: 'إنتاج المحتوى', icon: FileText, path: '/content-generation', color: 'yellow' },
    { id: 'presentation-creator', name: 'إنشاء العروض', icon: FileText, path: '/presentation-creator', color: 'indigo' },
    { id: 'meeting-management', name: 'إدارة الاجتماعات', icon: User, path: '/meeting-management', color: 'cyan' },
    { id: 'committee-management', name: 'إدارة اللجان', icon: User, path: '/committee-management', color: 'teal' },
    { id: 'smart-classification', name: 'التصنيف الذكي', icon: FileText, path: '/smart-classification', color: 'violet' },
    { id: 'entity-recognition', name: 'التعرف على الكيانات', icon: Search, path: '/entity-recognition', color: 'rose' },
    { id: 'digital-assistant', name: 'المساعد الرقمي', icon: User, path: '/digital-assistant', color: 'amber' },
    { id: 'analytics', name: 'التحليلات', icon: FileText, path: '/analytics', color: 'lime' },
    { id: 'user-management', name: 'إدارة المستخدمين', icon: User, path: '/user-management', color: 'emerald' },
    { id: 'reports', name: 'التقارير', icon: FileText, path: '/reports', color: 'orange' },
    { id: 'settings', name: 'الإعدادات', icon: FileText, path: '/settings', color: 'purple' }
  ];

  const tabs = [
    { id: 'الرئيسية', name: 'الرئيسية', icon: Grid3X3 },
    { id: 'المفضلة', name: 'المفضلة', icon: Star }
  ];

  // فلترة الخدمات حسب التبويب النشط والبحث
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
      } else {
        // في التبويب الرئيسي، لا نعرض الخدمات المفضلة
        services = services.filter(service => !favoriteServices.includes(service.id));
      }
    } else {
      // بدون بحث، استخدم منطق التبويبات
      switch (activeTab) {
        case 'المفضلة':
          // عرض جميع الخدمات المفضلة من جميع الخدمات المتوفرة
          services = allSystemServices.filter(service => favoriteServices.includes(service.id));
          break;
        default:
          // في التبويب الرئيسي، عرض الخدمات الرئيسية فقط (غير المفضلة)
          services = allSystemServices.filter(service => 
            pinnedServices.includes(service.id) && !favoriteServices.includes(service.id)
          );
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
        .replace(/[ًٌٍَُِّْ]/g, '') // إزالة التشكيل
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

  // الحصول على الخدمات التي ليست رئيسية أو مفضلة
  const getOtherServices = () => {
    return allSystemServices.filter(service => 
      !pinnedServices.includes(service.id) && !favoriteServices.includes(service.id)
    );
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

      {/* Services Section */}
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
          ) : activeTab === 'الرئيسية' ? (
            <h3 className="text-sm font-semibold text-gray-700 mb-4 arabic-text">
              الخدمات الرئيسية ({getFilteredServices().length}/5)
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
                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                    <Star className="h-8 w-8 text-yellow-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 arabic-text mb-2">لا توجد خدمات مفضلة</h3>
                  <p className="text-sm text-gray-600 arabic-text text-center leading-relaxed mb-4">
                    لا توجد خدمات مفضلة حالياً. يمكنك إضافة خدمات إلى المفضلة من خلال الضغط على أيقونة النجمة بجانب ��لخدمة.
                  </p>
                  <button
                    onClick={() => setActiveTab('الرئيسية')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm arabic-text font-medium"
                  >
                    تصفح الخدمات المتاحة
                  </button>
                </>
              ) : activeTab === 'الرئيسية' ? (
                <>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full w-16 h-16 flex items-center justify-center mb-4 mx-auto">
                    <Pin className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 arabic-text mb-2">لا توجد خدمات رئيسية</h3>
                  <p className="text-sm text-gray-600 arabic-text text-center leading-relaxed mb-4">
                    يمكنك تثبيت الخدمات الأكثر استخداماً كخدمات رئيسية لسهولة الوصول إليها.
                  </p>
                  <button
                    onClick={() => setShowAllServices(true)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm arabic-text font-medium"
                  >
                    تصفح جميع الخدمات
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

                  <div className="flex items-center gap-1">
                    {/* زر التثبيت */}
                    {activeTab === 'الرئيسية' && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          togglePinService(service.id);
                        }}
                        className="p-1 hover:bg-gray-100 rounded-sm"
                        title={pinnedServices.includes(service.id) ? 'إلغاء التثبيت' : 'تثبيت كخدمة رئيسية'}
                      >
                        <Pin
                          className={`h-3 w-3 ${
                            pinnedServices.includes(service.id) ? 'text-blue-600 fill-current' : 'text-gray-400'
                          }`}
                        />
                      </button>
                    )}
                    
                    {/* زر المفضلة */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(service.id);
                        // التبديل إلى تبويب المفضلة عند إضافة خدمة للمفضلة
                        if (!favoriteServices.includes(service.id)) {
                          setActiveTab('المفضلة');
                        }
                      }}
                      className="p-1 hover:bg-gray-100 rounded-sm"
                      title={favoriteServices.includes(service.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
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
            {getOtherServices().length}
          </span>
        </button>
      </div>

      {/* Modal لعرض جميع الخدمات - تصميم جديد محسن */}
      {showAllServices && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold arabic-text">
                    جميع الخدمات المتوفرة
                  </h2>
                  <p className="text-blue-100 mt-1 arabic-text">
                    ({getFilteredAllServices().length} من {allSystemServices.length} خدمة)
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAllServices(false);
                    setModalSearchQuery('');
                  }}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* حقل البحث */}
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-200" />
                <input
                  type="text"
                  placeholder="البحث في جميع الخدمات... (يمكنك البحث بالعربية أو الإنجليزية)"
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  className="w-full pr-12 pl-10 py-3 border-0 rounded-lg focus:ring-2 focus:ring-white/30 arabic-text text-sm bg-white/10 placeholder-blue-200 text-white"
                  autoFocus
                />
                {modalSearchQuery && (
                  <button
                    onClick={() => setModalSearchQuery('')}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-white/20 rounded-full transition-colors"
                    title="مسح البحث"
                  >
                    <X className="w-4 h-4 text-blue-200" />
                  </button>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto" style={{maxHeight: 'calc(90vh - 200px)'}}>
              {getFilteredAllServices().length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="bg-gray-50 rounded-full w-24 h-24 flex items-center justify-center mb-6 mx-auto">
                    <Search className="h-12 w-12 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 arabic-text mb-3">لم يتم العثور على خدمات</h3>
                  <p className="text-gray-600 arabic-text mb-6 max-w-md mx-auto">
                    تأكد من كتابة النص بشكل صحيح أو جرب مصطلحات بحث أخرى
                  </p>
                  <button
                    onClick={() => setModalSearchQuery('')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors arabic-text font-medium"
                  >
                    مسح البحث وعرض جميع الخدمات
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {getFilteredAllServices().map((service) => (
                    <div
                      key={service.id}
                      className="group bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer relative"
                      onClick={(e) => {
                        // تجنب فتح الرابط إذا كان النقر على أزرار التحكم
                        if (e.target.closest('.control-button')) {
                          return;
                        }
                        setShowAllServices(false);
                        window.location.href = service.path;
                      }}
                    >
                      {/* Service Icon */}
                      <div className={`service-icon ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-200`}>
                        <service.icon className="icon h-8 w-8" />
                      </div>

                      {/* Service Name */}
                      <h3 className="text-sm font-semibold text-gray-900 arabic-text text-center mb-4 leading-tight">
                        {service.name}
                      </h3>

                      {/* Status Indicators */}
                      <div className="flex justify-center gap-2 mb-3">
                        {favoriteServices.includes(service.id) && (
                          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                            مفضلة
                          </span>
                        )}
                        {pinnedServices.includes(service.id) && (
                          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                            رئيسية
                          </span>
                        )}
                      </div>

                      {/* Control Buttons */}
                      <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          className="control-button p-2 bg-gray-100 hover:bg-blue-100 rounded-lg transition-colors"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            togglePinService(service.id);
                          }}
                          title={pinnedServices.includes(service.id) ? 'إلغاء التثبيت' : 'تثبيت كخدمة رئيسية'}
                        >
                          <Pin
                            className={`h-4 w-4 ${
                              pinnedServices.includes(service.id) ? 'text-blue-600 fill-current' : 'text-gray-600'
                            }`}
                          />
                        </button>
                        
                        <button
                          className="control-button p-2 bg-gray-100 hover:bg-yellow-100 rounded-lg transition-colors"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(service.id);
                          }}
                          title={favoriteServices.includes(service.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              favoriteServices.includes(service.id)
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-600'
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
