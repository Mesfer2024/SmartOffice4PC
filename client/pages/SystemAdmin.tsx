import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authSystem } from '../utils/auth-system';
import { 
  Users, Activity, Shield, Settings, 
  TrendingUp, AlertTriangle, CheckCircle, 
  Clock, Monitor, MapPin, Eye, Download,
  RefreshCw, BarChart3, PieChart, Calendar
} from 'lucide-react';

const SystemAdmin: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [systemStats, setSystemStats] = useState<any>(null);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [loginAttempts, setLoginAttempts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // تحميل البيانات
  useEffect(() => {
    if (isAuthenticated && user?.role === 'Admin') {
      loadSystemData();
    }
  }, [isAuthenticated, user]);

  const loadSystemData = () => {
    setIsLoading(true);
    try {
      // إحصائيات النظام
      const stats = authSystem.getSystemStats();
      setSystemStats(stats);

      // الأنشطة الحديثة
      const activities = authSystem.getActivityLogs(undefined, 50);
      setRecentActivities(activities);

      // محاولات تسجيل الدخول
      const attempts = authSystem.getLoginAttempts(undefined, 30);
      setLoginAttempts(attempts);

    } catch (error) {
      console.error('خطأ في تحميل بيانات النظام:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const exportSystemReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      systemStats,
      recentActivities: recentActivities.slice(0, 100),
      loginAttempts: loginAttempts.slice(0, 50)
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { 
      type: 'application/json' 
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `system_report_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  if (!isAuthenticated || user?.role !== 'Admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-red-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">غير مخول</h1>
          <p className="text-gray-600 dark:text-gray-400">هذه الصفحة متاحة للمديرين فقط</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto" dir="rtl">
      {/* رأس الصفحة */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <Shield className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">إدارة النظام</h1>
              <p className="text-gray-600 dark:text-gray-400">لوحة التحكم الإدارية الشاملة</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadSystemData}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              تحديث
            </button>

            <button
              onClick={exportSystemReport}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4" />
              تصدير التقرير
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <RefreshCw className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل البيانات...</p>
        </div>
      ) : (
        <>
          {/* إحصائيات سريعة */}
          {systemStats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">إجمالي المستخدمين</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{systemStats.totalUsers}</p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <span className="text-green-600 dark:text-green-400">
                    {systemStats.activeUsers} نشط
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">الجلسات النشطة</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{systemStats.activeSessions}</p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                    <Monitor className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">سجلات الأنشطة</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{systemStats.totalActivityLogs}</p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <Activity className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">محاولات الدخول</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{systemStats.totalLoginAttempts}</p>
                  </div>
                  <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
                <div className="mt-4 text-sm flex items-center justify-between">
                  <span className="text-green-600 dark:text-green-400">
                    ✓ {systemStats.successfulLogins} ناجح
                  </span>
                  <span className="text-red-600 dark:text-red-400">
                    ✗ {systemStats.failedLogins} فاشل
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* الأنشطة الحديثة */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  الأنشطة الحديثة
                </h2>
              </div>
              <div className="p-4 max-h-96 overflow-y-auto">
                {recentActivities.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">لا توجد أنشطة حديثة</p>
                ) : (
                  <div className="space-y-3">
                    {recentActivities.slice(0, 10).map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {activity.username}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {activity.action}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            {activity.details}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
                            <span>{new Date(activity.timestamp).toLocaleString('ar-SA')}</span>
                            <span>{activity.ip}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* محاولات تسجيل الدخول */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  محاولات تسجيل الدخول
                </h2>
              </div>
              <div className="p-4 max-h-96 overflow-y-auto">
                {loginAttempts.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">لا توجد محاولات دخول</p>
                ) : (
                  <div className="space-y-3">
                    {loginAttempts.slice(0, 10).map((attempt) => (
                      <div key={attempt.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750">
                        <div className="flex-shrink-0 mt-1">
                          {attempt.success ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {attempt.username}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              attempt.success 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                            }`}>
                              {attempt.success ? 'نجح' : 'فشل'}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
                            <span>{new Date(attempt.timestamp).toLocaleString('ar-SA')}</span>
                            <span>{attempt.ip}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* معلومات النظام */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Settings className="h-5 w-5" />
              معلومات النظام
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">حالة الأمان</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">تشفير كلمات المرور:</span>
                    <span className="text-green-600 dark:text-green-400">✓ نشط</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">مدة الجلسة:</span>
                    <span className="text-gray-900 dark:text-white">8 ساعات</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">حد المحاولات:</span>
                    <span className="text-gray-900 dark:text-white">5 محاولات</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">إحصائيات اليوم</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">تسجيلات دخول:</span>
                    <span className="text-gray-900 dark:text-white">
                      {loginAttempts.filter(a => {
                        const today = new Date().toDateString();
                        return new Date(a.timestamp).toDateString() === today && a.success;
                      }).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">أنشطة جديدة:</span>
                    <span className="text-gray-900 dark:text-white">
                      {recentActivities.filter(a => {
                        const today = new Date().toDateString();
                        return new Date(a.timestamp).toDateString() === today;
                      }).length}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">معلومات الخادم</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">وقت التشغيل:</span>
                    <span className="text-gray-900 dark:text-white">نشط</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">آخر تحديث:</span>
                    <span className="text-gray-900 dark:text-white">
                      {new Date().toLocaleString('ar-SA')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SystemAdmin;
