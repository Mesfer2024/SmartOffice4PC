import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import "../styles/layout-spacing.css";
import "../styles/fix-flickering.css";
import {
  Home, FileText, Languages, Mic, Copy, Eye, Edit, Sparkles, FolderOpen,
  Smile, Image, Tag, BarChart3, Settings, Bell, User, LogOut, Sun, Moon,
  Globe, ChevronDown, Menu, X, Brain, Pin, PinOff, Phone, Users, Headphones,
  ChevronLeft, ChevronRight, CheckCircle, FileSearch, Mail, BookOpen,
  HelpCircle, Shield, Bot, Monitor,
} from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

interface UserData {
  name: string;
  role: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const { language, setLanguage, t } = useLanguage();
  const [user, setUser] = useState<UserData | null>(null);



  useEffect(() => {
    const fetchUserData = async () => {
      // Check if we're in development mode
      const hostname = window.location.hostname;
      const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';

      if (isDev) {
        // Set mock user data for development
        console.log('🚀 MainLayout: Using mock user data for development');
        setUser({
          name: 'مدير النظام - وضع التطوير',
          role: 'ADMIN'
        });
        return;
      }

      try {
        const response = await fetch('/api/auth/me');
        if (response.ok) {
          const data: UserData = await response.json();
          setUser(data);
        } else {
          window.location.href = '/';
        }
      } catch (error) {
        console.error('فشل جلب بيانات المست��دم:', error);
        // In development, don't redirect on error
        if (isDev) {
          setUser({
            name: 'مستخ��م تجريبي',
            role: 'USER'
          });
        }
      }
    };
    fetchUserData();
  }, []);

  const handleLogout = useCallback(async () => {
    const hostname = window.location.hostname;
    const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';

    if (isDev) {
      console.log('🚀 MainLayout: Mock logout in development mode');
      window.location.reload();
      return;
    }

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (error) {
      console.error('فشل تسجيل الخروج:', error);
    }
  }, []);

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

  const desktopGroup = {
    id: "desktop",
    name: "صفحة سطح المكتب",
    icon: Monitor,
    services: [
      {
        id: "dashboard-home",
        name: "نظرة عامة",
        path: "/",
        icon: Eye,
        color: "text-blue-600",
      },
      {
        id: "my-statistics",
        name: "إحصائياتي",
        path: "/my-statistics",
        icon: BarChart3,
        color: "text-purple-600",
      },
    ],
  };

  const smartServicesGroup = {
    id: "smart-services",
    name: "قائمة الخدمات الذكية",
    icon: Sparkles,
    services: [
      {
        id: "speech-to-text",
        name: "تحويل الصوت والفيديو إلى نص",
        icon: Mic,
        path: "/speech-to-text",
        color: "text-green-600",
      },
      {
        id: "translation",
        name: "الترجمة",
        icon: Languages,
        path: "/translation",
        color: "text-orange-600",
      },
      {
        id: "grammar-check",
        name: "المدقق اللغوي والنحوي",
        icon: FileSearch,
        path: "/grammar-check",
        color: "text-indigo-600",
      },

      {
        id: "entity-recognition",
        name: "استخراج الكيانات",
        icon: Tag,
        path: "/entity-recognition",
        color: "text-rose-600",
      },
      {
        id: "smart-classification",
        name: "التصنيف الذكي",
        icon: FolderOpen,
        path: "/smart-classification",
        color: "text-violet-600",
      },
      {
        id: "summarization",
        name: "التلخيص",
        icon: Copy,
        path: "/summarization",
        color: "text-purple-600",
      },
      {
        id: "content-generation",
        name: "توليد المحتوى",
        icon: Sparkles,
        path: "/content-generation",
        color: "text-pink-600",
      },
      {
        id: "ocr",
        name: "التعرف الضوئي على النصوص",
        icon: Eye,
        path: "/ocr",
        color: "text-red-600",
      },
      {



      },
      {
        id: "presentation-creator",
        name: "إنشاء عروض تقديمية",
        icon: FileText,
        path: "/presentation-creator",
        color: "text-blue-600",
      },
      {
        id: "meeting-management",
        name: "إدارة الاجتماعات",
        icon: Users,
        path: "/meeting-management",
        color: "text-violet-600",
      },
      {
        id: "committee-management",
        name: "إدارة اللجان",
        icon: Users,
        path: "/committee-management",
        color: "text-indigo-600",
      },
    ],
  };

