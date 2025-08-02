// صفحة الإعدادات المحدثة - إصدار جديد
import React, { useState } from 'react';
import {
  Settings2, User, Shield, Database, Save, X, RefreshCw,
  Globe, Bell, Clock, Cpu, HardDrive, Wifi, Key,
  Smartphone, FileText, Download, Upload, Calendar,
  CheckCircle, AlertTriangle, Info, Monitor, Volume2,
  Eye, EyeOff, Lock, Unlock, History, UserCheck, Brain,
  Bot, Zap, Users, Search, Trash2, Plus, Cloud, ExternalLink,
  BarChart3, Settings, ChevronDown, ChevronRight, Filter,
  FileIcon, Folder, FolderOpen, CheckCircle2, Clock3,
  AlertCircle, Wrench, Star, Sparkles, MessageSquare
} from 'lucide-react';

export default function SettingsUpdated() {
  const [activeSection, setActiveSection] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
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

  // حالات إضافية لإدارة النماذج اللغوي��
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
    }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    // محاكاة حفظ الإعدادات
    console.log('حفظ الإعدادات:', settings);
    setHasChanges(false);
    alert('تم حفظ الإعدادات بنجاح!');
  };

  const handleCancel = () => {
    // إعادة تحميل الإعدادات
    setHasChanges(false);
    alert('تم إلغاء التغييرات');
  };

  const handleReset = (section: string) => {
    if (confirm('هل أنت متأكد من إعادة تعيين هذا القسم للإعدادات الافتراضية؟')) {
      // إعادة تعيين القسم للإعدادات الافتراضية
      setHasChanges(true);
      alert('تم إعادة تعيين الإعدادات للوضع الافتراضي');
    }
  };

  // بيانات النماذج اللغوية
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

  // بيانات قواعد المعرفة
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
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان الرئيسي */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">⚙️ إعدادات النظام ⚙️</h1>
              <p className="text-gray-600">إدارة وتخصيص إعدادات المكتب الذكي</p>
            </div>
            <div className="text-left">
              <Settings2 className="h-12 w-12 text-blue-600" />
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
                        {activeSection === 'backup' && 'إدارة النسخ الاحتياطية واستعادة البيانات'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleReset(activeSection)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
                  >
                    <RefreshCw className="h-4 w-4 ml-2 inline" />
                    إعادة تعيين
                  </button>
                </div>
              </div>

              {/* محتوى القسم */}
              <div className="p-6">
                {/* الإعدادات العامة */}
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
                        >
                          <option value="ar">العربية</option>
                          <option value="en">English</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Clock className="h-4 w-4 inline ml-2" />
                          المن��قة الزمنية
                        </label>
                        <select
                          value={settings.timezone}
                          onChange={(e) => handleSettingChange('timezone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                            <p className="text-sm text-gray-600">تلقي إشعارات النظا�� والتحديثات</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.notifications}
                            onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                            className="sr-only peer"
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
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* إعدادات الأداء */}
                {activeSection === 'performance' && (
                  <div className="space-y-6">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        <p className="text-sm text-yellow-800">
                          <strong>تنبيه:</strong> تطبيق إعد��دات الأداء قد يؤثر على استجابة النظام. يُنصح بالحذر عند التعديل.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Cpu className="h-4 w-4 inline ml-2" />
                          جودة المعالجة
                        </label>
                        <select
                          value={settings.processingQuality}
                          onChange={(e) => handleSettingChange('processingQuality', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        >
                          <option value="low">منخفضة (سريع)</option>
                          <option value="medium">متوسطة (متوازن)</option>
                          <option value="high">عالية (دقيق)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <HardDrive className="h-4 w-4 inline ml-2" />
                          حجم الذاكرة المؤقتة (MB)
                        </label>
                        <input
                          type="number"
                          value={settings.cacheSize}
                          onChange={(e) => handleSettingChange('cacheSize', e.target.value)}
                          min="128"
                          max="2048"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Upload className="h-4 w-4 inline ml-2" />
                        حد أقصى لحجم الملف (MB)
                      </label>
                      <input
                        type="number"
                        value={settings.maxUploadSize}
                        onChange={(e) => handleSettingChange('maxUploadSize', e.target.value)}
                        min="10"
                        max="500"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Wifi className="h-5 w-5 text-green-600" />
                        <div>
                          <h4 className="font-medium text-gray-900">التحسين التلقائي</h4>
                          <p className="text-sm text-gray-600">تحسين الأداء تلقائياً حسب الاستخدام</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.autoOptimize}
                          onChange={(e) => handleSettingChange('autoOptimize', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                      </label>
                    </div>
                  </div>
                )}

                {/* إعدادات الأمان */}
                {activeSection === 'security' && (
                  <div className="space-y-6">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-red-600" />
                        <p className="text-sm text-red-800">
                          <strong>أمان عالي:</strong> يُنصح بتفعيل جميع إعدادات الأمان لحماية أفضل.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Smartphone className="h-5 w-5 text-red-600" />
                          <div>
                            <h4 className="font-medium text-gray-900">المصادقة الثنائية (2FA)</h4>
                            <p className="text-sm text-gray-600">طبقة حماية إضافية لحسابك</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.twoFactorEnabled}
                            onChange={(e) => handleSettingChange('twoFactorEnabled', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                        </label>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Clock className="h-4 w-4 inline ml-2" />
                            انتهاء الجلسة (دقائق)
                          </label>
                          <select
                            value={settings.sessionTimeout}
                            onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          >
                            <option value="30">30 دقيقة</option>
                            <option value="60">60 دقيقة</option>
                            <option value="120">120 دقيقة</option>
                            <option value="0">لا تنتهي</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Key className="h-4 w-4 inline ml-2" />
                            أقل طول لكلمة المرور
                          </label>
                          <input
                            type="number"
                            value={settings.passwordMinLength}
                            onChange={(e) => handleSettingChange('passwordMinLength', e.target.value)}
                            min="6"
                            max="20"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          <Lock className="h-4 w-4" />
                          تغيير كلمة المرور
                        </button>
                        <button className="flex items-center justify-center gap-2 p-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                          <History className="h-4 w-4" />
                          سجل الدخول
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* النسخ الاحتياطي */}
                {activeSection === 'backup' && (
                  <div className="space-y-6">
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-purple-600" />
                        <p className="text-sm text-purple-800">
                          النسخ الاحتياطية تضمن حفظ بياناتك بأمان واستعادتها عند الحاجة.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-purple-600" />
                        <div>
                          <h4 className="font-medium text-gray-900">النسخ التلقائي</h4>
                          <p className="text-sm text-gray-600">إنشاء نسخ احتياطية تلقائياً</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.autoBackup}
                          onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Clock className="h-4 w-4 inline ml-2" />
                          تكرار النسخ
                        </label>
                        <select
                          value={settings.backupFrequency}
                          onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        >
                          <option value="daily">يومياً</option>
                          <option value="weekly">أسبوعياً</option>
                          <option value="monthly">شهرياً</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Database className="h-4 w-4 inline ml-2" />
                          موقع التخزين
                        </label>
                        <select
                          value={settings.backupLocation}
                          onChange={(e) => handleSettingChange('backupLocation', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        >
                          <option value="cloud">التخزين السحابي</option>
                          <option value="local">التخزين المحلي</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <button className="flex items-center justify-center gap-2 p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        <Download className="h-4 w-4" />
                        إنشاء نسخة احتياطية
                      </button>
                      <button className="flex items-center justify-center gap-2 p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        <Upload className="h-4 w-4" />
                        استعادة البيانات
                      </button>
                      <button className="flex items-center justify-center gap-2 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <FileText className="h-4 w-4" />
                        سجل النسخ
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* أزرار الحفظ والإلغاء */}
              {hasChanges && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-600">
                      <AlertTriangle className="h-5 w-5" />
                      <span className="text-sm font-medium">لديك تغييرات غير محفوظة</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                      >
                        <X className="h-4 w-4 ml-2 inline" />
                        إلغاء
                      </button>
                      <button
                        onClick={handleSave}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        <Save className="h-4 w-4 ml-2 inline" />
                        حفظ الإعدادات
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
