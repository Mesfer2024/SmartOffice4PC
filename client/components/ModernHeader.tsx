// تم التحديث في ${new Date().toLocaleTimeString('ar-SA')}
import React, { useState, useEffect } from 'react';
import { Bell, Search, Globe, User, Settings, LogOut, Menu, Brain, Eye, Palette, Lightbulb, X, Trash2 } from 'lucide-react';

interface ModernHeaderProps {
  onMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

export const ModernHeader: React.FC<ModernHeaderProps> = ({ onMenuToggle, sidebarCollapsed }) => {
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
    { id: 3, text: 'انتهاء صلاحية الجلسة قريباً', time: '��نذ ساعتين', type: 'warning' }
  ]);

  useEffect(() => {
    const updateDate = () => {
      setCurrentDate(new Date());
    };

    // Update immediately
    updateDate();

    // Update every minute
    const interval = setInterval(updateDate, 60000);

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

  const handleProfileClick = () => {
    setUserMenuOpen(false);
    console.log('تم النقر على الملف ا��شخصي');
    // يمكن إضافة التنقل إلى صفحة الملف الشخصي هنا
  };

  const handleSettingsClick = () => {
    setUserMenuOpen(false);
    console.log('تم النقر على الإعدادات');
    // يمكن إضافة التنقل إلى صفحة الإعدادات هنا
  };

  const handleLanguageToggle = () => {
    console.log('تم النقر على تبديل اللغة');
    // يمكن إضافة منطق تبديل اللغة هنا
  };

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
    console.log('تم تغيير النمط إلى:', !isDarkMode ? 'غامق' : 'فاتح');
  };

  const clearAllNotifications = () => {
    setNotificationsList([]);
  };

  const removeNotification = (id: number) => {
    setNotificationsList(prev => prev.filter(notification => notification.id !== id));
  };



  return (
    <header className="fixed top-0 right-0 left-0 h-16 bg-white border-b border-gray-200/50 z-40 shadow-sm">
      <div className="flex items-center justify-between h-full px-6">
        
        {/* Left Section - Logo & Brand */}
        <div className="flex items-center space-x-4 space-x-reverse">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-gray-900">المملكة العربية السعودية</h1>
              <p className="text-xs text-gray-600">الإدارة العامة للاتصالات وتقنية المعلومات</p>
            </div>
          </div>
        </div>

        {/* Center Section - Smart Office Title & Dates */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="text-center">
            <h2 className="text-lg font-bold text-gray-900 mb-1">المكتب الذكي</h2>
            <div className="text-sm text-gray-700">
              <span>{currentDate.toLocaleDateString('ar-SA-u-ca-islamic', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })} هـ</span>
              <span className="mx-2">|</span>
              <span>{currentDate.toLocaleDateString('ar-EG', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })} م</span>
            </div>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-4 space-x-reverse">
          
          {/* Global Search (Mobile) */}
          <button className="p-2 rounded-lg hover:bg-gray-100 md:hidden">
            <Search className="h-5 w-5 text-gray-600" />
          </button>



          {/* Language Toggle */}
          <button
            onClick={handleLanguageToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors hidden sm:block"
            title="تبديل اللغة"
          >
            <Globe className="h-5 w-5 text-gray-600" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={handleDarkModeToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors hidden sm:block"
            title={isDarkMode ? 'التبديل للنمط الفاتح' : 'التبديل للنمط الغامق'}
          >
            <Lightbulb className={`h-5 w-5 transition-colors ${
              isDarkMode ? 'text-yellow-500' : 'text-gray-600'
            }`} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative"
            >
              <Bell className="h-5 w-5 text-gray-600" />
              {notificationsList.length > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{notificationsList.length}</span>
                </div>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">الإشعارات</h3>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {notificationsList.length > 0 && (
                      <button
                        onClick={clearAllNotifications}
                        className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                        title="مسح جميع الإشعارات"
                      >
                        <Trash2 className="h-4 w-4 text-gray-500" />
                      </button>
                    )}
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
                      title="إغلاق"
                    >
                      <X className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notificationsList.length === 0 ? (
                    <div className="p-8 text-center">
                      <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">لا توجد إشعارات</p>
                    </div>
                  ) : (
                    notificationsList.map(notification => (
                      <div key={notification.id} className="p-4 hover:bg-gray-50 border-b border-gray-50 last:border-0">
                        <div className="flex items-start space-x-3 space-x-reverse">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            notification.type === 'success' ? 'bg-green-500' :
                            notification.type === 'warning' ? 'bg-yellow-500' :
                            'bg-blue-500'
                          }`} />
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{notification.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                          <button
                            onClick={() => removeNotification(notification.id)}
                            className="p-1 rounded-lg hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100"
                            title="حذف الإشعار"
                          >
                            <X className="h-3 w-3 text-gray-400" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {notificationsList.length > 0 && (
                  <div className="p-4 border-t border-gray-100">
                    <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                      عرض جميع الإشعارات
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center space-x-3 space-x-reverse p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-gray-900">مدير النظام</p>
                <p className="text-xs text-gray-500">ADMIN</p>
              </div>
            </button>

            {userMenuOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">م��ير النظام</p>
                      <p className="text-sm text-gray-500">admin@gov.sa</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2">
                  <button
                    onClick={handleProfileClick}
                    className="w-full flex items-center space-x-3 space-x-reverse p-3 rounded-lg hover:bg-gray-50 transition-colors text-right"
                  >
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">الملف الشخصي</span>
                  </button>
                  <button
                    onClick={handleSettingsClick}
                    className="w-full flex items-center space-x-3 space-x-reverse p-3 rounded-lg hover:bg-gray-50 transition-colors text-right"
                  >
                    <Settings className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">الإعدادات</span>
                  </button>
                </div>

                <div className="p-2 border-t border-gray-100">
                  <button className="w-full flex items-center space-x-3 space-x-reverse p-3 rounded-lg hover:bg-red-50 transition-colors text-right">
                    <LogOut className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-red-600">تسجيل الخروج</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Title (when sidebar is visible) */}
      <div className="md:hidden text-center py-2 border-t border-gray-100">
        <h2 className="text-lg font-bold text-gray-900">المكتب الذكي</h2>
        <p className="text-xs text-gray-600">نظام الخدمات الذكية</p>
      </div>

      {/* Overlay for mobile menus */}
      {(userMenuOpen || notificationsOpen) && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
          onClick={() => {
            setUserMenuOpen(false);
            setNotificationsOpen(false);
          }}
        />
      )}
    </header>
  );
};
