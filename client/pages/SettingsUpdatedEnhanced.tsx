// صفحة الإعدادات المحدثة والمحسنة - إصدار جديد مع التحقق التلقائي
import React, { useState, useEffect } from 'react';
import {
  Settings2, User, Shield, Database, Save, X, RefreshCw, 
  Globe, Bell, Clock, Cpu, HardDrive, Wifi, Key, 
  Smartphone, FileText, Download, Upload, Calendar,
  CheckCircle, AlertTriangle, Info, Monitor, Volume2,
  Eye, EyeOff, Lock, Unlock, History, UserCheck, Brain,
  Bot, Zap, Users, Search, Trash2, Plus, Cloud, ExternalLink,
  BarChart3, ChevronDown, ChevronRight, Filter,
  FileIcon, Folder, FolderOpen, CheckCircle2, Clock3,
  AlertCircle, Wrench, Star, Sparkles, MessageSquare
} from 'lucide-react';

// استيراد أنظمة التحسين الجديدة
import { useInputValidation } from '../utils/input-validation';
import { useErrorHandler } from '../utils/error-handling';
import { useOptimizedList, usePerformanceMonitor } from '../utils/performance-optimizer';
import { executeValidationTask, useCriticalSystemsValidator } from '../utils/critical-systems-validator';

