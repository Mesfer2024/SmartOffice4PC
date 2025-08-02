import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, AlertTriangle, XCircle, Download, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { functionalTestTool, TestResult } from '../utils/functional-test-tool';

interface FunctionalVerificationPanelProps {
  isVisible?: boolean;
  onToggle?: () => void;
}

export const FunctionalVerificationPanel: React.FC<FunctionalVerificationPanelProps> = ({ 
  isVisible = false, 
  onToggle 
}) => {
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [lastRunTime, setLastRunTime] = useState<Date | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // تحميل النتائج المحفوظة عند البدء
  useEffect(() => {
    const savedResults = functionalTestTool.getSavedResults();
    if (savedResults) {
      setTestResults(savedResults.results || []);
      setLastRunTime(new Date(savedResults.timestamp));
    }
  }, []);

  // تشغيل الاختبارات
  const runTests = async () => {
    setIsRunning(true);
    try {
      const results = await functionalTestTool.runAllTests();
      setTestResults(results);
      setLastRunTime(new Date());
    } catch (error) {
      console.error('خطأ في تشغيل الاختبارات:', error);
    } finally {
      setIsRunning(false);
    }
  };

  // تصفية النتائج حسب الفئة
  const filteredResults = selectedCategory === 'all' 
    ? testResults 
    : testResults.filter(result => result.category === selectedCategory);

  // إحصائيات النتائج
  const stats = {
    total: testResults.length,
    success: testResults.filter(r => r.status === 'success').length,
    warning: testResults.filter(r => r.status === 'warning').length,
    error: testResults.filter(r => r.status === 'error').length
  };

  // تصدير التقرير
  const exportReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      summary: stats,
      results: testResults
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `functional-test-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // الحصول على أيقونة حالة النتيجة
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  // الحصول على لون حالة النتيجة
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  // قائمة الفئات
  const categories = [
    { value: 'all', label: 'جميع العناصر' },
    { value: 'icon', label: 'الأيقونات' },
    { value: 'button', label: 'الأزرار' },
    { value: 'input', label: 'حقول الإدخال' },
    { value: 'link', label: 'الروابط' },
    { value: 'modal', label: 'النوافذ المنبثقة' }
  ];

  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-4 left-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg z-50 transition-colors"
        title="فتح لوحة الفحص الوظيفي"
      >
        <Eye className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 w-96 max-h-[80vh] bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden">
      {/* رأس اللوحة */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">فحص وظيفي شامل</h3>
            <p className="text-blue-100 text-sm">اختبار ا��عناصر التفاعلية</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportReport}
              disabled={testResults.length === 0}
              className="p-2 rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50"
              title="تصدير التقرير"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              onClick={onToggle}
              className="p-2 rounded-lg hover:bg-white/20 transition-colors"
              title="إخفاء اللوحة"
            >
              <EyeOff className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* شريط التحكم */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={runTests}
            disabled={isRunning}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg transition-colors flex-1"
          >
            {isRunning ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {isRunning ? 'جاري الفحص...' : 'بدء الفحص'}
          </button>
        </div>

        {/* فلتر الفئات */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg text-sm"
        >
          {categories.map(category => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      {/* الإحصائيات */}
      {testResults.length > 0 && (
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div>
              <div className="font-bold text-lg">{stats.total}</div>
              <div className="text-gray-600">المجموع</div>
            </div>
            <div>
              <div className="font-bold text-lg text-green-600">{stats.success}</div>
              <div className="text-gray-600">نجح</div>
            </div>
            <div>
              <div className="font-bold text-lg text-yellow-600">{stats.warning}</div>
              <div className="text-gray-600">تحذير</div>
            </div>
            <div>
              <div className="font-bold text-lg text-red-600">{stats.error}</div>
              <div className="text-gray-600">خطأ</div>
            </div>
          </div>
          {lastRunTime && (
            <div className="text-center text-xs text-gray-500 mt-2">
              آخر فحص: {lastRunTime.toLocaleString('ar-SA')}
            </div>
          )}
        </div>
      )}

      {/* النتائج */}
      <div className="overflow-y-auto max-h-64">
        {filteredResults.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">
              {testResults.length === 0 
                ? 'اضغط على "بدء الفحص" لاختبار العناصر التفاعلية'
                : 'لا توجد نتائج في هذه الفئة'
              }
            </p>
          </div>
        ) : (
          <div className="p-3 space-y-2">
            {filteredResults.map((result, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border text-sm ${getStatusColor(result.status)}`}
              >
                <div className="flex items-start gap-2">
                  {getStatusIcon(result.status)}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{result.elementName}</div>
                    <div className="text-xs opacity-80 mt-1">{result.message}</div>
                    {result.details && (
                      <div className="text-xs opacity-60 mt-1">
                        {JSON.stringify(result.details)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* تعليمات الاستخدام */}
      {testResults.length === 0 && (
        <div className="p-4 bg-blue-50 border-t border-blue-200">
          <div className="text-xs text-blue-800">
            <p className="font-medium mb-1">كيفية الاستخدام:</p>
            <ul className="space-y-1 text-blue-700">
              <li>• اضغط "بدء الفحص" لاختبار جميع العناصر</li>
              <li>• استخدم الفلتر لعرض فئة محددة</li>
              <li>• صدّر التقرير للمراجعة اللاحقة</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default FunctionalVerificationPanel;
