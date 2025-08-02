import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, AlertTriangle, XCircle, Activity, BarChart3, 
  Settings, Eye, RefreshCw, Download, Calendar, Clock
} from 'lucide-react';
import { functionalTestTool, TestResult } from '../utils/functional-test-tool';

interface FunctionalVerificationSummaryProps {
  isVisible?: boolean;
}

interface VerificationCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  status: 'success' | 'warning' | 'error' | 'pending';
  description: string;
  details: string[];
}

export const FunctionalVerificationSummary: React.FC<FunctionalVerificationSummaryProps> = ({ 
  isVisible = true 
}) => {
  const [lastTestResults, setLastTestResults] = useState<TestResult[]>([]);
  const [lastTestTime, setLastTestTime] = useState<Date | null>(null);
  const [isRunningTest, setIsRunningTest] = useState(false);

  // تحميل آخر نتائج الاختبار
  useEffect(() => {
    const savedResults = functionalTestTool.getSavedResults();
    if (savedResults) {
      setLastTestResults(savedResults.results || []);
      setLastTestTime(new Date(savedResults.timestamp));
    }
  }, []);

  // تشغيل اختبار سريع
  const runQuickTest = async () => {
    setIsRunningTest(true);
    try {
      const results = await functionalTestTool.runAllTests();
      setLastTestResults(results);
      setLastTestTime(new Date());
    } catch (error) {
      console.error('خطأ في تشغيل الاختبار:', error);
    } finally {
      setIsRunningTest(false);
    }
  };

  // تحليل النتائج وإنشاء الفئات
  const analyzeResults = (): VerificationCategory[] => {
    const categories: VerificationCategory[] = [
      {
        id: 'icons',
        name: 'الأيقونات التفاعلية',
        icon: Eye,
        status: 'pending',
        description: 'اختبار أيقونات المظهر والتنقل والإعدادات',
        details: []
      },
      {
        id: 'buttons',
        name: 'الأزرار الرئيسية',
        icon: Activity,
        status: 'pending',
        description: 'اختبار أزرار الخدمات والإجراءات الأساسية',
        details: []
      },
      {
        id: 'dropdown',
        name: 'القوائم المنسدلة',
        icon: Settings,
        status: 'pending',
        description: 'اختبار قوائم اللغة والإعدادات والخيارات',
        details: []
      },
      {
        id: 'interaction',
        name: 'أزرار التفاعل',
        icon: CheckCircle,
        status: 'pending',
        description: 'اختبار التفضيل والتثبيت والإعجاب',
        details: []
      },
      {
        id: 'input',
        name: 'حقول الإدخال',
        icon: Settings,
        status: 'pending',
        description: 'اختبار حقول البحث والنصوص والتحقق',
        details: []
      },
      {
        id: 'navigation',
        name: 'التنقل والروابط',
        icon: Activity,
        status: 'pending',
        description: 'اختبار روابط الصفحات والخدمات',
        details: []
      },
      {
        id: 'authentication',
        name: 'نظام المصادقة',
        icon: CheckCircle,
        status: 'pending',
        description: 'اختبار تسجيل الدخول والخروج وإدارة الجلسات',
        details: []
      },
      {
        id: 'progress',
        name: 'مؤشرات التحميل',
        icon: BarChart3,
        status: 'pending',
        description: 'اختبار أشرطة التقدم وحالات التحميل',
        details: []
      }
    ];

    // تحليل النتائج وتحديث الحالات
    if (lastTestResults.length > 0) {
      categories.forEach(category => {
        const categoryResults = lastTestResults.filter(result => {
          if (category.id === 'icons') return result.category === 'icon';
          if (category.id === 'buttons') return result.category === 'button' && result.elementId.includes('button');
          if (category.id === 'dropdown') return result.category === 'dropdown';
          if (category.id === 'interaction') return result.elementId.includes('favorite') || result.elementId.includes('pin') || result.elementId.includes('like');
          if (category.id === 'input') return result.category === 'input';
          if (category.id === 'navigation') return result.category === 'link';
          if (category.id === 'authentication') return result.elementId.includes('auth') || result.elementId.includes('user') || result.elementId.includes('login');
          if (category.id === 'progress') return result.elementId.includes('loading') || result.elementId.includes('progress');
          return false;
        });

        if (categoryResults.length > 0) {
          const hasError = categoryResults.some(r => r.status === 'error');
          const hasWarning = categoryResults.some(r => r.status === 'warning');
          
          if (hasError) {
            category.status = 'error';
          } else if (hasWarning) {
            category.status = 'warning';
          } else {
            category.status = 'success';
          }

          category.details = categoryResults.map(r => r.message);
        }
      });
    }

    return categories;
  };

  const categories = analyzeResults();
  const stats = {
    total: categories.length,
    success: categories.filter(c => c.status === 'success').length,
    warning: categories.filter(c => c.status === 'warning').length,
    error: categories.filter(c => c.status === 'error').length,
    pending: categories.filter(c => c.status === 'pending').length
  };

  // حساب النسبة المئوية للنجاح
  const successRate = Math.round((stats.success / stats.total) * 100);

  if (!isVisible) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 mb-6">
      {/* رأس التقرير */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-xl">
            <BarChart3 className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">تقرير الفحص الوظيفي الشامل</h3>
            <p className="text-sm text-gray-600">حالة العناصر التفاعلية في النظام</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={runQuickTest}
            disabled={isRunningTest}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {isRunningTest ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Activity className="h-4 w-4" />
            )}
            {isRunningTest ? 'جاري الفحص...' : 'فحص سريع'}
          </button>
        </div>
      </div>

      {/* الإحصائيات العامة */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="text-center p-4 bg-gray-50 rounded-xl">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">إجمالي الفئات</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-xl">
          <div className="text-2xl font-bold text-green-600">{stats.success}</div>
          <div className="text-sm text-gray-600">نجح</div>
        </div>
        <div className="text-center p-4 bg-yellow-50 rounded-xl">
          <div className="text-2xl font-bold text-yellow-600">{stats.warning}</div>
          <div className="text-sm text-gray-600">تحذير</div>
        </div>
        <div className="text-center p-4 bg-red-50 rounded-xl">
          <div className="text-2xl font-bold text-red-600">{stats.error}</div>
          <div className="text-sm text-gray-600">خطأ</div>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-xl">
          <div className="text-2xl font-bold text-blue-600">{successRate}%</div>
          <div className="text-sm text-gray-600">معدل النجاح</div>
        </div>
      </div>

      {/* معلومات آخر فحص */}
      {lastTestTime && (
        <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
          <Calendar className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-700">
            آخر فحص: {lastTestTime.toLocaleDateString('ar-SA')} في {lastTestTime.toLocaleTimeString('ar-SA')}
          </span>
          <Clock className="h-5 w-5 text-gray-500 mr-4" />
          <span className="text-sm text-gray-700">
            عدد الاختبارات: {lastTestResults.length}
          </span>
        </div>
      )}

      {/* شبكة الفئات */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const getStatusColor = (status: string) => {
            switch (status) {
              case 'success': return 'bg-green-50 border-green-200 text-green-800';
              case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
              case 'error': return 'bg-red-50 border-red-200 text-red-800';
              default: return 'bg-gray-50 border-gray-200 text-gray-800';
            }
          };

          const getStatusIcon = (status: string) => {
            switch (status) {
              case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
              case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
              case 'error': return <XCircle className="h-5 w-5 text-red-500" />;
              default: return <RefreshCw className="h-5 w-5 text-gray-400" />;
            }
          };

          return (
            <div
              key={category.id}
              className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${getStatusColor(category.status)}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />
                  <h4 className="font-semibold">{category.name}</h4>
                </div>
                {getStatusIcon(category.status)}
              </div>
              
              <p className="text-sm opacity-80 mb-3">{category.description}</p>
              
              {category.details.length > 0 && (
                <div className="space-y-1">
                  {category.details.slice(0, 2).map((detail, index) => (
                    <div key={index} className="text-xs opacity-70 p-2 bg-white/50 rounded">
                      {detail}
                    </div>
                  ))}
                  {category.details.length > 2 && (
                    <div className="text-xs opacity-60">
                      + {category.details.length - 2} اختبار إضافي
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* الخلاصة والتوصيات */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="font-semibold text-blue-900 mb-2">الخلاصة والتوصيات</h4>
        <div className="text-sm text-blue-800">
          {successRate >= 90 && (
            <p>✅ النظام يعمل بشكل ممتاز! جميع العناصر التفاعلية تعمل كما هو متوقع.</p>
          )}
          {successRate >= 70 && successRate < 90 && (
            <p>⚠️ النظام يعمل بشكل جيد مع بعض التحسينات المطلوبة في المناطق المحددة.</p>
          )}
          {successRate < 70 && (
            <p>❌ النظام يحتاج إلى مراجعة وإصلاح عدة مشاكل في العناصر التفاعلية.</p>
          )}
          
          <div className="mt-2 text-xs">
            • تم فحص {stats.total} فئة من العناصر التفاعلية
            • معدل النجاح: {successRate}%
            • آخر تحديث: {lastTestTime?.toLocaleString('ar-SA') || 'لم يتم إجراء فحص بعد'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunctionalVerificationSummary;
