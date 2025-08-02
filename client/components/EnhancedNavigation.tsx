import React from 'react';
import { Home, User, LogOut, Settings, Activity } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';

interface EnhancedNavigationProps {
  className?: string;
}

export const EnhancedNavigation: React.FC<EnhancedNavigationProps> = ({ className = '' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleProfileClick = () => {
    navigate('/profile-settings');
    setUserMenuOpen(false);
  };

  const handleActivityClick = () => {
    navigate('/activity-logs');
    setUserMenuOpen(false);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* أيقونة الصفحة الرئيسية */}
      <button
        onClick={handleHomeClick}
        className={`p-2 rounded-lg transition-all duration-200 group ${
          location.pathname === '/' || location.pathname === '/homepage'
            ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200'
        }`}
        title="الصفحة الرئيسية"
      >
        <Home className="h-5 w-5 group-hover:scale-110 transition-transform" />
      </button>

      {/* معلومات المستخدم وقائمة الخيارات */}
      <div className="relative">
        <button
          onClick={() => setUserMenuOpen(!userMenuOpen)}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="hidden md:block text-right">
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {user?.profile.displayName}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {user?.role === 'Admin' ? 'مدير النظام' : 'مستخدم'}
              </div>
            </div>
          </div>
        </button>

        {/* قائمة المستخدم المنسدلة */}
        {userMenuOpen && (
          <>
            {/* الخلفية للإغلاق */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setUserMenuOpen(false)}
            />
            
            {/* القائمة */}
            <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
              {/* معلومات المستخدم */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {user?.profile.displayName}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {user?.profile.email}
                    </div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">
                      {user?.role === 'Admin' ? 'مدير النظام' : 
                       user?.role === 'User' ? 'مستخدم' : 'ضيف'}
                    </div>
                  </div>
                </div>
              </div>

              {/* خيارات القائمة */}
              <div className="p-2">
                <button
                  onClick={handleProfileClick}
                  className="w-full flex items-center gap-3 p-3 text-right hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Settings className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">إعدادات الحساب</span>
                </button>

                <button
                  onClick={handleActivityClick}
                  className="w-full flex items-center gap-3 p-3 text-right hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Activity className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">سجل الأنشطة</span>
                </button>

                <hr className="my-2 border-gray-200 dark:border-gray-600" />

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-3 text-right hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-red-600 dark:text-red-400"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="text-sm">تسجيل الخروج</span>
                </button>
              </div>

              {/* معلومات الجلسة */}
              <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-750">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  آخر نشاط: {new Date().toLocaleString('ar-SA')}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EnhancedNavigation;
