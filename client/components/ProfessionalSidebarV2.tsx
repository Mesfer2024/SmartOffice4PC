// تم إنشاء نسخة جديدة تماماً لكسر الـ cache - ${new Date().toISOString()}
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

export const ProfessionalSidebarV2: React.FC<ProfessionalSidebarProps> = ({ isCollapsed, onToggle }) => {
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

  // جميع الخدمات المتوفرة في النظام
  const allSystemServices = [
    { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', icon: Mic, color: 'emerald', path: '/speech-to-text' },
    { id: 'translation', name: 'الترجمة', icon: Languages, color: 'orange', path: '/translation' },
    { id: 'summarization', name: 'التلخيص', icon: Copy, color: 'purple', path: '/summarization' },
    { id: 'ocr', name: 'تحويل الصور إلى نص', icon: FileText, color: 'green', path: '/ocr' },
    { id: 'grammar-check', name: 'المدقق اللغوي والنحوي', icon: FileText, color: 'red', path: '/grammar-check' },
    { id: 'content-generation', name: 'إنتاج المحتوى الذكي', icon: Copy, color: 'blue', path: '/content-generation' },
    { id: 'entity-recognition', name: 'التعرف على الكيانات الذكي', icon: Search, color: 'indigo', path: '/entity-recognition' },
    { id: 'smart-classification', name: 'التصنيف الذك��', icon: Grid3X3, color: 'pink', path: '/smart-classification' },
    { id: 'analytics', name: 'التحليلات والتقارير', icon: Copy, color: 'cyan', path: '/analytics' },
    { id: 'service-evaluation', name: 'تقييم الخدمات', icon: Star, color: 'yellow', path: '/service-evaluation' },
    { id: 'dashboard', name: 'لوحة التحكم', icon: Grid3X3, color: 'teal', path: '/dashboard' },
    { id: 'settings', name: 'الإعدادات', icon: Copy, color: 'gray', path: '/settings' },
    { id: 'user-management', name: 'إدارة المستخدمين', icon: User, color: 'violet', path: '/user-management' },
    { id: 'committee-management', name: 'إدارة اللجان', icon: User, color: 'rose', path: '/committee-management' },
    { id: 'hr-assistant', name: 'مساعد الموارد البشرية', icon: User, color: 'slate', path: '/hr-assistant' },
    { id: 'cybersecurity-assistant', name: 'مساعد الأمن السيبراني', icon: Copy, color: 'amber', path: '/cybersecurity-assistant' },
    { id: 'regulations-assistant', name: 'مساعد الأنظمة واللوائح', icon: FileText, color: 'lime', path: '/regulations-assistant' }
  ];

  // فلترة الخدمات حسب التبويب النشط
  const getFilteredServices = () => {
    let services = [];
    
    switch (activeTab) {
      case 'الرئيسية':
        // عرض الخدمات المثبتة فقط
        services = allSystemServices.filter(service => pinnedServices.includes(service.id));
        break;
      case 'المفضلة':
        // عرض جميع الخدمات المفضلة من جميع الخدمات المتوفرة
        services = allSystemServices.filter(service => favoriteServices.includes(service.id));
        break;
      default:
        services = allSystemServices;
    }

    // تطبيق فلتر البحث
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      services = services.filter(service => 
        service.name.toLowerCase().includes(query) ||
        service.id.toLowerCase().includes(query)
      );
    }

    return services;
  };

  // فلترة خدمات المودال حسب البحث مع استبعاد الخدمات المثبتة والمفضلة
  const getFilteredAllServices = () => {
    // استبعاد الخدمات الموجودة في التبويب الرئيسي أو المفضلة
    const availableServices = allSystemServices.filter(service => 
      !pinnedServices.includes(service.id) && !favoriteServices.includes(service.id)
    );

    if (!modalSearchQuery.trim()) {
      return availableServices;
    }

    // تنظيف النص العربي من التشكيل والرموز الخاصة
    const normalizeArabicText = (text: string) => {
      return text
        .toLowerCase()
        .replace(/[ًٌٍَُِّْ]/g, '') // إزالة التشكيل
        .replace(/[أإآا]/g, 'ا') // توحيد الألف
        .replace(/[ة]/g, 'ه') // توحيد التاء المربوط��
        .replace(/[ي]/g, 'ى') // توحيد الياء
        .trim();
    };

    const normalizedQuery = normalizeArabicText(modalSearchQuery);

    return availableServices.filter(service => {
      const normalizedName = normalizeArabicText(service.name);
      const normalizedId = normalizeArabicText(service.id);

      return normalizedName.includes(normalizedQuery) ||
             normalizedId.includes(normalizedQuery) ||
             service.name.toLowerCase().includes(modalSearchQuery.toLowerCase()) ||
             service.id.toLowerCase().includes(modalSearchQuery.toLowerCase());
    });
  };

  // الحصول على الخدمات التي ليست رئيسية أو مفضلة (للاستخدام في المستقبل)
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
    <aside key="sidebar-v2-new" className="professional-sidebar fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 z-30 flex flex-col">
      
      {/* User Section */}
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
          <button className="p-2 hover:bg-white/50 rounded-lg">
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
            className="search-input w-full pr-10 pl-10 py-2.5 rounded-lg arabic-text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <div className="flex">
          {['الرئيسية', 'المفضلة'].map((tab) => (
            <button
              key={tab}
              className={`tab-button flex-1 flex flex-col items-center py-3 px-2 text-xs font-medium ${
                activeTab === tab ? 'active' : ''
              }`}
              onClick={() => setActiveTab(tab)}
            >
              <div className="relative">
                {tab === 'الرئيسية' ? (
                  <Grid3X3 className="h-4 w-4 mb-1" />
                ) : (
                  <Star className="h-4 w-4 mb-1" />
                )}
              </div>
              <span className="arabic-text">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-4 arabic-text">
            {activeTab === 'الرئيسية' 
              ? `الخدمات الرئيسية (${getFilteredServices().length}/5)`
              : `المفضلة (${getFilteredServices().length})`
            }
          </h3>
          
          <div className="space-y-2">
            {getFilteredServices().map((service) => (
              <Link
                key={service.id}
                to={service.path}
                className="service-card block p-2 rounded-lg transition-all duration-200 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className={`service-icon ${service.color} w-8 h-8 rounded-lg flex items-center justify-center `}>
                      <service.icon className="icon h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium arabic-text text-gray-900">
                      {service.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {activeTab === 'الرئيسية' && (
                      <button
                        className="p-1 hover:bg-gray-100 rounded-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          togglePinService(service.id);
                        }}
                        title={pinnedServices.includes(service.id) ? 'إلغاء التثبيت' : 'تثبيت كخدمة رئيسية'}
                      >
                        <Pin
                          className={`h-3 w-3 ${
                            pinnedServices.includes(service.id) ? 'text-blue-600 fill-current' : 'text-gray-400'
                          }`}
                        />
                      </button>
                    )}
                    <button
                      className="p-1 hover:bg-gray-100 rounded-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(service.id);
                      }}
                      title={favoriteServices.includes(service.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                    >
                      <Star
                        className={`star-rating h-3 w-3 ${
                          favoriteServices.includes(service.id)
                            ? 'text-yellow-500 fill-current'
                            : 'silver'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section - Show Remaining Services */}
      <div className="p-4 border-t border-gray-100" key={`bottom-section-${Date.now()}`}>
        <button
          onClick={() => setShowAllServices(true)}
          className="action-button w-full flex items-center justify-center py-3 px-4 rounded-lg group hover:bg-blue-50 hover:border-blue-200"
          key={`services-button-${Date.now()}`}
        >
          <Grid3X3 className="h-4 w-4 text-gray-600 group-hover:text-blue-600 ml-2" />
          <span className="text-sm font-medium text-red-600 group-hover:text-red-700 arabic-text font-bold">
            🎯 عرض بقية الخدمات المتوفرة - محدث 🎯
          </span>
          <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-full mr-2">
            {getOtherServices().length}
          </span>
        </button>
      </div>

      {/* Modal لعرض الخدمات المتوفرة - تصميم جديد مع قائمة أفقية */}
      {showAllServices && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold arabic-text">
                    🎯 الخدمات المتوفرة - تحديث جديد 🎯
                  </h2>
                  <p className="text-blue-100 mt-1 arabic-text">
                    ({getFilteredAllServices().length} من {allSystemServices.filter(s => !pinnedServices.includes(s.id) && !favoriteServices.includes(s.id)).length} خدمة متوفرة)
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
                  placeholder="البحث في الخدمات المتوفرة... (يمكنك ��لبحث بالعربية أو الإنجليزية)"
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

            {/* Content - قائمة أفقية للخدمات */}
            <div className="p-6 overflow-y-auto" style={{maxHeight: 'calc(90vh - 200px)'}}>
              {getFilteredAllServices().length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="bg-gray-50 rounded-full w-24 h-24 flex items-center justify-center mb-6 mx-auto">
                    <Search className="h-12 w-12 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 arabic-text mb-3">
                    {modalSearchQuery ? 'لم يتم العثور على خدمات' : 'جميع الخدمات محفوظة في المفضلة أو الرئيسية'}
                  </h3>
                  <p className="text-gray-600 arabic-text mb-6 max-w-md mx-auto">
                    {modalSearchQuery 
                      ? 'تأكد من كتابة النص بشكل صحيح أو جرب مصطلحات بحث أخرى'
                      : 'جميع الخدمات متوفرة في التبويب الرئيسي أو قسم المفضلة'
                    }
                  </p>
                  {modalSearchQuery && (
                    <button
                      onClick={() => setModalSearchQuery('')}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors arabic-text font-medium"
                    >
                      مسح البحث وعرض الخدمات المتوفرة
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  {getFilteredAllServices().map((service) => (
                    <div
                      key={service.id}
                      className="group bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                      onClick={() => {
                        setShowAllServices(false);
                        window.location.href = service.path;
                      }}
                    >
                      <div className="flex items-center justify-between p-4">
                        {/* اليسار: معلومات الخدمة */}
                        <div className="flex items-center gap-4 flex-1">
                          {/* أيقونة الخدمة */}
                          <div className={`service-icon ${service.color} w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200 flex-shrink-0`}>
                            <service.icon className="icon h-6 w-6" />
                          </div>

                          {/* اسم الخدمة */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-gray-900 arabic-text truncate group-hover:text-blue-700 transition-colors">
                              {service.name}
                            </h3>
                            <p className="text-sm text-gray-500 arabic-text mt-1">
                              انقر للانتقال إلى الخدمة
                            </p>
                          </div>
                        </div>

                        {/* اليمين: أزرار التحكم */}
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button
                            className="control-button p-2 bg-gray-100 hover:bg-blue-100 rounded-lg transition-colors"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              togglePinService(service.id);
                            }}
                            title="تثبيت كخدمة رئيسية"
                          >
                            <Pin className="h-4 w-4 text-gray-600" />
                          </button>
                          
                          <button
                            className="control-button p-2 bg-gray-100 hover:bg-yellow-100 rounded-lg transition-colors"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              toggleFavorite(service.id);
                            }}
                            title="إضافة للمفضلة"
                          >
                            <Star className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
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
