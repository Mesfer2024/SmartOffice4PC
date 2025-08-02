import React, { useState, useEffect } from 'react';
import { Bell, Menu, User, Settings, Sun, Moon, Lightbulb, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { EnhancedNavigation } from './EnhancedNavigation';
import { CacheClearButton } from './CacheClearButton';

interface ModernHeaderUpdatedProps {
  onMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

export const ModernHeaderUpdated: React.FC<ModernHeaderUpdatedProps> = ({
  onMenuToggle,
  sidebarCollapsed
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { user, isAuthenticated, logActivity } = useAuth();
  
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsList, setNotificationsList] = useState([
    { id: 1, text: 'تم تسجيل الدخول بنجاح', time: 'منذ دقيقة', type: 'success' },
    { id: 2, text: 'مرحباً بك في المكتب الذكي', time: 'منذ 5 دقائق', type: 'info' }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleToggleDarkMode = async () => {
    toggleDarkMode();
    if (isAuthenticated) {
      await logActivity(
        'theme_change',
        `تم تغيير المظهر إلى ${!isDarkMode ? 'المظلم' : 'المضيء'}`,
        { theme: !isDarkMode ? 'dark' : 'light' }
      );
    }
  };

  const clearNotification = (id: number) => {
    setNotificationsList(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotificationsList([]);
  };

  return (
    <>
      {/* Header الرئيسي */}
      <header className={`fixed top-0 left-0 right-0 backdrop-blur-lg shadow-sm border-b z-50 theme-transition header-professional ${
        isDarkMode
          ? 'bg-bg-primary/95 border-border-primary'
          : 'bg-bg-secondary/95 border-border-primary'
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
                <span className="text-white font-bold text-sm">ذ</span>
              </div>
              <div className="hidden md:block">
                <h2 className={`text-lg font-bold theme-transition heading-4 arabic-text ${
                  isDarkMode ? 'text-text-primary' : 'text-text-primary'
                }`}>المكتب الذكي</h2>
                <div className={`text-sm theme-transition text-small arabic-text ${
                  isDarkMode ? 'text-text-secondary' : 'text-text-secondary'
                }`}>
                  نظام الخدمات الذكية المتقدم
                </div>
              </div>
            </div>
          </div>

          {/* الوسط - التاريخ والوقت */}
          <div className="hidden lg:block text-center">
            <div className={`text-sm font-medium ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {currentDate.toLocaleDateString('ar-SA', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className={`text-xs ${
              isDarkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {currentDate.toLocaleTimeString('ar-SA')}
            </div>
          </div>

          {/* الجانب الأيسر - الأدوات والمستخدم */}
          <div className="flex items-center gap-2">
            {/* زر مسح الذاكرة المؤقتة */}
            <div className="hidden md:block">
              <CacheClearButton variant="inline" size="sm" showStatus={false} />
            </div>

            {/* تبديل الوضع المظلم/المضيء */}
            <button
              onClick={handleToggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-200 ${
                isDarkMode
                  ? 'bg-orange-100 hover:bg-orange-200 text-orange-600 dark:bg-orange-900/20 dark:hover:bg-orange-900/30 dark:text-orange-400'
                  : 'hover:bg-gray-100 text-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300'
              }`}
              title={isDarkMode ? 'التبديل للوضع المضيء' : 'التبديل للوضع المظلم'}
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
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
                  <span className="absolute -top-1 -left-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                    {notificationsList.length}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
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
                        <div className="flex items-center gap-2">
                          {notificationsList.length > 0 && (
                            <button
                              onClick={clearAllNotifications}
                              className={`p-1 rounded transition-colors ${
                                isDarkMode
                                  ? 'hover:bg-gray-700 text-gray-400'
                                  : 'hover:bg-gray-100 text-gray-500'
                              }`}
                              title="مسح جميع الإشعارات"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => setNotificationsOpen(false)}
                            className={`p-1 rounded transition-colors ${
                              isDarkMode
                                ? 'hover:bg-gray-700 text-gray-400'
                                : 'hover:bg-gray-100 text-gray-500'
                            }`}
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
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className={`text-sm transition-colors ${
                                  isDarkMode ? 'text-gray-100' : 'text-gray-900'
                                }`}>{notification.text}</p>
                                <p className={`text-xs mt-1 transition-colors ${
                                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                                }`}>{notification.time}</p>
                              </div>
                              <button
                                onClick={() => clearNotification(notification.id)}
                                className={`p-1 rounded transition-colors opacity-0 group-hover:opacity-100 ${
                                  isDarkMode
                                    ? 'hover:bg-gray-600 text-gray-400'
                                    : 'hover:bg-gray-200 text-gray-500'
                                }`}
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
                </>
              )}
            </div>

            {/* التنقل المحسن مع معلومات المستخدم */}
            <EnhancedNavigation />
          </div>
        </div>
      </header>

      {/* عرض معلومات إضافية على الأجهزة المحمولة */}
      <div className={`md:hidden fixed top-16 left-0 right-0 border-b z-40 transition-colors ${
        isDarkMode
          ? 'bg-gray-900 border-gray-700'
          : 'bg-white border-gray-200'
      }`}>
        <div className="p-3 text-center">
          <h2 className={`text-lg font-bold transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>المكتب الذكي ✅</h2>
          <p className={`text-xs transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>نظام الخدمات الذكية</p>
        </div>
      </div>
    </>
  );
};
