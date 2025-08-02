import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Calendar, Clock, User, Monitor, MapPin, Filter, Download, RefreshCw } from 'lucide-react';
import { ActivityLog } from '../utils/auth-system';

const ActivityLogs: React.FC = () => {
  const { user, getActivityLogs, isAuthenticated } = useAuth();
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<ActivityLog[]>([]);
  const [filterAction, setFilterAction] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // تحميل سجلات الأنشطة
  useEffect(() => {
    if (isAuthenticated && user) {
      setIsLoading(true);
      try {
        const logs = getActivityLogs(100);
        setActivityLogs(logs);
        setFilteredLogs(logs);
      } catch (error) {
        console.error('خطأ في تحميل سجلات الأنشطة:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, user, getActivityLogs]);

  // تطبيق الفلترة
  useEffect(() => {
    if (filterAction) {
      setFilteredLogs(activityLogs.filter(log => log.action.includes(filterAction)));
    } else {
      setFilteredLogs(activityLogs);
    }
  }, [filterAction, activityLogs]);

  const refreshLogs = () => {
    setIsLoading(true);
    try {
      const logs = getActivityLogs(100);
      setActivityLogs(logs);
      setFilteredLogs(logs);
    } catch (error) {
      console.error('خطأ في تحديث سجلات الأنشطة:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const exportLogs = () => {
    const csvContent = [
      ['التاريخ والوقت', 'المستخدم', 'الإجراء', 'التفاصيل', 'عنوان IP'].join(','),
      ...filteredLogs.map(log => [
        log.timestamp.toLocaleString('ar-SA'),
        log.username,
        log.action,
        log.details,
        log.ip
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `activity_logs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'login':
        return <User className="h-4 w-4 text-green-600" />;
      case 'logout':
        return <User className="h-4 w-4 text-orange-600" />;
      case 'account_locked':
        return <User className="h-4 w-4 text-red-600" />;
      default:
        return <Activity className="h-4 w-4 text-blue-600" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'login':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'logout':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'account_locked':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
    }
  };

  const getActionLabel = (action: string) => {
    const labels: Record<string, string> = {
      'login': 'تسجيل دخول',
      'logout': 'تسجيل خروج',
      'account_locked': 'إغلاق حساب',
      'password_change': 'تغيير كلمة المرور',
      'profile_update': 'تحديث الملف الشخصي',
      'speech_to_text': 'تحويل كلام إلى نص',
      'translation': 'ترجمة',
      'summarization': 'تلخيص',
      'file_upload': 'رفع ملف',
      'file_download': 'تنزيل ملف',
      'settings_change': 'تغيير إعدادات'
    };
    return labels[action] || action;
  };

  const uniqueActions = Array.from(new Set(activityLogs.map(log => log.action)));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">غير مخول</h1>
          <p className="text-gray-600 dark:text-gray-400">يرجى تسجيل الدخول أولاً</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto" dir="rtl">
      {/* رأس الصفحة */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">سجل الأنشطة</h1>
            <p className="text-gray-600 dark:text-gray-400">تتبع جميع الأنشطة والعمليات المنجزة</p>
          </div>
        </div>

        {/* إحصائيات سريعة */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{activityLogs.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">إجمالي الأنشطة</div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <User className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activityLogs.filter(log => log.action === 'login').length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">تسجيلات دخول</div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activityLogs.filter(log => {
                    const today = new Date();
                    const logDate = new Date(log.timestamp);
                    return logDate.toDateString() === today.toDateString();
                  }).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">أنشطة اليوم</div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <Monitor className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {Array.from(new Set(activityLogs.map(log => log.ip))).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">عناوين IP مختلفة</div>
              </div>
            </div>
          </div>
        </div>

        {/* أدوات التحكم */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            >
              <option value="">جميع الأنشطة</option>
              {uniqueActions.map(action => (
                <option key={action} value={action}>
                  {getActionLabel(action)}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={refreshLogs}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            تحديث
          </button>

          <button
            onClick={exportLogs}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            تصدير CSV
          </button>
        </div>
      </div>

      {/* قائمة الأنشطة */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            سجل الأنشطة ({filteredLogs.length} نشاط)
          </h2>
        </div>

        {isLoading ? (
          <div className="p-8 text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600 dark:text-gray-400">جاري تحميل البيانات...</p>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="p-8 text-center">
            <Activity className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 dark:text-gray-400">لا توجد أنشطة مسجلة</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredLogs.map((log) => (
              <div key={log.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getActionIcon(log.action)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                        {getActionLabel(log.action)}
                      </span>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {log.username}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {log.details}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {log.timestamp.toLocaleDateString('ar-SA')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {log.timestamp.toLocaleTimeString('ar-SA')}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {log.ip}
                      </div>
                      {log.sessionId && log.sessionId !== 'unknown' && (
                        <div className="flex items-center gap-1">
                          <Monitor className="h-3 w-3" />
                          جلسة: {log.sessionId.substring(0, 8)}...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