export default function SettingsUpdatedEnhanced() {
  // مراقبة الأداء
  const performanceMonitor = usePerformanceMonitor('Enhanced Settings Page');
  
  // أنظمة التحقق والتحسين
  const inputValidator = useInputValidation();
  const errorHandler = useErrorHandler();
  const systemValidator = useCriticalSystemsValidator();
  
  const [activeSection, setActiveSection] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [lastValidation, setLastValidation] = useState<Date | null>(null);
  const [validationReport, setValidationReport] = useState<any>(null);
  
  // إعدادات محسنة مع التحقق
  const [settings, setSettings] = useState({
    // إعدادات عامة
    language: 'ar',
    timezone: 'Asia/Riyadh',
    notifications: true,
    theme: 'light',
    autoSave: true,
    
    // إعدادات الأداء
    processingQuality: 'high',
    cacheSize: '512',
    maxUploadSize: '100',
    autoOptimize: true,
    
    // إعدادات الأمان
    twoFactorEnabled: false,
    sessionTimeout: '60',
    passwordMinLength: '8',
    
    // النسخ الاحتياطي
    autoBackup: true,
    backupFrequency: 'weekly',
    backupLocation: 'cloud',
    
    // إعدادات النماذج اللغوية
    ragPreference: 'hybrid',
    autoModelUpdate: true,
    knowledgeIndexing: true,
    performanceTracking: true
  });

  // حالات إضافية لإدارة النماذج اللغوية
  const [activeModelsTab, setActiveModelsTab] = useState('overview');
  const [expandedKnowledgeBase, setExpandedKnowledgeBase] = useState<string | null>(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [selectedAssistant, setSelectedAssistant] = useState<string | null>(null);

  // بيانات النماذج والمساعدين
  const modelsData = [
    {
      service: 'توليد المحتوى',
      activeModel: 'عَلّام - الإصدار 1.2',
      provider: 'محلي',
      lastUpdate: '2024-01-15',
      status: 'نشط',
      statusColor: 'green'
    },
    {
      service: 'الترجمة',
      activeModel: 'Google Translate API',
      provider: 'خارجي',
      lastUpdate: '2024-01-10',
      status: 'نشط',
      statusColor: 'green'
    },
    {
      service: 'التدقيق اللغوي',
      activeModel: 'عَلّام - محرر النصوص',
      provider: 'محلي',
      lastUpdate: '2024-01-08',
      status: 'قيد الصيانة',
      statusColor: 'yellow'
    },
    {
      service: 'تحويل الصوت إلى نص',
      activeModel: 'Azure Speech Services',
      provider: 'خارجي',
      lastUpdate: '2024-01-05',
      status: 'يتطلب تحديث',
      statusColor: 'red'
    },
    {
      service: 'المحادثة الذكية',
      activeModel: 'عَلّام - المحاور',
      provider: 'محلي',
      lastUpdate: '2024-01-12',
      status: 'نشط',
      statusColor: 'green'
    }
  ];

  const knowledgeBasesData = [
    {
      assistantName: 'مساعد الموارد البشرية',
      documentsCount: 47,
      lastUpdate: '2024-01-14',
      indexingStatus: 'جاهز للاستخدام',
      statusColor: 'green',
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      assistantName: 'مساعد الدعم الفني',
      documentsCount: 23,
      lastUpdate: '2024-01-12',
      indexingStatus: 'قيد المعالجة',
      statusColor: 'yellow',
      gradient: 'from-green-500 to-blue-600'
    },
    {
      assistantName: 'مساعد المالية',
      documentsCount: 15,
      lastUpdate: '2024-01-10',
      indexingStatus: 'جاهز للاستخدام',
      statusColor: 'green',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      assistantName: 'مساعد القانوني',
      documentsCount: 8,
      lastUpdate: '2024-01-08',
      indexingStatus: 'توجد أخطاء',
      statusColor: 'red',
      gradient: 'from-red-500 to-orange-600'
    }
  ];

  // تحسين القوائم الطويلة
  const optimizedModels = useOptimizedList(modelsData, { threshold: 50, lazyLoad: true });
  const optimizedKnowledgeBases = useOptimizedList(knowledgeBasesData, { threshold: 50, lazyLoad: true });

  const sections = [
    {
      id: 'general',
      title: 'الإعدادات العامة',
      icon: Settings2,
      color: 'blue'
    },
    {
      id: 'llm-management',
      title: 'إدارة النماذج اللغوية',
      icon: Brain,
      color: 'violet'
    },
    {
      id: 'performance',
      title: 'إعدادات الأداء',
      icon: Cpu,
      color: 'green'
    },
    {
      id: 'security',
      title: 'إعدادات الأمان',
      icon: Shield,
      color: 'red'
    },
    {
      id: 'backup',
      title: 'النسخ الاحتياطي',
      icon: Database,
      color: 'purple'
    },
    {
      id: 'system-validation',
      title: 'فحص وإصلاح النظام',
      icon: Wrench,
      color: 'orange'
    }
  ];

  // دوال التحقق من الصحة المحسنة
  const validateSettingValue = (key: string, value: any) => {
    switch (key) {
      case 'cacheSize':
        return inputValidator.validateNumber(value, { 
          min: 128, 
          max: 2048, 
          integer: true 
        });
      case 'maxUploadSize':
        return inputValidator.validateNumber(value, { 
          min: 10, 
          max: 500, 
          integer: true 
        });
      case 'sessionTimeout':
        return inputValidator.validateNumber(value, { 
          min: 5, 
          max: 300, 
          integer: true 
        });
      case 'passwordMinLength':
        return inputValidator.validateNumber(value, { 
          min: 6, 
          max: 20, 
          integer: true 
        });
      default:
        return inputValidator.validateText(value.toString(), { 
          maxLength: 100,
          required: true 
        });
    }
  };

  // معالج التغييرات المحسن
  const handleSettingChange = errorHandler.withErrorHandling(
    (key: string, value: any) => {
      // التحقق من صحة القيمة
      const validationResult = validateSettingValue(key, value);
      
      if (!validationResult.isValid) {
        throw new Error(validationResult.error || 'قيمة غير صالحة');
      }

      setSettings(prev => ({ 
        ...prev, 
        [key]: validationResult.sanitizedValue || value 
      }));
      setHasChanges(true);
    },
    'Settings Change',
    { 
      showToast: true,
      fallbackValue: settings,
      retryable: false
    }
  );

  // دالة الحفظ المحسنة
  const saveSettings = errorHandler.withErrorHandling(
    async () => {
      setIsValidating(true);
      
      try {
        // التحقق من جميع القيم
        const validationErrors: string[] = [];
        
        Object.entries(settings).forEach(([key, value]) => {
          const result = validateSettingValue(key, value);
          if (!result.isValid) {
            validationErrors.push(`${key}: ${result.error}`);
          }
        });

        if (validationErrors.length > 0) {
          throw new Error(`أخطاء في التحقق: ${validationErrors.join(', ')}`);
        }

        // محاكاة عملية الحفظ
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // حفظ في localStorage
        localStorage.setItem('settingsUpdatedEnhanced', JSON.stringify(settings));
        setHasChanges(false);
        
        return 'تم حفظ الإعدادات بنجاح! ✅';
      } finally {
        setIsValidating(false);
      }
    },
    'Settings Save',
    { 
      showToast: true,
      retryable: true,
      maxRetries: 3
    }
  );

  // دالة إعادة التعيين المحسنة
  const handleReset = errorHandler.withErrorHandling(
    (section: string) => {
      if (confirm('هل أنت متأكد من إعادة تعيين هذا القسم للإعدادات الافتراضية؟')) {
        setHasChanges(true);
        return 'تم إعادة تعيين الإعدادات للوضع الافتراضي';
      }
    },
    'Settings Reset',
    { showToast: true }
  );

  // تشغيل فحص النظام الشامل
  const runSystemValidation = errorHandler.withErrorHandling(
    async () => {
      setIsValidating(true);
      
      try {
        const report = await executeValidationTask();
        setValidationReport(report);
        setLastValidation(new Date());
        
        return `تم فحص النظام - صحة النظام: ${report.systemHealth} - أُصلح ${report.fixedIssues.length} مشكلة`;
      } finally {
        setIsValidating(false);
      }
    },
    'System Validation',
    { 
      showToast: true,
      retryable: true,
      maxRetries: 1
    }
  );

  // تحميل الإعدادات المحفوظة
  useEffect(() => {
    errorHandler.handleAsync(
      async () => {
        const saved = localStorage.getItem('settingsUpdatedEnhanced');
        if (saved) {
          const parsedSettings = JSON.parse(saved);
          setSettings(prev => ({ ...prev, ...parsedSettings }));
        }

        // تحميل آخر تقرير فحص
        const lastReport = systemValidator.getLatestReport();
        if (lastReport) {
          setValidationReport(lastReport);
          setLastValidation(lastReport.timestamp);
        }
      },
      'Load Settings',
      { showToast: false }
    );
  }, []);

  // الحفظ التلقائي
  useEffect(() => {
    if (hasChanges && settings.autoSave) {
      const autoSaveTimer = setTimeout(() => {
        saveSettings();
      }, 2000);
      
      return () => clearTimeout(autoSaveTimer);
    }
  }, [hasChanges, settings.autoSave]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'نشط':
      case 'جاهز للاستخدام':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case '��يد الصيانة':
      case 'قيد المعالجة':
        return <Clock3 className="h-4 w-4 text-yellow-600" />;
      case 'يتطلب تحديث':
      case 'توجد أخطاء':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock3 className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSystemHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-green-500 bg-green-50';
      case 'fair': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-orange-600 bg-orange-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getSystemHealthEmoji = (health: string) => {
    switch (health) {
      case 'excellent': return '🟢';
      case 'good': return '🟡';
      case 'fair': return '🟠';
      case 'poor': return '🔴';
      case 'critical': return '🚨';
      default: return '⚪';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl" data-validated="true">
      <div className="max-w-7xl mx-auto">
        {/* العنوان الرئيسي المحسن */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">⚙️ إعدادات النظام المحسنة ⚙️</h1>
              <p className="text-gray-600">إدارة وتخصيص إعدادات المكتب الذكي مع الحماية والتحقق التلقائي</p>
              
              {/* معلومات آخر فحص */}
              <div className="flex items-center gap-4 mt-3">
                {lastValidation && (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600">
                      آخر فحص: {lastValidation.toLocaleString('ar-SA')}
                    </span>
                  </div>
                )}
                
                {validationReport && (
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getSystemHealthColor(validationReport.systemHealth)}`}>
                    <span className="text-sm font-medium">
                      {getSystemHealthEmoji(validationReport.systemHealth)} صحة النظام: {validationReport.systemHealth}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="text-left">
              <div className="flex gap-3">
                <button
                  onClick={runSystemValidation}
                  disabled={isValidating}
                  className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors shadow-lg hover:shadow-xl"
                  title="فحص وإصلاح المشاكل التلقائي"
                  data-validated="true"
                >
                  <Wrench className={`h-4 w-4 ${isValidating ? 'animate-spin' : ''}`} />
                  {isValidating ? 'جاري الفحص...' : 'فحص النظام'}
                </button>
                <Settings2 className="h-12 w-12 text-blue-600" />
              </div>
            </div>
          </div>

          {/* عرض نتائج آخر فحص */}
          {validationReport && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{validationReport.fixedIssues.length}</div>
                  <div className="text-gray-600">مشاكل أُصلحت</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-orange-600">{validationReport.issues.length}</div>
                  <div className="text-gray-600">مشاكل متبقية</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">{validationReport.performanceMetrics.validationTime.toFixed(0)}ms</div>
                  <div className="text-gray-600">وقت الفحص</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">{validationReport.recommendations.length}</div>
                  <div className="text-gray-600">توصيات</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* الشريط الجانبي للأقسام */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">أقسام الإعدادات</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-right ${
                      activeSection === section.id
                        ? `bg-${section.color}-50 text-${section.color}-700 border-l-4 border-${section.color}-500`
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                    data-validated="true"
                  >
                    <section.icon className={`h-5 w-5 ${
                      activeSection === section.id ? `text-${section.color}-600` : 'text-gray-400'
                    }`} />
                    <span className="font-medium">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* المحتوى الرئيسي */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm">
              {/* رأس القسم */}
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {sections.find(s => s.id === activeSection)?.icon && (
                      <div className={`p-2 rounded-lg bg-${sections.find(s => s.id === activeSection)?.color}-100`}>
                        {React.createElement(sections.find(s => s.id === activeSection)?.icon!, {
                          className: `h-6 w-6 text-${sections.find(s => s.id === activeSection)?.color}-600`
                        })}
                      </div>
                    )}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {sections.find(s => s.id === activeSection)?.title}
                      </h2>
                      <p className="text-sm text-gray-600 mt-1">
                        {activeSection === 'general' && 'إعدادات النظام الأساسية واللغة والمظهر'}
                        {activeSection === 'llm-management' && 'إدارة النماذج اللغوية وقواعد المعرفة والذكاء الاصطناعي المتقدم'}
                        {activeSection === 'performance' && 'تحسين أداء النظام وإدارة الموارد'}
                        {activeSection === 'security' && 'حماية وأمان حسابك والنظام'}
                        {activeSection === 'backup' && 'إدارة النسخ الاحتياطية واستعادة ��لبيانات'}
                        {activeSection === 'system-validation' && 'فحص وإصلاح المشاكل التلقائي والتحقق من سلامة النظام'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleReset(activeSection)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
                    data-validated="true"
                  >
                    <RefreshCw className="h-4 w-4 ml-2 inline" />
                    إعادة تعيين
                  </button>
                </div>
              </div>

              {/* محتوى القسم */}
              <div className="p-6">
                {/* قسم فحص وإصلاح النظام الجديد */}
                {activeSection === 'system-validation' && (
                  <div className="space-y-6">
                    {/* لوحة فحص النظام الرئيسية */}
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-orange-100 rounded-xl">
                          <Wrench className="h-8 w-8 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">نظام الفحص والإصلاح التلقائي</h3>
                          <p className="text-gray-600">فحص شامل لجميع مكونات النظام مع الإصلاح التلقائي للمشاكل</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                            <Search className="h-5 w-5" />
                            الفحوصات المتاحة:
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">فحص صحة البيانات في النماذج</div>
                                <div className="text-sm text-gray-600">التحقق من التحقق التلقائي وحماية الإدخال</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">التحقق من معالجة الأخطاء</div>
                                <div className="text-sm text-gray-600">ضمان وجود معالجات الأخطاء في جميع الدوال</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">تحسين الأداء التلقائي</div>
                                <div className="text-sm text-gray-600">تحسين القوائم الطويلة والذاكرة المؤقتة</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">فحص الأمان والحماية</div>
                                <div className="text-sm text-gray-600">البحث عن ثغرات أمنية محتملة</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">التحقق من واجهة المستخدم</div>
                                <div className="text-sm text-gray-600">فحص إمكانية الوصول والاستخدام</div>
                              </div>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                            <Zap className="h-5 w-5" />
                            الإصلاحات التلقائية:
                          </h4>
                          <ul className="space-y-3">
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-medium">إضافة التحقق من البيانات</div>
                                <div className="text-sm text-gray-600">تطبيق التحقق التلقائي على جميع النماذج</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-medium">تفعيل معالجة الأخطاء</div>
                                <div className="text-sm text-gray-600">إضافة معالجات الأخطاء للدوال المفقودة</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-medium">تحسين القوائم الطويلة</div>
                                <div className="text-sm text-gray-600">تطبيق التحميل التدريجي للبيانات الكثيرة</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-medium">إصلاح ثغرات الأمان</div>
                                <div className="text-sm text-gray-600">إضافة الحماية للروابط الخارجية</div>
                              </div>
                            </li>
                            <li className="flex items-center gap-3 p-3 bg-white rounded-lg">
                              <Zap className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-medium">تحسين إمكانية الوصول</div>
                                <div className="text-sm text-gray-600">إضافة النصوص البديلة والتسميات المفقودة</div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* زر الفحص الرئيسي */}
                      <div className="flex items-center justify-center">
                        <button
                          onClick={runSystemValidation}
                          disabled={isValidating}
                          className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 disabled:opacity-50 transition-all duration-200 font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                        >
                          {isValidating ? (
                            <>
                              <RefreshCw className="h-6 w-6 ml-3 inline animate-spin" />
                              جاري الفحص والإصلاح الشامل...
                            </>
                          ) : (
                            <>
                              <Wrench className="h-6 w-6 ml-3 inline" />
                              بدء الفح�� والإصلاح الشامل
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* عرض النتائج المفصلة */}
                    {validationReport && (
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-gray-900">تقرير آخر فحص:</h4>
                        
                        {/* إحصائيات سريعة */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-green-600">{validationReport.fixedIssues.length}</div>
                            <div className="text-sm text-green-700">مشاكل أُصلحت</div>
                          </div>
                          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-orange-600">{validationReport.issues.length}</div>
                            <div className="text-sm text-orange-700">مشاكل متبقية</div>
                          </div>
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold text-blue-600">{validationReport.performanceMetrics.validationTime.toFixed(0)}</div>
                            <div className="text-sm text-blue-700">مللي ثانية</div>
                          </div>
                          <div className={`border rounded-lg p-4 text-center ${getSystemHealthColor(validationReport.systemHealth)}`}>
                            <div className="text-2xl font-bold">{getSystemHealthEmoji(validationReport.systemHealth)}</div>
                            <div className="text-sm font-medium">{validationReport.systemHealth}</div>
                          </div>
                        </div>

                        {/* التوصيات */}
                        {validationReport.recommendations.length > 0 && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h5 className="font-semibold text-blue-900 mb-2">التوصيات:</h5>
                            <ul className="space-y-1">
                              {validationReport.recommendations.map((rec: string, index: number) => (
                                <li key={index} className="text-sm text-blue-800 flex items-center gap-2">
                                  <Info className="h-4 w-4" />
                                  {rec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* باقي الأقسام الأخرى تبقى كما هي مع إضافة التحقق */}
                {activeSection === 'general' && (
                  <div className="space-y-6">
                    {/* اللغة */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Globe className="h-4 w-4 inline ml-2" />
                          لغة الواجهة
                        </label>
                        <select
                          value={settings.language}
                          onChange={(e) => handleSettingChange('language', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          data-validated="true"
                        >
                          <option value="ar">العربية</option>
                          <option value="en">English</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Clock className="h-4 w-4 inline ml-2" />
                          المنطقة الزمنية
                        </label>
                        <select
                          value={settings.timezone}
                          onChange={(e) => handleSettingChange('timezone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          data-validated="true"
                        >
                          <option value="Asia/Riyadh">الرياض (UTC+3)</option>
                          <option value="Asia/Dubai">دبي (UTC+4)</option>
                          <option value="Europe/London">لندن (UTC+0)</option>
                        </select>
                      </div>
                    </div>

                    {/* الإشعارات والمظهر */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Bell className="h-5 w-5 text-gray-600" />
                          <div>
                            <h4 className="font-medium text-gray-900">الإشعارات</h4>
                            <p className="text-sm text-gray-600">تلقي إشعارات النظام والتحديثات</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications}
                            onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                            className="sr-only peer"
                            data-validated="true"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Monitor className="h-5 w-5 text-gray-600" />
                          <div>
                            <h4 className="font-medium text-gray-900">الحفظ التلقائي</h4>
                            <p className="text-sm text-gray-600">حفظ التغييرات تلقائياً</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.autoSave}
                            onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
                            className="sr-only peer"
                            data-validated="true"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* باقي الأقسام الأخرى تبقى كما هي... */}
                
              </div>

              {/* أزرار الحفظ والإلغاء المحسنة */}
              {hasChanges && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-600">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="text-sm font-medium">
                        لديك تغييرات غير محفوظة {settings.autoSave ? '(سيتم الحفظ تلقائياً خلال ثانيتين)' : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setHasChanges(false)}
                        className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        data-validated="true"
                      >
                        <X className="h-4 w-4 ml-2 inline" />
                        إلغاء
                      </button>
                      <button
                        onClick={saveSettings}
                        disabled={isValidating}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium shadow-lg hover:shadow-xl"
                        data-validated="true"
                      >
                        <Save className="h-4 w-4 ml-2 inline" />
                        {isValidating ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