  const digitalAssistantGroup = {
    id: "digital-assistant",
    name: "المساعد الرقمي",
    icon: Bot,
    services: [
      {
        id: "hr-assistant",
        name: "مساعد ال��وارد البشرية",
        icon: Users,
        path: "/digital-assistant/hr",
        color: "text-blue-600",
      },
      {
        id: "cybersecurity-assistant",
        name: "مساعد الأمن السيبراني",
        icon: Shield,
        path: "/digital-assistant/cybersecurity",
        color: "text-red-600",
      },
      {
        id: "regulations-assistant",
        name: "مساعد التعاميم والتعليمات",
        icon: FileText,
        path: "/digital-assistant/regulations",
        color: "text-green-600",
      },
      {
        id: "tech-support-assistant",
        name: "مساعد الدعم الفني",
        icon: Headphones,
        path: "/digital-assistant/tech-support",
        color: "text-purple-600",
      },
      {
        id: "strategic-planning-assistant",
        name: "مساعد التخطيط الاستراتيجي",
        icon: BarChart3,
        path: "/digital-assistant/strategic-planning",
        color: "text-indigo-600",
      },
    ],
  };

  const serviceGroups = [
    desktopGroup,
    smartServicesGroup,
    digitalAssistantGroup,
    {
      id: "analytics-reports",
      name: "التحليلات والتقارير",
      icon: BarChart3,
      services: [
        {
          id: "reports",
          name: "التقارير والإحصائيات",
          icon: FileText,
          path: "/reports",
          color: "text-blue-600",
          description: "ت��مل تقارير استخدام الخدمات، الأداء، إلخ",
        },
        {
          id: "system-monitoring",
          name: "مراقبة النظام",
          icon: CheckCircle,
          path: "/analytics",
          color: "text-rose-600",
          description: "تشمل تقييم الخدمات، وسجل النشاطات",
        },
      ],
    },
    {
      id: "administration",
      name: "الإدارة والتحكم",
      icon: Settings,
      services: [
        {
          id: "user-management",
          name: "إدارة المستخدمين",
          icon: Users,
          path: "/user-management",
          color: "text-purple-600",
          description: "إدارة المستخدمين والأدوار والصلاحيات",
        },
        {
          id: "system-settings",
          name: "إعدادات النظام",
          icon: Settings,
          path: "/settings",
          color: "text-gray-600",
          description: "إعدادات النظام العامة وا��تكوين",
        },
      ],
    },
    {
      id: "account-settings",
      name: "إعدادات الحساب",
      icon: User,
      services: [
        {
          id: "profile-settings",
          name: "إعدادات الملف الشخصي",
          icon: User,
          path: "/profile-settings",
          color: "text-green-600",
        },
        {
          id: "security-privacy",
          name: "الأمان والخصوصية",
          icon: Shield,
          path: "/security-privacy",
          color: "text-red-600",
        },
        {
          id: "interface-customization",
          name: "تخصيص الواجهة",
          icon: Settings,
          path: "/interface-customization",
          color: "text-indigo-600",
        },
      ],
    },
    {
      id: "help-support",
      name: "المساعدة والدعم",
      icon: HelpCircle,
      services: [
        {
          id: "faq",
          name: "الأسئلة الشائعة",
          icon: HelpCircle,
          path: "/faq",
          color: "text-blue-600",
        },
        {
          id: "technical-support",
          name: "الدعم الفني",
          icon: Headphones,
          path: "/support",
          color: "text-orange-600",
        },
        {
          id: "user-guide",
          name: "دليل المستخدم",
          icon: BookOpen,
          path: "/user-guide",
          color: "text-green-600",
        },
      ],
    },
  ];

  const toggleGroupCollapse = useCallback((groupId: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  }, []);

