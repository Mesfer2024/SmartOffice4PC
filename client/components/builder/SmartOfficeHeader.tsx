'use client';

import React, { useState, useEffect } from "react";
import {
  Bell, Search, User, Settings, HelpCircle, Globe, LogOut, Brain, ChevronDown,
  Lightbulb, X, Trash2, Sun, Moon
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

interface SmartOfficeHeaderProps {
  title?: string;
  organization?: string;
  department?: string;
  showSearch?: boolean;
  showUserMenu?: boolean;
  theme?: 'light' | 'dark';
}

interface UserData {
  name: string;
  role: string;
}

export const SmartOfficeHeader: React.FC<SmartOfficeHeaderProps> = ({
  title = "المكتب الذكي",
  organization = "المملكة العربية السعودية",
  department = "الإدارة العامة للاتصالات وتقنية المعلومات",
  showSearch = true,
  showUserMenu = true,
  theme = "light",
}) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [language, setLanguage] = useState('ar');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [notificationsList, setNotificationsList] = useState([
    { id: 1, text: 'تم إكمال تحليل النص بنجاح', time: 'منذ 5 دقائق', type: 'success' },
    { id: 2, text: 'تحديث جديد متاح للنظام', time: 'منذ ساعة', type: 'info' },
    { id: 3, text: 'انتهاء صلاحية الجلسة قريباً', time: 'منذ ساعتين', type: 'warning' }
  ]);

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
          const data = await response.json();
          setUser(data);
        }
      } catch (error) {
        console.error('Failed to fetch user data:', error);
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
      console.error('Logout failed:', error);
    }
  };

  const handleProfileClick = () => {
    setUserMenuOpen(false);
    console.log('تم النقر على الملف الشخصي');
    alert('تم تفعيل الملف الشخصي!');
  };

  const handleSettingsClick = () => {
    setUserMenuOpen(false);
    console.log('تم النقر على الإعدادات');
    alert('تم تفعيل الإعدادات!');
  };

  const handleLanguageToggle = () => {
    setLanguage(language === "ar" ? "en" : "ar");
    console.log('تم النقر على تبديل اللغة');
    alert('تم تفعيل تبديل اللغة!');
  };

  const handleDarkModeToggle = () => {
    toggleDarkMode();
    console.log('تم تغيير النمط إلى:', !isDarkMode ? 'غامق' : 'فاتح');
  };

  const clearAllNotifications = () => {
    setNotificationsList([]);
  };

  const removeNotification = (id: number) => {
    setNotificationsList(prev => prev.filter(notification => notification.id !== id));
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
    let hijriDate: string;
    try {
      const hijriOptions: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        calendar: "islamic",
      };
      hijriDate = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", hijriOptions).format(now) + ` ${hijriYear} هـ`;
    } catch {
      hijriDate = `${now.getDate()} محرم ${hijriYear} هـ`;
    }

    return `${hijriDate} | ${gregorianDate} م`;
  };

  return (
    <header className={`${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b shadow-sm sticky top-0 z-40`}>
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo and Organization */}
        <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
          <div className="h-12 w-12 bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-700 rounded-xl flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-center">
              <div className="relative">
                <div className="w-6 h-6 border-2 border-white rounded-sm flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="w-1 h-1 bg-white rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-200"></div>
                    <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-400"></div>
                    <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-600"></div>
                  </div>
                </div>
                <Brain className="h-3 w-3 text-white absolute -top-1 -right-1 opacity-80" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse delay-300 shadow-lg"></div>
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-gradient-to-r from-blue-300 to-cyan-300 rounded-full animate-pulse delay-500 shadow-lg"></div>
            </div>
          </div>
          <div className="text-right">
            <h1 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              {organization}
            </h1>
            <p className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
              {department}
            </p>
          </div>
        </div>

        {/* Center Title */}
        <div className="text-center">
          <h2 className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-gray-900"} mb-1`}>
            {title}
          </h2>
          <p className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
            {getDateString()}
          </p>
        </div>

        {/* Right Section - Search and Actions */}
        <div className="flex items-center gap-3">
          {showSearch && (
            <div className="relative max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="البحث في النظام..."
                className={`w-full pl-4 pr-10 py-2 rounded-xl border focus:ring-2 focus:ring-blue-500/20 transition-colors ${theme === "dark" ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500"}`}
              />
            </div>
          )}

          <button
            onClick={handleLanguageToggle}
            className={`p-3 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200`}
            title="تبديل اللغة"
          >
            <Globe className="h-5 w-5" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={handleDarkModeToggle}
            className={`p-3 rounded-lg transition-all duration-200 ${
              isDarkMode
                ? 'bg-orange-100 hover:bg-orange-200 text-orange-600 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 dark:text-orange-400'
                : 'hover:bg-gray-100 text-gray-700 dark:hover:bg-gray-700 dark:text-gray-300'
            }`}
            title={isDarkMode ? 'التبديل للوضع المضيء' : 'التبديل للوضع المظلم'}
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className={`p-3 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200 relative`}
              title="الإشعارات"
            >
              <Bell className="h-5 w-5" />
              {notificationsList.length > 0 && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{notificationsList.length}</span>
                </div>
              )}
            </button>

            {notificationsOpen && (
              <div className={`absolute left-0 mt-2 w-80 ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-xl shadow-2xl z-50`}>
                <div className={`p-4 border-b ${theme === "dark" ? "border-gray-700" : "border-gray-200"} flex items-center justify-between`}>
                  <h3 className={`font-semibold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>الإشعارات</h3>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {notificationsList.length > 0 && (
                      <button
                        onClick={clearAllNotifications}
                        className={`p-1 rounded-lg ${theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"} transition-colors`}
                        title="مسح جميع الإشعارات"
                      >
                        <Trash2 className={`h-4 w-4 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`} />
                      </button>
                    )}
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      className={`p-1 rounded-lg ${theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-100"} transition-colors`}
                      title="إغلاق"
                    >
                      <X className={`h-4 w-4 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`} />
                    </button>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notificationsList.length === 0 ? (
                    <div className="p-8 text-center">
                      <Bell className={`h-12 w-12 ${theme === "dark" ? "text-gray-500" : "text-gray-300"} mx-auto mb-4`} />
                      <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>لا توجد إشعارات</p>
                    </div>
                  ) : (
                    notificationsList.map(notification => (
                      <div key={notification.id} className={`p-4 ${theme === "dark" ? "hover:bg-gray-700 border-gray-700" : "hover:bg-gray-50 border-gray-200"} border-b last:border-0 group`}>
                        <div className="flex items-start space-x-3 space-x-reverse">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification.type === 'success' ? 'bg-green-500' :
                            notification.type === 'warning' ? 'bg-yellow-500' :
                            'bg-blue-500'
                          }`} />
                          <div className="flex-1">
                            <p className={`text-sm ${theme === "dark" ? "text-gray-200" : "text-gray-900"}`}>{notification.text}</p>
                            <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-500"} mt-1`}>{notification.time}</p>
                          </div>
                          <button
                            onClick={() => removeNotification(notification.id)}
                            className={`p-1 rounded-lg ${theme === "dark" ? "hover:bg-gray-600" : "hover:bg-gray-200"} transition-colors opacity-0 group-hover:opacity-100`}
                            title="حذف الإشعار"
                          >
                            <X className={`h-3 w-3 ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {notificationsList.length > 0 && (
                  <div className={`p-4 border-t ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}>
                    <button className={`w-full text-center text-sm ${theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"} font-medium`}>
                      عرض جميع الإشعارات
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className={`p-3 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200`}
            title="المساعدة"
          >
            <HelpCircle className="h-5 w-5" />
          </button>

          {showUserMenu && (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-white" : "hover:bg-gray-100 text-gray-700"} transition-colors duration-200`}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="text-right">
                  {user ? (
                    <>
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs opacity-75">{user.role === 'ADMIN' ? 'مدير النظام' : 'مستخدم'}</p>
                    </>
                  ) : (
                    <p className="text-sm">جاري التح��يل...</p>
                  )}
                </div>
                <ChevronDown className="h-4 w-4" />
              </button>

              {userMenuOpen && (
                <div className={`absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-56 ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border rounded-lg shadow-lg z-50`}>
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <p className={`text-sm font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                        حسابي
                      </p>
                    </div>
                    <button
                      onClick={handleProfileClick}
                      className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 text-sm w-full ${theme === "dark" ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"} transition-colors duration-200`}
                    >
                      <User className="h-4 w-4" />
                      <span>الملف الشخصي</span>
                    </button>
                    <button
                      onClick={handleSettingsClick}
                      className={`flex items-center space-x-3 space-x-reverse rtl:space-x-reverse px-4 py-2 text-sm w-full ${theme === "dark" ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-100"} transition-colors duration-200`}
                    >
                      <Settings className="h-4 w-4" />
                      <span>الإعدادات</span>
                    </button>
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
          )}
        </div>
      </div>

      {(userMenuOpen || notificationsOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setUserMenuOpen(false);
            setNotificationsOpen(false);
          }}
        />
      )}
    </header>
  );
};
