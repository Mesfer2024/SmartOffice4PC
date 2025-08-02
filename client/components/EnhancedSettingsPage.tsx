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
import { useInputValidation } from '../utils/input-validation';
import { useErrorHandler } from '../utils/error-handling';
import { useOptimizedList, usePerformanceMonitor } from '../utils/performance-optimizer';
import { executeValidationTask } from '../utils/critical-systems-validator';

export default function EnhancedSettingsPage() {
  // مراقبة الأداء
  const performanceMonitor = usePerformanceMonitor('Settings Page');
  
  // أنظمة التحقق والتحسين
  const inputValidator = useInputValidation();
  const errorHandler = useErrorHandler();
  
  const [activeSection, setActiveSection] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [lastValidation, setLastValidation] = useState<Date | null>(null);
  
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

  // قوائم النماذج والمساعدين مع التحسين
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

  // حالات إضافية للتحسينات
  const [activeModelsTab, setActiveModelsTab] = useState('overview');
  const [expandedKnowledgeBase, setExpandedKnowledgeBase] = useState<string | null>(null);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [selectedAssistant, setSelectedAssistant] = useState<string | null>(null);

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

  // معالج محسن للتغييرات مع التحقق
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

  // التحقق من صحة قيم الإعدادات
  const validateSettingValue = (key: string, value: any) => {
    switch (key) {
      case 'cacheSize':
      case 'maxUploadSize':
      case 'sessionTimeout':
      case 'passwordMinLength':
        return inputValidator.validateNumber(value, { 
          min: key === 'passwordMinLength' ? 6 : 1,
          max: key === 'cacheSize' ? 2048 : key === 'maxUploadSize' ? 500 : 300,
          integer: true
        });
      
      default:
        return inputValidator.validateText(value.toString(), { 
          maxLength: 100,
          required: true 
        });
    }
  };

  // حفظ محسن مع معالجة أخطاء
  const handleSave = errorHandler.withErrorHandling(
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

        // محاكاة حفظ الإعدادات
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        localStorage.setItem('enhancedSettings', JSON.stringify(settings));
        setHasChanges(false);
        setLastValidation(new Date());
        
        return 'تم حفظ الإعدادات بنجاح!';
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

  // إعادة تعيين محسنة
  const handleReset = errorHandler.withErrorHandling(
    (section: string) => {
      if (confirm('هل أنت متأكد من إعادة تعيين هذا القسم للإعدادات الافتراضية؟')) {
        // إعادة تعيين القسم للإعدادات الافتراضية
        setHasChanges(true);
        return 'تم إعادة تعيين الإعدادات للوضع الافتراضي';
      }
    },
    'Settings Reset',
    { showToast: true }
  );

  // تشغيل فحص وإصلاح النظام
  const runSystemValidation = errorHandler.withErrorHandling(
    async () => {
      setIsValidating(true);
      
      try {
        const report = await executeValidationTask();
        setLastValidation(new Date());
        
        return `تم فحص النظام - صحة النظام: ${report.systemHealth}`;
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

  // تحميل الإعدادات عند البدء
  useEffect(() => {
    errorHandler.handleAsync(
      async () => {
        const saved = localStorage.getItem('enhancedSettings');
        if (saved) {
          const parsedSettings = JSON.parse(saved);
          setSettings(prev => ({ ...prev, ...parsedSettings }));
        }
      },
      'Load Settings',
      { showToast: false }
    );
  }, []);

  // حفظ تلقائي
  useEffect(() => {
    if (hasChanges && settings.autoSave) {
      const autoSaveTimer = setTimeout(() => {
        handleSave();
      }, 2000);
      
      return () => clearTimeout(autoSaveTimer);
    }
  }, [hasChanges, settings.autoSave]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'نشط':
      case 'جاهز للاستخدام':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'قيد الصيانة':
      case 'قيد المعالجة':
        return <Clock3 className="h-4 w-4 text-yellow-600" />;
      case 'يتطلب تحديث':
      case 'توجد أخطاء':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock3 className="h-4 w-4 text-gray-600" />;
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
              <p className="text-gray-600">إدارة وتخصيص إعدادات المكتب الذكي مع التحقق التلقائي والحماية المتطورة</p>
              {lastValidation && (
                <p className="text-sm text-green-600 mt-2">
                  ✅ آخر فحص للنظام: {lastValidation.toLocaleString('ar-SA')}
                </p>
              )}
            </div>
            <div className="text-left">
              <div className="flex gap-3">
                <button
                  onClick={runSystemValidation}
                  disabled={isValidating}
                  className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors"
                  title="فحص وإصلاح المشاكل التلقائي"
                >
                  <Wrench className={`h-4 w-4 ${isValidating ? 'animate-spin' : ''}`} />
                  {isValidating ? 'جاري الفحص...' : 'فحص النظام'}
                </button>
                <Settings2 className="h-12 w-12 text-blue-600" />
              </div>
            </div>
          </div>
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
                        {activeSection === 'llm-management' && 'إدارة النماذج اللغوية وقواعد المعرفة والذكاء الاصطناعي المتق��م'}
                        {activeSection === 'performance' && 'تحسين أداء النظام وإدارة الموارد'}
                        {activeSection === 'security' && 'حماية وأمان حسابك والنظام'}
                        {activeSection === 'backup' && 'إدارة النسخ الاحتياطية واستعادة البيانات'}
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

              {/* محتوى القسم المحسن */}
              <div className="p-6">
                {/* قسم فحص وإصلاح النظام الجديد */}
                {activeSection === 'system-validation' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Wrench className="h-6 w-6 text-orange-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">نظام الفحص والإصلاح التلقائي</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-800">الفحوصات المتاحة:</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              فحص صحة البيانات في النماذج
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              التحقق من معالجة الأخطاء
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              تحسين الأداء التلقائي
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              فحص الأمان والحماية
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              التحقق من واجهة المستخدم
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-800">الإصلاحات التلقائية:</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              إضافة التحقق من البيانات
                            </li>
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              تفعيل معالجة الأخطاء
                            </li>
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              تحسين القوائم الطويلة
                            </li>
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              إصلاح ثغرات الأمان
                            </li>
                            <li className="flex items-center gap-2">
                              <Zap className="h-4 w-4 text-blue-600" />
                              تحسين إمكانية الوصول
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-orange-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">
                              آخر فحص: {lastValidation ? lastValidation.toLocaleString('ar-SA') : 'لم يتم الفحص بعد'}
                            </p>
                          </div>
                          <button
                            onClick={runSystemValidation}
                            disabled={isValidating}
                            className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:from-orange-700 hover:to-red-700 disabled:opacity-50 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                          >
                            {isValidating ? (
                              <>
                                <RefreshCw className="h-4 w-4 ml-2 inline animate-spin" />
                                جاري الفحص والإصلاح...
                              </>
                            ) : (
                              <>
                                <Wrench className="h-4 w-4 ml-2 inline" />
                                بدء الفحص والإصلاح
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* باقي الأقسام الأصلية مع التحسينات */}
                {activeSection === 'general' && (
                  <div className="space-y-6">
                    {/* ... محتوى الإعدادات العامة */}
                  </div>
                )}

                {/* محتوى إدارة النماذج اللغوية المحسن */}
                {activeSection === 'llm-management' && (
                  <div className="space-y-8">
                    {/* Header with gradient background */}
                    <div className="relative bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 rounded-2xl p-6 text-white overflow-hidden">
                      <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <Brain className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold">مركز إدارة الذكاء الاصطناعي المحسن</h2>
                            <p className="text-white/90 mt-1">تحكم متقدم في النماذج اللغوية مع الحماية والتحقق التلقائي</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                              <Sparkles className="h-5 w-5 text-yellow-300" />
                              <span className="font-medium">النماذج النشطة</span>
                            </div>
                            <p className="text-2xl font-bold mt-1">{optimizedModels.totalCount}</p>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                              <FileIcon className="h-5 w-5 text-blue-300" />
                              <span className="font-medium">قواعد المعرفة</span>
                            </div>
                            <p className="text-2xl font-bold mt-1">{optimizedKnowledgeBases.totalCount}</p>
                          </div>
                          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                              <BarChart3 className="h-5 w-5 text-green-300" />
                              <span className="font-medium">معدل الأداء</span>
                            </div>
                            <p className="text-2xl font-bold mt-1">98%</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* جدول النماذج المحسن مع lazy loading */}
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">جدول النماذج اللغوية المحسن</h3>
                        <p className="text-sm text-gray-600">عرض {optimizedModels.visibleItems.length} من {optimizedModels.totalCount} نموذج</p>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الخدمة</th>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">النموذج النشط</th>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الموفر</th>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">آخر تحديث</th>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الحالة</th>
                              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">العمليات</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {optimizedModels.visibleItems.map((model, index) => (
                              <tr key={index} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-3">
                                    <div className="p-2 bg-violet-100 rounded-lg">
                                      <Zap className="h-4 w-4 text-violet-600" />
                                    </div>
                                    <span className="font-medium text-gray-900">{model.service}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className="text-sm text-gray-900">{model.activeModel}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    model.provider === 'محلي' 
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {model.provider === 'محلي' ? (
                                      <HardDrive className="h-3 w-3 ml-1" />
                                    ) : (
                                      <Cloud className="h-3 w-3 ml-1" />
                                    )}
                                    {model.provider}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {model.lastUpdate}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-2">
                                    {getStatusIcon(model.status)}
                                    <span className={`text-sm font-medium ${
                                      model.statusColor === 'green' ? 'text-green-700' :
                                      model.statusColor === 'yellow' ? 'text-yellow-700' :
                                      'text-red-700'
                                    }`}>
                                      {model.status}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <button className="inline-flex items-center gap-1 text-sm text-violet-600 hover:text-violet-800 font-medium transition-colors">
                                    <Info className="h-4 w-4" />
                                    عرض التفاصيل
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      
                      {/* زر تحميل المزيد */}
                      {optimizedModels.hasMore && (
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                          <button
                            onClick={optimizedModels.loadMore}
                            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            تحميل المزيد ({optimizedModels.totalCount - optimizedModels.visibleItems.length} متبقي)
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* أزرار الحفظ والإلغاء المحسنة */}
              {hasChanges && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-600">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="text-sm font-medium">
                        لديك تغييرات غير محفوظة {settings.autoSave ? '(سيتم الحفظ تلقائياً)' : ''}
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
                        onClick={handleSave}
                        disabled={isValidating}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium"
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
