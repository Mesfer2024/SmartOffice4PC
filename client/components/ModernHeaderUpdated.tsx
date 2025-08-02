// رأس الصفحة المحدث - نسخة جديدة - محدث 2024.03.15.14:30
import React, { useState, useEffect } from 'react';
import {
  Bell, Search, Globe, User, Settings, LogOut, Menu, Brain,
  Lightbulb, X, Trash2, Sun, Moon
} from 'lucide-react';

interface ModernHeaderUpdatedProps {
  onMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

export const ModernHeaderUpdated: React.FC<ModernHeaderUpdatedProps> = ({ onMenuToggle, sidebarCollapsed }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [notificationsList, setNotificationsList] = useState([
    { id: 1, text: 'تم إكمال تحليل النص بنجاح', time: 'منذ 5 دقائق', type: 'success' },
    { id: 2, text: 'تحديث جديد متاح للنظام', time: 'منذ ساعة', type: 'info' },
    { id: 3, text: 'انتهاء صلاحية الجلسة قريباً', time: 'منذ ساعتين', type: 'warning' }
  ]);

  useEffect(() => {
    const updateDate = () => {
      setCurrentDate(new Date());
    };

    updateDate();
    const interval = setInterval(updateDate, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleClearNotifications = () => {
    setNotificationsList([]);
    alert('تم مسح جميع الإشعارات');
  };

  const handleDeleteNotification = (id: number) => {
    setNotificationsList(prev => prev.filter(notif => notif.id !== id));
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(date);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  return (
    <>
      {/* Header الرئيسي */}
      <header className={`fixed top-0 left-0 right-0 backdrop-blur-lg shadow-sm border-b z-50 transition-colors duration-200 ${
        isDarkMode
          ? 'bg-gray-900/95 border-gray-700'
          : 'bg-white/95 border-gray-100'
      }`} dir="rtl">
        <div className="flex items-center justify-between h-16 px-4">
          {/* الجانب الأيمن - القائمة والشعار */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuToggle}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-gray-700 text-gray-300'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              aria-label="تبديل القائمة الجانبية"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div className="hidden md:block">
                <h2 className={`text-lg font-bold transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>المكتب الذكي</h2>
                <div className={`text-sm transition-colors ${
                  isDarkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="font-medium">{formatDate(currentDate)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* الجانب الأيسر - الأدوات والإعدادات */}
          <div className="flex items-center gap-3">


            {/* تبديل اللغة */}
            <button
              className={`p-2 rounded-lg transition-colors relative group ${
                isDarkMode
                  ? 'hover:bg-gray-700 text-gray-300'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title="تغيير اللغة"
            >
              <Globe className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full h-3 w-3 flex items-center justify-center">AR</span>
            </button>

            {/* تبديل الوضع المظلم/المضيء */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isDarkMode
                  ? 'bg-yellow-100 hover:bg-yellow-200 text-yellow-600'
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
              title={isDarkMode ? 'التبديل للوضع المضيء' : 'التبديل للوضع المظلم'}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-yellow-600" />
              ) : (
                <Moon className="h-5 w-5 text-gray-600" />
              )}
            </button>

            {/* الإشعارات */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className={`p-2 rounded-lg transition-colors relative ${
                  isDarkMode
                    ? 'hover:bg-gray-700 text-gray-300'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                title="الإشعارات"
              >
                <Bell className="h-5 w-5" />
                {notificationsList.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notificationsList.length}
                  </span>
                )}
              </button>

              {/* قائمة الإشعارات */}
              {notificationsOpen && (
                <div className={`absolute top-full left-0 mt-2 w-80 rounded-lg shadow-lg border z-50 transition-colors ${
                  isDarkMode
                    ? 'bg-gray-800 border-gray-600'
                    : 'bg-white border-gray-200'
                }`}>
                  <div className={`p-4 border-b transition-colors ${
                    isDarkMode ? 'border-gray-600' : 'border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`font-semibold transition-colors ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>الإشعارات</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={handleClearNotifications}
                          className={`p-1 rounded transition-colors ${
                            isDarkMode
                              ? 'hover:bg-gray-700 text-gray-400'
                              : 'hover:bg-gray-100 text-gray-500'
                          }`}
                          title="مسح جميع الإشعارات"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setNotificationsOpen(false)}
                          className={`p-1 rounded transition-colors ${
                            isDarkMode
                              ? 'hover:bg-gray-700 text-gray-400'
                              : 'hover:bg-gray-100 text-gray-500'
                          }`}
                          title="إغلاق"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notificationsList.length > 0 ? (
                      notificationsList.map((notification) => (
                        <div key={notification.id} className={`p-3 border-b transition-colors group ${
                          isDarkMode
                            ? 'border-gray-700 hover:bg-gray-700'
                            : 'border-gray-100 hover:bg-gray-50'
                        }`}>
                          <div className="flex items-start gap-3">
                            <span className="text-lg flex-shrink-0">
                              {getNotificationIcon(notification.type)}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm transition-colors ${
                                isDarkMode ? 'text-gray-100' : 'text-gray-900'
                              }`}>{notification.text}</p>
                              <p className={`text-xs mt-1 transition-colors ${
                                isDarkMode ? 'text-gray-400' : 'text-gray-500'
                              }`}>{notification.time}</p>
                            </div>
                            <button
                              onClick={() => handleDeleteNotification(notification.id)}
                              className={`p-1 rounded transition-colors opacity-0 group-hover:opacity-100 ${
                                isDarkMode
                                  ? 'hover:bg-gray-600 text-gray-400'
                                  : 'hover:bg-gray-200 text-gray-400'
                              }`}
                              title="حذف"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className={`p-6 text-center transition-colors ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        <Bell className={`h-8 w-8 mx-auto mb-2 transition-colors ${
                          isDarkMode ? 'text-gray-600' : 'text-gray-300'
                        }`} />
                        <p>لا توجد إشعارات جديدة</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* قائمة المستخدم */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'hover:bg-gray-700'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-blue-600" />
                </div>
                <div className="hidden md:block text-right">
                  <p className={`text-sm font-medium transition-colors ${
                    isDarkMode ? 'text-gray-100' : 'text-gray-900'
                  }`}>مدير النظام</p>
                  <p className={`text-xs transition-colors ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>متصل الآن</p>
                </div>
              </button>

              {/* قائمة المستخدم المنسدلة */}
              {userMenuOpen && (
                <div className={`absolute top-full left-0 mt-2 w-48 rounded-lg shadow-lg border z-50 transition-colors ${
                  isDarkMode
                    ? 'bg-gray-800 border-gray-600'
                    : 'bg-white border-gray-200'
                }`}>
                  <div className="p-2">
                    <button className={`w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-right ${
                      isDarkMode
                        ? 'hover:bg-gray-700 text-gray-300'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}>
                      <User className={`h-4 w-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                      <span className="text-sm">الملف الشخصي</span>
                    </button>
                    <button className={`w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-right ${
                      isDarkMode
                        ? 'hover:bg-gray-700 text-gray-300'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}>
                      <Settings className={`h-4 w-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                      <span className="text-sm">الإعدادات</span>
                    </button>
                    <hr className={`my-2 ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`} />
                    <button className={`w-full flex items-center gap-2 p-2 rounded-lg transition-colors text-right ${
                      isDarkMode
                        ? 'hover:bg-red-900/50 text-red-400'
                        : 'hover:bg-red-50 text-red-700'
                    }`}>
                      <LogOut className="h-4 w-4 text-red-500" />
                      <span className="text-sm">تسجيل الخروج</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* النسخة المصغرة للشاشات الصغيرة */}
      <div className={`md:hidden fixed top-16 left-0 right-0 border-b z-40 transition-colors ${
        isDarkMode
          ? 'bg-gray-900 border-gray-700'
          : 'bg-white border-gray-100'
      }`}>
        <div className="text-center py-2">
          <h2 className={`text-lg font-bold transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>المكتب الذكي ✅</h2>
          <p className={`text-xs transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>نظام ا��خدمات الذكية</p>
        </div>
      </div>

      {/* Backdrop لإغلاق القوائم */}
      {(userMenuOpen || notificationsOpen) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setUserMenuOpen(false);
            setNotificationsOpen(false);
          }}
        />
      )}
    </>
  );
};
