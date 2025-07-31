'use client';

import React, { useState, useEffect, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { 
  Brain, Pin, PinOff, Home, ChevronDown, ChevronRight, ChevronLeft,
  User, LogOut, Globe, Sun, Moon, Bell, Mail, BarChart3
} from "lucide-react";

interface SmartOfficeLayoutProps {
  children?: ReactNode;
  title?: string;
  subtitle?: string;
  logoUrl?: string;
  theme?: 'light' | 'dark';
  sidebarOpen?: boolean;
}

interface UserData {
  name: string;
  role: string;
}

export const SmartOfficeLayout: React.FC<SmartOfficeLayoutProps> = ({
  children,
  title = "المكتب الذكي",
  subtitle = "الإدارة العامة ��لاتصالات وتقنية المعلومات",
  logoUrl,
  theme = "light",
  sidebarOpen: initialSidebarOpen = true,
}) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(initialSidebarOpen);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(theme);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [user, setUser] = useState<UserData | null>(null);
  const [language, setLanguage] = useState('ar');

  useEffect(() => {
    const fetchUserData = async () => {
      const hostname = window.location.hostname;
      const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';

      if (isDev) {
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
        }
      } catch (error) {
        console.error('فشل جلب بيانات المستخدم:', error);
        setUser({
          name: 'مستخدم تجريبي',
          role: 'USER'
        });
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
      console.error('فشل تسجيل الخروج:', error);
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
      icon: Home,
      services: [
        { id: "dashboard-home", name: "نظرة عامة", path: "/", icon: BarChart3, color: "text-blue-600" },
        { id: "my-statistics", name: "إحصائياتي", path: "/my-statistics", icon: BarChart3, color: "text-purple-600" },
      ],
    },
    // Add more service groups as needed
  ];

  const toggleGroupCollapse = (groupId: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const themes = [
    { id: "light", name: "مظهر نهاري", class: "bg-yellow-50" },
    { id: "dark", name: "مظهر ليلي", class: "bg-gray-800" },
  ];

  const userMenuItems = [
    { id: "statistics", name: "الإحصائيات", icon: BarChart3 },
    { id: "email", name: "البريد الإلكتروني", icon: Mail },
  ];

  return (
    <div
      className={`min-h-screen ${currentTheme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <header
        className={`${currentTheme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b shadow-sm`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo and Organization */}
          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
            <div className="h-12 w-12 bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-700 rounded-xl flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
              <div className="relative flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse shadow-lg"></div>
              </div>
            </div>
            <div className="text-right">
              <h1 className={`text-lg font-bold ${currentTheme === "dark" ? "text-white" : "text-gray-900"}`}>
                المملكة العربية السعودية
              </h1>
              <p className={`text-sm ${currentTheme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                {subtitle}
              </p>
            </div>
          </div>

          {/* Center Title */}
          <div className="text-center">
            <h2 className={`text-2xl font-bold ${currentTheme === "dark" ? "text-white" : "text-gray-900"} mb-1`}>
              {title}
            </h2>
            <p className={`text-sm ${currentTheme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
              {getDateString()}
            </p>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 rounded-lg ${currentTheme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200`}
              >
                <User className="h-8 w-8" />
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
              </button>

              {userMenuOpen && (
                <div className={`absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-64 ${currentTheme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-lg shadow-lg z-50`}>
                  <div className="py-2">
                    <div className="px-4 py-2">
                      <p className={`text-sm font-medium ${currentTheme === "dark" ? "text-gray-300" : "text-gray-700"} mb-2`}>
                        المظهر
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {themes.map((themeOption) => (
                          <button
                            key={themeOption.id}
                            onClick={() => setCurrentTheme(themeOption.id as 'light' | 'dark')}
                            className={`px-3 py-2 text-xs rounded-md ${currentTheme === themeOption.id ? "bg-blue-600 text-white" : currentTheme === "dark" ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-100 text-gray-700 hover:bg-gray-200"} transition-colors duration-200`}
                          >
                            {themeOption.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <hr className={`my-2 ${currentTheme === "dark" ? "border-gray-700" : "border-gray-200"}`} />

                    <button
                      onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                      className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 text-sm w-full ${currentTheme === "dark" ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"} transition-colors duration-200`}
                    >
                      <Globe className="h-4 w-4" />
                      <span>تبديل اللغة</span>
                    </button>

                    <hr className={`my-2 ${currentTheme === "dark" ? "border-gray-700" : "border-gray-200"}`} />

                    <button
                      onClick={handleLogout}
                      className={`flex items-center space-x-3 space-x-reverse px-4 py-2 text-sm w-full ${currentTheme === "dark" ? "text-red-400 hover:bg-gray-700" : "text-red-600 hover:bg-gray-100"} transition-colors duration-200`}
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
        {/* Sidebar */}
        <aside className={`${!sidebarOpen ? "w-16" : "w-80"} ${currentTheme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} min-h-screen border-r transition-all duration-300`}>
          <div className="flex items-center justify-between p-4">
            {sidebarOpen && (
              <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg">
                  <Brain className="h-6 w-6 text-white relative z-10" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${currentTheme === "dark" ? "text-white" : "text-gray-900"}`}>
                    {title}
                  </h3>
                </div>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg ${currentTheme === "dark" ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-100 text-gray-600"} transition-colors duration-200`}
            >
              {sidebarOpen ? <Pin className="h-5 w-5" /> : <PinOff className="h-5 w-5" />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="px-2 pb-4">
            {serviceGroups.map((group) => {
              const isGroupCollapsed = collapsedGroups[group.id];
              return (
                <div key={group.id} className="mb-2">
                  {sidebarOpen ? (
                    <button
                      onClick={() => toggleGroupCollapse(group.id)}
                      className={`w-full flex items-center justify-between px-4 py-4 mb-4 rounded-xl transition-all duration-300 ${currentTheme === "dark" ? "text-white hover:bg-gray-700 bg-gray-800 border border-gray-600" : "text-gray-800 hover:bg-gray-200 bg-gray-100 border border-gray-200"} font-bold shadow-lg hover:shadow-xl`}
                    >
                      <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                        <group.icon className={`h-6 w-6 ${currentTheme === "dark" ? "text-blue-400" : "text-blue-600"}`} />
                        <span className="font-bold text-base">{group.name}</span>
                      </div>
                      <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${isGroupCollapsed ? "rotate-0" : "rotate-90"}`} />
                    </button>
                  ) : (
                    <div className={`px-3 py-3 mb-3 rounded-xl border ${currentTheme === "dark" ? "text-blue-400 bg-gray-800 border-gray-600" : "text-blue-600 bg-blue-50 border-blue-200"}`}>
                      <group.icon className="h-6 w-6 mx-auto" />
                    </div>
                  )}

                  {!isGroupCollapsed && (
                    <div className="space-y-1">
                      {group.services.map((service) => (
                        <a
                          key={service.id}
                          href={service.path}
                          className={`relative flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${currentTheme === "dark" ? "text-gray-200 hover:bg-gray-700 hover:text-white" : "text-gray-800 hover:bg-gray-200 hover:shadow-md"} ${sidebarOpen ? "mr-4 rtl:ml-4 rtl:mr-0" : ""}`}
                        >
                          <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                            <service.icon className={`h-5 w-5 ${service.color}`} />
                            {sidebarOpen && (
                              <span className="font-medium text-sm">{service.name}</span>
                            )}
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 ${currentTheme === "dark" ? "bg-gray-900" : "bg-gray-50"} p-6`}>
          {children}
          
          <footer className={`mt-12 pt-8 border-t ${currentTheme === "dark" ? "border-gray-700" : "border-gray-200"}`}>
            <div className="text-center">
              <p className={`text-sm ${currentTheme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                جميع الحقوق محفوظة للإدارة العامة للاتصالات وتقنية المعلومات - ٢٠٢٥م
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