  const themes = [
    { id: "day", name: "مظهر نهاري", class: "bg-yellow-50" },
    { id: "night", name: "مظهر ليلي", class: "bg-gray-800" },
  ];

  const userMenuItems = [
    { id: "statistics", name: "الإحصائيات", icon: BarChart3 },
    { id: "email", name: "البريد الإلكتروني", icon: Mail },
  ];

  return (
    <div
      className={`min-h-screen main-layout no-flicker smooth-transition ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <header
        className={`${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b shadow-sm`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
            <div className="h-12 w-12 bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-700 rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              <div className="relative flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
              </div>
            </div>
            <div className="text-right">
              <h1
                className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}
              >
                المملكة العربية السعودية
              </h1>
              <p
                className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}
              >
                الإدارة العامة للاتصالات وتقنية المعلومات
              </p>
            </div>
          </div>

          <div className="text-center">
            <h2
              className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"} mb-1`}
            >
              المكتب الذكي
            </h2>
            <p
              className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}
            >
              {getDateString()}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/homepage"
              className={`p-3 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200 group`}
              title="الصفحة الرئيسية"
            >
              <Home className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
            </Link>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200`}
              >
                <User className="h-8 w-8" />
                <div className="text-right">
                  {user ? (
                    <>
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs opacity-75">{user.role === 'ADMIN' ? 'مدير النظام' : 'مست��دم'}</p>
                    </>
                  ) : (
                    <p className="text-sm">...</p>
                  )}
                </div>
                <ChevronDown className="h-4 w-4" />
              </button>

              {userMenuOpen && (
                <div
                  className={`absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-64 ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-lg shadow-lg z-50`}
                >
                  <div className="py-2">
                    <div className="px-4 py-2">
                      <p
                        className={`text-sm font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-700"} mb-2`}
                      >
                        المظهر
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {themes.map((themeOption) => (
                          <button
                            key={themeOption.id}
                            onClick={() => setTheme(themeOption.id)}
                            className={`px-3 py-2 text-xs rounded-md ${theme === themeOption.id ? "bg-blue-600 text-white" : theme === "dark" ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-100 text-gray-700 hover:bg-gray-200"} transition-colors duration-200`}
                          >
                            {themeOption.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <hr
                      className={`my-2 ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
                    />

                    {userMenuItems.map((item) => (
                      <Link
                        key={item.id}
                        to={`/${item.id}`}
                        className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 text-sm ${theme === "dark" ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"} transition-colors duration-200`}
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    ))}

                    <hr
                      className={`my-2 ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
                    />

                    <button
                      onClick={() => {
                        const newLang = language === "ar" ? "en" : "ar";
                        setLanguage(newLang);
                      }}
                      className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 text-sm w-full ${theme === "dark" ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"} transition-colors duration-200`}
                    >
                      <Globe className="h-4 w-4" />
                      <span>{t("language_toggle")}</span>
                    </button>

                    <hr
                      className={`my-2 ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
                    />

                    <button
                      onClick={handleLogout}
                      className={`flex items-center space-x-3 space-x-reverse px-4 py-2 text-sm w-full ${theme === "dark" ? "text-red-400 hover:bg-gray-700" : "text-red-600 hover:bg-gray-100"} transition-colors duration-200`}
                    >
                      <LogOut className="h-4 w-4" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`main-sidebar stable-element smooth-transition ${!sidebarOpen ? "collapsed" : ""} ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} min-h-screen`}
        >
          <div className="flex items-center justify-between p-4">
            {sidebarOpen && (
              <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3
                    className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}
                  >
                    المكتب الذكي
                  </h3>
                </div>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-100 text-gray-600"} transition-colors duration-200`}
            >
              {sidebarOpen ? (
                <Pin className="h-5 w-5" />
              ) : (
                <PinOff className="h-5 w-5" />
              )}
            </button>
          </div>

          <nav className="px-2 pb-4">
            {serviceGroups.map((group, groupIndex) => {
              const isGroupCollapsed = collapsedGroups[group.id];
              return (
                <div key={group.id} className="mb-2">
                  {sidebarOpen ? (
                    <button
                      onClick={() => toggleGroupCollapse(group.id)}
                      className={`w-full flex items-center justify-between px-4 py-4 mb-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
                        theme === "dark"
                          ? "text-white hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 bg-gradient-to-r from-gray-800 to-gray-750 border border-gray-600"
                          : "text-gray-800 hover:bg-gradient-to-r hover:from-gray-200 hover:to-gray-100 bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 hover:border-gray-300"
                      } font-bold shadow-lg hover:shadow-xl`}
                    >
                      <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                        <div
                          className={`p-2 rounded-lg ${
                            theme === "dark"
                              ? "bg-blue-600/20 border border-blue-500/30"
                              : "bg-blue-50 border border-blue-200"
                          }`}
                        >
                          <group.icon
                            className={`h-6 w-6 ${
                              theme === "dark"
                                ? "text-blue-400"
                                : "text-blue-600"
                            }`}
                          />
                        </div>
                        <span className="font-bold text-base uppercase tracking-wider leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
                          {group.name}
                        </span>
                      </div>
                      <div
                        className={`p-1.5 rounded-full ${
                          theme === "dark"
                            ? "bg-gray-700 border border-gray-600"
                            : "bg-white border border-gray-300"
                        } transition-transform duration-200 ${isGroupCollapsed ? "rotate-0" : "rotate-90"}`}
                      >
                        <ChevronRight
                          className={`h-4 w-4 ${
                            theme === "dark"
                              ? "text-gray-300"
                              : "text-gray-600"
                          }`}
                        />
                      </div>
                    </button>
                  ) : (
                    <div
                      className={`px-3 py-3 mb-3 rounded-xl border transition-all duration-200 ${
                        theme === "dark"
                          ? "text-blue-400 bg-gray-800 border-gray-600"
                          : "text-blue-600 bg-blue-50 border-blue-200"
                      }`}
                    >
                      <group.icon className="h-6 w-6 mx-auto" />
                    </div>
                  )}

                  {!isGroupCollapsed && (
                    <div className="space-y-1">
                      {group.services.map((service) => {
                        const isActive = location.pathname === service.path;
                        return (
                          <Link
                            key={service.id}
                            to={service.path}
                            className={`relative flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                              isActive
                                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg border border-blue-500"
                                : theme === "dark"
                                  ? "text-gray-200 hover:bg-gray-700 hover:text-white"
                                  : "text-gray-800 hover:bg-gray-200 hover:shadow-md"
                            } ${sidebarOpen ? "mr-4 rtl:ml-4 rtl:mr-0" : ""}`}
                          >
                            <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                              <service.icon
                                className={`h-5 w-5 ${isActive ? "text-white" : service.color}`}
                              />
                              {sidebarOpen && (
                                <span className="font-medium text-sm">
                                  {service.name}
                                </span>
                              )}
                            </div>
                            {isActive && sidebarOpen && (
                              <ChevronLeft className="h-5 w-5 text-white" />
                            )}
                            {isActive && (
                              <div className="absolute right-0 rtl:left-0 rtl:right-auto top-0 bottom-0 w-1 bg-yellow-400 rounded-l-full rtl:rounded-r-full rtl:rounded-l-none"></div>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  {groupIndex < serviceGroups.length - 1 && sidebarOpen && (
                    <div className="mx-2 my-6 relative">
                      <div
                        className={`h-px ${theme === "dark" ? "bg-gradient-to-r from-transparent via-gray-600 to-transparent" : "bg-gradient-to-r from-transparent via-gray-400 to-transparent"} shadow-sm`}
                      ></div>
                      <div
                        className={`absolute inset-x-0 -top-0.5 h-0.5 ${theme === "dark" ? "bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" : "bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"} blur-sm`}
                      ></div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        <main
          className={`main-content-container ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"} ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}
        >
          <div className="page-content-wrapper">{children}</div>

          <footer
            className={`mt-12 pt-8 border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}
          >
            <div className="text-center">
              <p
                className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}
              >
                جميع الحقوق محفوظة للإد��رة العامة للاتصالات وتقنية المعلومات -
                ٢٠٢٥م
              </p>
            </div>
          </footer>
        </main>
      </div>

      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default MainLayout;
