import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';

/**
 * Hook لتتبع الأنشطة تلقائياً
 */
export const useActivityTracker = () => {
  const { logActivity, isAuthenticated } = useAuth();
  const location = useLocation();

  // تتبع تغيير الصفحات
  useEffect(() => {
    if (isAuthenticated) {
      const pageName = getPageName(location.pathname);
      logActivity(
        'page_visit',
        `زيارة صفحة: ${pageName}`,
        { 
          path: location.pathname,
          pageName,
          timestamp: new Date().toISOString()
        }
      );
    }
  }, [location.pathname, isAuthenticated, logActivity]);

  // تتبع أنشطة الصفحة
  useEffect(() => {
    if (!isAuthenticated) return;

    const handleBeforeUnload = () => {
      logActivity(
        'page_leave',
        `مغادرة الصفحة: ${getPageName(location.pathname)}`,
        {
          path: location.pathname,
          duration: Date.now() - sessionStorage.getItem('pageStartTime'),
          timestamp: new Date().toISOString()
        }
      );
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        logActivity(
          'page_hidden',
          `إخفاء الصفحة: ${getPageName(location.pathname)}`,
          { 
            path: location.pathname,
            timestamp: new Date().toISOString()
          }
        );
      } else {
        logActivity(
          'page_visible',
          `إظهار الصفحة: ${getPageName(location.pathname)}`,
          { 
            path: location.pathname,
            timestamp: new Date().toISOString()
          }
        );
      }
    };

    // حفظ وقت بداية الصفحة
    sessionStorage.setItem('pageStartTime', Date.now().toString());

    // إضافة مستمعي الأحداث
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [location.pathname, isAuthenticated, logActivity]);

  // دوال مساعدة لتسجيل أنشطة محددة
  const trackServiceUsage = (serviceName: string, action: string, details?: string) => {
    if (isAuthenticated) {
      logActivity(
        `service_${action}`,
        `استخدام خدمة ${serviceName}: ${action}${details ? ` - ${details}` : ''}`,
        {
          service: serviceName,
          action,
          details,
          timestamp: new Date().toISOString()
        }
      );
    }
  };

  const trackFileOperation = (operation: string, fileName: string, fileSize?: number) => {
    if (isAuthenticated) {
      logActivity(
        `file_${operation}`,
        `عملية ملف: ${operation} - ${fileName}`,
        {
          operation,
          fileName,
          fileSize,
          timestamp: new Date().toISOString()
        }
      );
    }
  };

  const trackSearch = (query: string, resultsCount?: number) => {
    if (isAuthenticated) {
      logActivity(
        'search',
        `بحث: "${query}"`,
        {
          query,
          resultsCount,
          timestamp: new Date().toISOString()
        }
      );
    }
  };

  const trackError = (errorType: string, errorMessage: string) => {
    if (isAuthenticated) {
      logActivity(
        'error',
        `خطأ: ${errorType} - ${errorMessage}`,
        {
          errorType,
          errorMessage,
          timestamp: new Date().toISOString()
        }
      );
    }
  };

  const trackPerformance = (metric: string, value: number, unit: string) => {
    if (isAuthenticated) {
      logActivity(
        'performance',
        `أداء: ${metric} = ${value} ${unit}`,
        {
          metric,
          value,
          unit,
          timestamp: new Date().toISOString()
        }
      );
    }
  };

  return {
    trackServiceUsage,
    trackFileOperation,
    trackSearch,
    trackError,
    trackPerformance
  };
};

// دالة مساعدة لتحويل المسار إلى اسم صفحة
const getPageName = (pathname: string): string => {
  const routes: Record<string, string> = {
    '/': 'الصفحة الرئيسية',
    '/homepage': 'الصفحة الرئيسية',
    '/dashboard': 'لوحة التحكم',
    '/speech-to-text': 'تحويل الكلام إلى نص',
    '/translation': 'الترجمة',
    '/summarization': 'التلخيص',
    '/grammar-check': 'فحص القواعد',
    '/content-generation': 'إنتاج المحتوى',
    '/smart-classification': 'التصنيف الذكي',
    '/entity-recognition': 'استخراج الكيانات',
    '/sentiment-analysis': 'تحليل المشاعر',
    '/ocr': 'التعرف البصري على الأحرف',
    '/analytics': 'التحليلات',
    '/settings': 'الإعدادات',
    '/profile-settings': 'إعدادات الحساب',
    '/activity-logs': 'سجل الأنشطة',
    '/support': 'الدعم الفني',
    '/faq': 'الأسئلة الشائعة',
    '/user-guide': 'دليل المستخدم',
    '/login': 'تسجيل الدخول',
    '/digital-assistant': 'المساعد الرقمي',
    '/digital-assistant/hr': 'مساعد الموارد البشرية',
    '/digital-assistant/cybersecurity': 'مساعد الأمن السيبراني',
    '/digital-assistant/regulations': 'مساعد الأنظمة واللوائح',
    '/digital-assistant/tech-support': 'المساعد التق��ي',
    '/digital-assistant/strategic-planning': 'مساعد التخطيط الاستراتيجي',
    '/presentation-creator': 'منشئ العروض التقديمية',
    '/meeting-management': 'إدارة الاجتماعات',
    '/committee-management': 'إدارة اللجان',
    '/user-management': 'إدارة المستخدمين',
    '/reports': 'التقارير',
    '/service-evaluation': 'تقييم الخدمات',
    '/security-privacy': 'الأمان والخصوصية',
    '/interface-customization': 'تخصيص الواجهة',
    '/my-statistics': 'إحصائياتي',
    '/professional-theme-demo': 'عرض النظام الاحترافي',
    '/typography-demo': 'عرض الطباعة الموحدة',
    '/instant-test': 'اختبار فوري'
  };

  return routes[pathname] || 'صفحة غير معروفة';
};

export default useActivityTracker;
