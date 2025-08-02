// الشريط الجانبي المحدث مع التبويبات - نسخة جديدة ${new Date().toISOString()}
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search, User, Mic, Languages, FileText, Copy,
  Star, Clock, Grid3X3, ChevronDown, MoreHorizontal, X, Pin,
  BarChart3, HelpCircle, Settings, TrendingUp, BookOpen, MessageSquare, Bot
} from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import '../styles/professional-sidebar.css';

interface ProfessionalSidebarUpdatedProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const ProfessionalSidebarUpdated: React.FC<ProfessionalSidebarUpdatedProps> = ({ isCollapsed, onToggle }) => {
  console.log('🎯 ProfessionalSidebarUpdated with Administrative Services - Version 2024.03.15.14:30');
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
      return saved ? JSON.parse(saved) : ['speech-to-text', 'translation', 'summarization', 'ocr', 'grammar-check', 'digital-assistant'];
    } catch {
      return ['speech-to-text', 'translation', 'summarization', 'ocr', 'grammar-check', 'digital-assistant'];
    }
  });

  // ��فظ الخدمات الرئيسية في localStorage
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

  // جميع الخدمات المتاحة
  const allServices = [
    { 
      id: 'speech-to-text', 
      name: 'تحويل الصوت إلى نص', 
      icon: Mic, 
      path: '/speech-to-text',
      description: 'تحويل التسجيلات الصوتية إلى نص مكتوب',
      category: 'معالجة'
    },
    { 
      id: 'translation', 
      name: 'الترجمة', 
      icon: Languages, 
      path: '/translation',
      description: 'ترجمة النصوص بين اللغات المختلفة',
      category: 'معالجة'
    },
    { 
      id: 'summarization', 
      name: 'التلخيص', 
      icon: Copy, 
      path: '/summarization',
      description: 'تلخيص النصوص الطويلة والوثائق',
      category: 'مع��لجة'
    },
    { 
      id: 'ocr', 
      name: 'تحويل الصور إلى نص', 
      icon: FileText, 
      path: '/ocr',
      description: 'استخراج النص من الصور والوثائق المصورة',
      category: 'معالجة'
    },
    { 
      id: 'grammar-check', 
      name: 'المدقق اللغوي', 
      icon: FileText, 
      path: '/grammar-check',
      description: 'تصحيح الأخطاء النحوية والإملائية',
      category: 'معالجة'
    },
    { 
      id: 'content-generation', 
      name: 'إنتاج المحتوى', 
      icon: Copy, 
      path: '/content-generation',
      description: 'إنشاء محتوى مكتوب باستخدا�� الذكاء الاصطناعي',
      category: 'إبداع'
    },
    { 
      id: 'entity-recognition', 
      name: 'التعرف على الكيانات', 
      icon: Search, 
      path: '/entity-recognition',
      description: 'تحديد وتصنيف الكيانات في النصوص',
      category: 'تحليل'
    },
    { 
      id: 'smart-classification', 
      name: 'التصنيف الذكي', 
      icon: Grid3X3, 
      path: '/smart-classification',
      description: 'تصنيف الوثائق والنصوص تلقائياً',
      category: 'تحليل'
    },
    { 
      id: 'analytics', 
      name: 'التحليلات والتقارير', 
      icon: Grid3X3, 
      path: '/analytics',
      description: 'إحصائيات وتحليلات استخدام النظام',
      category: 'إدارة'
    },
    { 
      id: 'user-management', 
      name: 'إدارة المستخدمي��', 
      icon: User, 
      path: '/user-management',
      description: 'إدارة حسابات المستخدمين والصلاحيات',
      category: 'إدارة'
    },
    {
      id: 'settings',
      name: 'الإعدا��ات',
      icon: Grid3X3,
      path: '/settings',
      description: 'إعدادات النظام والتخصيص',
      category: 'إدارة'
    },
    // الخدمات الإدارية والإحصائية الجديدة
    {
      id: 'faq',
      name: 'الأسئلة الشائعة',
      icon: HelpCircle,
      path: '/faq',
      description: 'الأسئلة المتكررة وإجاباتها',
      category: 'مساعدة'
    },
    {
      id: 'interface-customization',
      name: 'تخصيص الواجهة',
      icon: Settings,
      path: '/interface-customization',
      description: 'تخصيص مظهر وإعدادات الواجهة',
      category: 'إعدادات'
    },
    {
      id: 'my-statistics',
      name: 'إحصائياتي',
      icon: TrendingUp,
      path: '/my-statistics',
      description: 'إحصائيات استخدامك الشخصية',
      category: 'إحصائيات'
    },
    {
      id: 'user-guide',
      name: 'دليل المستخدم',
      icon: BookOpen,
      path: '/user-guide',
      description: 'دليل شامل لاس��خدام المنصة',
      category: 'مساعدة'
    },
    {
      id: 'support',
      name: 'الدعم الفني',
      icon: MessageSquare,
      path: '/support',
      description: 'تواصل مع فريق الدعم الفني',
      category: 'مساعدة'
    },
    // صفحات المساعد الرقمي
    {
      id: 'digital-assistant',
      name: 'المساعد الرقمي الموحد',
      icon: Bot,
      path: '/digital-assistant',
      description: 'مساعد ذكي موحد لجميع احتياجاتك المتخصصة',
      category: 'مساعدة'
    },
    {
      id: 'hr-assistant',
      name: 'مساعد الموارد البشرية',
      icon: User,
      path: '/digital-assistant/hr',
      description: 'مساعد مختص في شؤون الموظفين',
      category: 'مساعدة'
    },
    {
      id: 'cybersecurity-assistant',
      name: 'مساعد الأمن السيبراني',
      icon: User,
      path: '/digital-assistant/cybersecurity',
      description: 'مساعد للأمن والحماية الرقمية',
      category: 'مساعدة'
    },
    {
      id: 'regulations-assistant',
      name: 'مساعد الأنظمة واللوائح',
      icon: User,
      path: '/digital-assistant/regulations',
      description: 'مساعد في اللوائح والقوانين',
      category: 'مساعدة'
    },
    {
      id: 'tech-support-assistant',
      name: 'مساعد الدعم الفني',
      icon: User,
      path: '/digital-assistant/tech-support',
      description: 'مساعد للمشاكل التقنية',
      category: 'مساع��ة'
    },
    {
      id: 'strategic-planning-assistant',
      name: 'مساعد التخطيط الاستراتيجي',
      icon: User,
      path: '/digital-assistant/strategic-planning',
      description: 'مساعد في التخطيط والاستراتيجية',
      category: 'مساعدة'
    },
    // صفحات أخرى
    {
      id: 'presentation-creator',
      name: 'منشئ العروض',
      icon: FileText,
      path: '/presentation-creator',
      description: 'إنشاء عروض تقديمية احترافية',
      category: 'إبداع'
    },
    {
      id: 'meeting-management',
      name: 'إدارة الاجتماعات',
      icon: Clock,
      path: '/meeting-management',
      description: 'تنظيم وإدارة الاجتماعات',
      category: 'إدارة'
    },
    {
      id: 'committee-management',
      name: 'إدارة اللجان',
      icon: User,
      path: '/committee-management',
      description: 'تنظيم وإدارة اللجان',
      category: 'إدارة'
    },
    {
      id: 'reports',
      name: 'التقارير',
      icon: FileText,
      path: '/reports',
      description: 'إ��شاء وإدارة التقارير',
      category: 'إدارة'
    },
    {
      id: 'profile-settings',
      name: 'إعدادات الملف الشخصي',
      icon: User,
      path: '/profile-settings',
      description: 'إدارة بيانات ملفك الشخصي',
      category: 'إعدادات'
    },
    {
      id: 'security-privacy',
      name: 'الأمان والخصوصية',
      icon: User,
      path: '/security-privacy',
      description: 'إعدادات الأمان والخصوصية',
      category: 'إعدادات'
    },
    {
      id: 'service-evaluation',
      name: 'تقييم الخدمات',
      icon: Star,
      path: '/service-evaluation',
      description: 'تقييم جودة الخدمات المقدمة',
      category: 'تقييم'
    }
  ];

  // الحصول على الخدمات الرئيسية المثبتة
  const getMainServices = () => {
    return allServices.filter(service => pinnedServices.includes(service.id));
  };

  // الحصول على الخدمات الأخرى غير المثبتة وغير المفضلة
  const getOtherServices = () => {
    return allServices.filter(service => 
      !pinnedServices.includes(service.id) && !isFavorite(service.id)
    );
  };

  // تطبيق البحث والفلتر��
  const normalizeArabicText = (text: string) => {
    return text
      .replace(/أ|إ|آ/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ي/g, 'ى')
      .toLowerCase()
      .trim();
  };

  const filterServices = (services: typeof allServices, query: string) => {
    if (!query.trim()) return services;
    
    const normalizedQuery = normalizeArabicText(query);
    return services.filter(service => 
      normalizeArabicText(service.name).includes(normalizedQuery) ||
      normalizeArabicText(service.description).includes(normalizedQuery) ||
      normalizeArabicText(service.category).includes(normalizedQuery)
    );
  };

  const filteredModalServices = filterServices(getOtherServices(), modalSearchQuery);

  if (isCollapsed) {
    return (
      <aside className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-16 bg-bg-sidebar border-l border-border-primary shadow-sm z-30 sidebar-professional theme-transition">
        <div className="p-2 space-y-2">
          {getMainServices().slice(0, 4).map((service) => (
            <Link
              key={service.id}
              to={service.path}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors group relative ${
                location.pathname === service.path
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              title={service.name}
            >
              <service.icon className="h-5 w-5" />
            </Link>
          ))}
          
          <button
            onClick={() => setShowAllServices(true)}
            className="w-12 h-12 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
            title="المزيد من الخدمات"
          >
            <Grid3X3 className="h-5 w-5" />
          </button>
        </div>
      </aside>
    );
  }

  return (
    <>
      {/* الشريط الجانبي الرئيسي */}
      <aside className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-bg-sidebar border-l border-border-primary shadow-sm z-30 overflow-hidden sidebar-professional theme-transition">
        <div className="h-full flex flex-col">
          {/* رأس الشريط الجانبي */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-3">خدمات المكتب</h2>
            
            {/* شريط البحث المحسن */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="البحث الفوري في الخدمات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-10 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              {/* زر مسح البحث */}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 transition-colors"
                  title="مسح البحث"
                >
                  <X className="h-3 w-3 text-gray-500" />
                </button>
              )}
            </div>
          </div>

          {/* محتوى ��لشريط الجانبي */}
          <div className="flex-1 overflow-y-auto p-4">

            {/* نظام التبويبات */}
            <div className="mb-4">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('الرئيسية')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'الرئيسية'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  الرئيسية
                </button>
                <button
                  onClick={() => setActiveTab('المفضلة')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'المفضلة'
                      ? 'bg-white text-yellow-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  المفضلة
                </button>
              </div>
            </div>

            {/* محتوى التبويبات */}
            {activeTab === 'الرئيسية' && (
              <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">الخدمات الرئ��سية</h3>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {getMainServices().length}/5
                </span>
              </div>
              
              <div className="space-y-1">
                {filterServices(getMainServices(), searchQuery).length === 0 ? (
                  <div className="text-center py-8">
                    <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm text-gray-500">لا توجد خدمات مطابقة للبحث</p>
                    <p className="text-xs text-gray-400 mt-1">جرب مصطلحات بحث أخرى</p>
                  </div>
                ) : (
                  filterServices(getMainServices(), searchQuery).map((service) => (
                    <div key={service.id} className="group relative">
                      <Link
                        to={service.path}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                          location.pathname === service.path
                            ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <service.icon className={`h-5 w-5 flex-shrink-0 ${
                          location.pathname === service.path ? 'text-blue-600' : 'text-gray-400'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{service.name}</p>
                          <p className="text-xs text-gray-500 truncate">{service.description}</p>
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              toggleFavorite(service.id);
                            }}
                            className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                              isFavorite(service.id) ? 'text-yellow-500' : 'text-gray-400'
                            }`}
                            title={isFavorite(service.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                          >
                            <Star className="h-3 w-3" fill={isFavorite(service.id) ? 'currentColor' : 'none'} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              togglePinService(service.id);
                            }}
                            className="p-1 rounded hover:bg-gray-200 transition-colors text-blue-500"
                            title="إلغاء التثبيت"
                          >
                            <Pin className="h-3 w-3" />
                          </button>
                        </div>
                      </Link>
                    </div>
                  ))
                )}
              </div>
              </div>
            )}

            {/* تبويب المفضلة */}
            {activeTab === 'المفضلة' && favoriteServices.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">المفضلة</h3>
                <div className="space-y-1">
                  {filterServices(
                    allServices.filter(service => isFavorite(service.id)),
                    searchQuery
                  ).length === 0 ? (
                    <div className="text-center py-8">
                      <Search className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm text-gray-500">لا توجد خدما�� مفضلة مطابقة للبحث</p>
                      <p className="text-xs text-gray-400 mt-1">جرب مصطلحات بحث أخر��</p>
                    </div>
                  ) : (
                    filterServices(
                      allServices.filter(service => isFavorite(service.id)),
                      searchQuery
                    ).map((service) => (
                      <div key={service.id} className="group relative">
                        <Link
                          to={service.path}
                          className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                            location.pathname === service.path
                              ? 'bg-yellow-50 text-yellow-700 border-l-4 border-yellow-500'
                              : 'text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <service.icon className={`h-5 w-5 flex-shrink-0 ${
                            location.pathname === service.path ? 'text-yellow-600' : 'text-gray-400'
                          }`} />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{service.name}</p>
                            <p className="text-xs text-gray-500 truncate">{service.description}</p>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                toggleFavorite(service.id);
                              }}
                              className="p-1 rounded hover:bg-gray-200 transition-colors text-yellow-500"
                              title="إزالة من المفضلة"
                            >
                              <Star className="h-3 w-3" fill="currentColor" />
                            </button>
                            {!pinnedServices.includes(service.id) && (
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  togglePinService(service.id);
                                }}
                                className="p-1 rounded hover:bg-gray-200 transition-colors text-gray-400"
                                title="تثبيت في الرئيسية"
                              >
                                <Pin className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* حالة عدم وجود م��ضلات */}
            {activeTab === 'المفضلة' && favoriteServices.length === 0 && (
              <div className="mb-6 text-center py-8">
                <Star className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-sm font-medium text-gray-500 mb-2">لا توجد خدمات مفضلة</h3>
                <p className="text-xs text-gray-400">اضغط على ⭐ بجانب أي خدمة لإضافتها للمفضلة</p>
              </div>
            )}

            {/* زر عرض جميع الخدمات */}
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowAllServices(true)}
                className="w-full flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
              >
                <Grid3X3 className="h-4 w-4 text-gray-600 group-hover:text-blue-600 ml-2" />
                <span className="text-sm font-medium text-red-600 group-hover:text-red-700 arabic-text font-bold">
                  بقية الخدمات المتوفرة
                </span>
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded-full mr-2">
                  {getOtherServices().length}
                </span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* مودال عرض جميع الخدمات */}
      {showAllServices && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden">
            {/* رأس المودال */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">الخدمات المتوفرة</h2>
                <p className="text-sm text-gray-600 mt-1">اختر من مجموعة شاملة من الخدمات الذكية</p>
              </div>
              <button
                onClick={() => setShowAllServices(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            {/* شريط البحث في المودال */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="البحث في جميع الخدمات..."
                  value={modalSearchQuery}
                  onChange={(e) => setModalSearchQuery(e.target.value)}
                  className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* محتوى المودال */}
            <div className="p-6 overflow-y-auto max-h-96">
              {filteredModalServices.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredModalServices.map((service) => (
                    <div key={service.id} className="group relative">
                      <Link
                        to={service.path}
                        onClick={() => setShowAllServices(false)}
                        className="block p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200 hover:border-blue-300 hover:bg-blue-50"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                            <service.icon className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 mb-1">{service.name}</h3>
                            <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                              {service.category}
                            </span>
                          </div>
                          <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                toggleFavorite(service.id);
                              }}
                              className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                                isFavorite(service.id) ? 'text-yellow-500' : 'text-gray-400'
                              }`}
                              title={isFavorite(service.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                            >
                              <Star className="h-4 w-4" fill={isFavorite(service.id) ? 'currentColor' : 'none'} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                togglePinService(service.id);
                              }}
                              className="p-1 rounded hover:bg-gray-200 transition-colors text-gray-400 hover:text-blue-500"
                              title="تثبيت في الرئيسية"
                            >
                              <Pin className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد نتائج</h3>
                  <p className="text-gray-600">جرب البحث بكلمات مختل��ة</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
