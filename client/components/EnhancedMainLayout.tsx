import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { 
  FadeIn, SlideIn, ScaleIn, RippleEffect, EnhancedFocus 
} from "./ui/enhanced-animations";
import { PageLoader } from "./ui/loading-states";
import "../styles/enhanced-theme.css";
import {
  Home, FileText, Languages, Mic, Copy, Eye, Edit, Sparkles, FolderOpen,
  Smile, Image, Tag, BarChart3, Settings, Bell, User, LogOut, Sun, Moon,
  Globe, ChevronDown, Menu, X, Brain, Pin, PinOff, Phone, Users, Headphones,
  ChevronLeft, ChevronRight, CheckCircle, FileSearch, Mail, BookOpen,
  HelpCircle, Shield, Bot, Monitor, Search, Zap,
} from "lucide-react";

interface EnhancedMainLayoutProps {
  children: React.ReactNode;
}

interface UserData {
  name: string;
  role: string;
}

const EnhancedMainLayout: React.FC<EnhancedMainLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { language, setLanguage, t } = useLanguage();
  const [user, setUser] = useState<UserData | null>(null);

  // تحميل بيانات المستخ��م
  useEffect(() => {
    const fetchUserData = async () => {
      setIsLoading(true);
      const hostname = window.location.hostname;
      const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';

      try {
        await new Promise(resolve => setTimeout(resolve, 1000)); // محاك��ة التحميل

        if (isDev) {
          setUser({
            name: 'مدير النظام - وضع التطوير',
            role: 'ADMIN'
          });
        } else {
          const response = await fetch('/api/auth/me');
          if (response.ok) {
            const data: UserData = await response.json();
            setUser(data);
          }
        }
      } catch (error) {
        console.error('فشل جلب بيانات المستخدم:', error);
        setUser({
          name: 'مستخدم تج��يبي',
          role: 'USER'
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const handleLogout = async () => {
    const hostname = window.location.hostname;
    const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';

    if (isDev) {
      window.location.reload();
      return;
    }

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (error) {
      console.error('فشل تسجيل ��لخروج:', error);
    }
  };

  const getDateString = () => {
    const now = new Date();
    const gregorianLocale = language === 'ar' ? 'ar-SA' : 'en-US';
    const gregorianOptions: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      year: "numeric",
      calendar: "gregory",
    };
    const gregorianDate = new Intl.DateTimeFormat(gregorianLocale, gregorianOptions).format(now);

    const hijriYear = Math.floor(((now.getFullYear() - 622) * 365.25) / 354.37) + 1;
    const hijriOptions: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "long",
      calendar: "islamic",
    };

    let hijriDate: string;
    try {
      hijriDate = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", hijriOptions).format(now) + ` ${hijriYear} هـ`;
    } catch {
      hijriDate = `${now.getDate()} محرم ${hijriYear} هـ`;
    }

    return `${hijriDate} | ${gregorianDate} م`;
  };

  const serviceGroups = [
    {
      id: "desktop",
      name: "صفحة سطح المكتب",
      icon: Monitor,
      gradient: "from-blue-500 to-cyan-500",
      services: [
        { id: "dashboard-home", name: "نظر�� عامة", path: "/", icon: Eye, color: "text-blue-600" },
        { id: "my-statistics", name: "إحصائياتي", path: "/my-statistics", icon: BarChart3, color: "text-purple-600" },
      ],
    },
    {
      id: "smart-services",
      name: "قائمة الخدمات الذكية",
      icon: Sparkles,
      gradient: "from-purple-500 to-pink-500",
      services: [
        { id: "speech-to-text", name: "تحويل الصوت والفيديو إلى نص", icon: Mic, path: "/speech-to-text", color: "text-green-600" },
        { id: "translation", name: "الترجمة", icon: Languages, path: "/translation", color: "text-orange-600" },
        { id: "grammar-check", name: "المدقق اللغوي والنحوي", icon: FileSearch, path: "/grammar-check", color: "text-indigo-600" },

        { id: "entity-recognition", name: "استخراج الكيانات", icon: Tag, path: "/entity-recognition", color: "text-rose-600" },
        { id: "smart-classification", name: "التصنيف الذكي", icon: FolderOpen, path: "/smart-classification", color: "text-violet-600" },
        { id: "summarization", name: "التلخيص", icon: Copy, path: "/summarization", color: "text-purple-600" },
        { id: "content-generation", name: "توليد المحتوى", icon: Sparkles, path: "/content-generation", color: "text-pink-600" },
        { id: "ocr", name: "التعرف الضوئي على النصوص", icon: Eye, path: "/ocr", color: "text-red-600" },

      ],
    },
    {
      id: "digital-assistant",
      name: "المساعد الر��مي",
      icon: Bot,
      gradient: "from-green-500 to-teal-500",
      services: [
        { id: "hr-assistant", name: "مساعد الموا��د ال����رية", icon: Users, path: "/digital-assistant/hr", color: "text-blue-600" },
        { id: "cybersecurity-assistant", name: "مساعد الأمن الس��براني", icon: Shield, path: "/digital-assistant/cybersecurity", color: "text-red-600" },
        { id: "tech-support-assistant", name: "مساعد الدعم الفني", icon: Headphones, path: "/digital-assistant/tech-support", color: "text-purple-600" },
      ],
    },
  ];

  const toggleGroupCollapse = (groupId: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  if (isLoading) {
    return <PageLoader message="جاري تحميل المكتب الذكي..." />;
  }

  return (
    <div className={`min-h-screen theme-transition ${theme === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-gray-50 to-blue-50"}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* رأس الصفحة المحسن */}
      <FadeIn>
        <header className="navbar-enhanced">
          <div className="flex items-center justify-between px-6 py-4">
            
            {/* الشعار والمنظمة */}
            <SlideIn direction="right" delay={100}>
              <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                <div className="enhanced-card p-3 animate-pulse-glow">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-700 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                    <Brain className="h-6 w-6 text-white animate-float" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-ping"></div>
                  </div>
                </div>
                <div className="text-right">
                  <h1 className={`text-lg font-bold font-arabic ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                    المملكة العربية السعودية
                  </h1>
                  <p className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                    الإدارة العامة للاتصالات وتقنية المعلومات
                  </p>
                </div>
              </div>
            </SlideIn>

            {/* العنوان الوسطي */}
            <ScaleIn delay={200}>
              <div className="text-center">
                <h2 className={`text-3xl font-bold font-arabic ${theme === "dark" ? "text-white" : "text-gray-900"} mb-1`}>
                  المكتب الذكي
                </h2>
                <p className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                  {getDateString()}
                </p>
              </div>
            </ScaleIn>

            {/* شريط البحث والإجر��ءات */}
            <SlideIn direction="left" delay={300}>
              <div className="flex items-center gap-4">
                
                {/* حقل البحث المحسن */}
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="البحث في النظام..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-enhanced w-64"
                  />
                </div>

                {/* أزرار الإجراءات */}
                <EnhancedFocus>
                  <RippleEffect
                    onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                    className="btn-secondary p-3 rounded-xl"
                  >
                    <Globe className="h-5 w-5" />
                  </RippleEffect>
                </EnhancedFocus>

                <EnhancedFocus>
                  <RippleEffect className="btn-secondary p-3 rounded-xl relative">
                    <Bell className="h-5 w-5" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                  </RippleEffect>
                </EnhancedFocus>

                {/* قائمة المستخدم */}
                <div className="relative">
                  <RippleEffect
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 enhanced-card hover:shadow-lg"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-right">
                      {user ? (
                        <>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs opacity-75">{user.role === 'ADMIN' ? 'مدير النظام' : 'مستخدم'}</p>
                        </>
                      ) : (
                        <p className="text-sm">...</p>
                      )}
                    </div>
                    <ChevronDown className="h-4 w-4" />
                  </RippleEffect>

                  {userMenuOpen && (
                    <FadeIn>
                      <div className="absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-64 enhanced-card glass-effect z-50">
                        <div className="py-2">
                          <RippleEffect
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-3 interactive-element"
                          >
                            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                            <span>{theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}</span>
                          </RippleEffect>
                          <hr className="my-2" />
                          <RippleEffect
                            onClick={handleLogout}
                            className="flex items-center space-x-3 space-x-reverse px-4 py-3 text-red-600 interactive-element"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>تسجيل الخروج</span>
                          </RippleEffect>
                        </div>
                      </div>
                    </FadeIn>
                  )}
                </div>
              </div>
            </SlideIn>
          </div>
        </header>
      </FadeIn>

      <div className="flex">
        
        {/* الشريط الجانبي ا��محسن */}
        <FadeIn delay={400}>
          <aside className={`sidebar-enhanced ${!sidebarOpen ? "w-16" : "w-80"} min-h-screen transition-all duration-500 ease-in-out`}>
            
            {/* رأس الشريط الجانبي */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              {sidebarOpen && (
                <SlideIn direction="right" delay={500}>
                  <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg animate-float">
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold font-arabic ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                        المكتب الذكي
                      </h3>
                    </div>
                  </div>
                </SlideIn>
              )}
              <RippleEffect
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg interactive-element"
              >
                {sidebarOpen ? <Pin className="h-5 w-5 icon-float" /> : <PinOff className="h-5 w-5 icon-float" />}
              </RippleEffect>
            </div>

            {/* التنقل */}
            <nav className="px-2 pb-4 space-y-2">
              {serviceGroups.map((group, groupIndex) => {
                const isGroupCollapsed = collapsedGroups[group.id];
                return (
                  <FadeIn key={group.id} delay={600 + groupIndex * 100}>
                    <div className="mb-2">
                      {sidebarOpen ? (
                        <RippleEffect
                          onClick={() => toggleGroupCollapse(group.id)}
                          className={`w-full flex items-center justify-between px-4 py-4 mb-4 rounded-xl enhanced-card bg-gradient-to-r ${group.gradient} text-white hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300`}
                        >
                          <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                            <div className="p-2 rounded-lg bg-white/20 backdrop-blur-sm">
                              <group.icon className="h-6 w-6" />
                            </div>
                            <span className="font-bold text-base font-arabic">{group.name}</span>
                          </div>
                          <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isGroupCollapsed ? "rotate-0" : "rotate-90"}`} />
                        </RippleEffect>
                      ) : (
                        <div className={`px-3 py-3 mb-3 rounded-xl enhanced-card bg-gradient-to-r ${group.gradient} text-white`}>
                          <group.icon className="h-6 w-6 mx-auto" />
                        </div>
                      )}

                      {!isGroupCollapsed && (
                        <div className="space-y-1">
                          {group.services.map((service, serviceIndex) => {
                            const isActive = location.pathname === service.path;
                            return (
                              <SlideIn key={service.id} direction="right" delay={700 + serviceIndex * 50}>
                                <Link
                                  to={service.path}
                                  className={`relative flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 group ${
                                    isActive
                                      ? "enhanced-card bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                                      : "enhanced-card hover:shadow-md"
                                  } ${sidebarOpen ? "mr-4 rtl:ml-4 rtl:mr-0" : ""}`}
                                >
                                  <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                                    <service.icon className={`h-5 w-5 icon-float ${isActive ? "text-white" : service.color}`} />
                                    {sidebarOpen && (
                                      <span className="font-medium text-sm font-arabic">
                                        {service.name}
                                      </span>
                                    )}
                                  </div>
                                  {isActive && sidebarOpen && (
                                    <ChevronLeft className="h-5 w-5 text-white animate-pulse" />
                                  )}
                                  {isActive && (
                                    <div className="absolute right-0 rtl:left-0 rtl:right-auto top-0 bottom-0 w-1 bg-yellow-400 rounded-l-full rtl:rounded-r-full rtl:rounded-l-none animate-pulse-glow"></div>
                                  )}
                                </Link>
                              </SlideIn>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </FadeIn>
                );
              })}
            </nav>
          </aside>
        </FadeIn>

        {/* المحتوى الرئيسي */}
        <main className={`flex-1 ${theme === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-gray-50 to-blue-50"} transition-all duration-300`}>
          <FadeIn delay={800}>
            <div className="p-6">
              {children}
            </div>
          </FadeIn>

          {/* تذييل محسن */}
          <FadeIn delay={1000}>
            <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <p className={`text-sm font-arabic ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                  جميع الحقوق مح��وظة للإدارة العامة للاتصالات ��تقنية المعلومات - ٢٠٢٥م
                </p>
              </div>
            </footer>
          </FadeIn>
        </main>
      </div>

      {/* خلفية متحركة */}
      {/* <AnimatedBackground /> */}

      {/* إغلاق قائمة المست��دم عند النقر خارجها */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default EnhancedMainLayout;
