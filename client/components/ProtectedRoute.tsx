import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  allowedRoles = []
}) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // عرض شاشة التحميل أثناء التحقق من المصادقة
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600 dark:text-gray-400">جاري التحقق من الهوية...</p>
        </div>
      </div>
    );
  }

  // إذا كانت المصادقة مطلوبة ولكن المستخدم غير مسجل
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // إذا كان المستخدم مسجل ولكن يحاول الوصول لصفحة تسجيل الدخول
  if (isAuthenticated && location.pathname === '/login') {
    return <Navigate to="/" replace />;
  }

  // فحص الأدوار إذا تم تحديدها
  if (requireAuth && allowedRoles.length > 0 && user) {
    const hasRequiredRole = allowedRoles.includes(user.role);
    if (!hasRequiredRole) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
              <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">غير مخول</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                ليس لديك الصلاحية للوصول إلى هذه الصفحة
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                الدور المطلوب: {allowedRoles.join(', ')}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                دورك الحالي: {user.role}
              </p>
            </div>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
