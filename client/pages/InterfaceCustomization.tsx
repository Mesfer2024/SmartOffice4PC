import React, { useState, useEffect } from 'react';
import {
  Settings, Palette, Eye, Monitor, Smartphone, Tablet,
  Sun, Moon, Type, Grid, Layout, Save, RotateCcw, CheckCircle,
  Sliders, Globe, Bell, Volume2, Zap, Download, Upload
} from 'lucide-react';

export default function InterfaceCustomization() {
  const [activeSection, setActiveSection] = useState('theme');
  const [hasChanges, setHasChanges] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const [customization, setCustomization] = useState({
    // إعدادات المظهر
    theme: 'light', // light, dark, auto
    primaryColor: '#3B82F6',
    fontSize: 'medium', // small, medium, large, extra-large
    fontFamily: 'system', // system, arabic, custom
    
    // إعدادات التخطيط
    sidebarPosition: 'right', // right, left
    sidebarWidth: 'normal', // compact, normal, wide
    headerStyle: 'fixed', // fixed, sticky, static
    contentSpacing: 'normal', // compact, normal, comfortable
    
    // إعدادات العرض
    showAnimations: true,
    showIcons: true,
    showDescriptions: true,
    compactMode: false,
    
    // إعدادات التفاعل
    quickActions: true,
    keyboardShortcuts: true,
    tooltips: true,
    notifications: true,
    
    // إعدادات اللغة والنص
    language: 'ar',
    textDirection: 'rtl',
    numberFormat: 'arabic', // arabic, english
    dateFormat: 'hijri' // hijri, gregorian
  });

  const sections = [
    {
      id: 'theme',
      title: 'المظهر والألوان',
      icon: Palette,
      description: 'تخصيص ألوان ومظهر الواجهة'
    },
    {
      id: 'layout',
      title: 'تخطيط الواجهة',
      icon: Layout,
      description: 'تنسيق ترتيب عناصر الواجهة'
    },
    {
      id: 'display',
      title: 'إعدادات العرض',
      icon: Eye,
      description: 'التحكم في طريقة عرض المحتوى'
    },
    {
      id: 'interaction',
      title: 'التفاعل والتنقل',
      icon: Zap,
      description: 'تخصيص طريقة التفاعل مع الواجهة'
    },
    {
      id: 'language',
      title: 'اللغة والنص',
      icon: Globe,
      description: 'إعدادات اللغة وتنسيق النص'
    }
  ];

  const colorPalettes = [
    { name: 'الأزرق الافتراضي', value: '#3B82F6', bg: 'bg-blue-500' },
    { name: 'الأخضر', value: '#10B981', bg: 'bg-green-500' },
    { name: 'الأرجواني', value: '#8B5CF6', bg: 'bg-purple-500' },
    { name: 'الأحمر', value: '#EF4444', bg: 'bg-red-500' },
    { name: 'الأصفر', value: '#F59E0B', bg: 'bg-yellow-500' },
    { name: 'الوردي', value: '#EC4899', bg: 'bg-pink-500' }
  ];

  const updateSetting = (section: string, key: string, value: any) => {
    setCustomization(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const saveSettings = async () => {
    setSaveStatus('saving');
    // محاكاة حفظ الإعدادات
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // حفظ في localStorage
    localStorage.setItem('interfaceCustomization', JSON.stringify(customization));
    
    setSaveStatus('saved');
    setHasChanges(false);
    
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const resetSettings = () => {
    setCustomization({
      theme: 'light',
      primaryColor: '#3B82F6',
      fontSize: 'medium',
      fontFamily: 'system',
      sidebarPosition: 'right',
      sidebarWidth: 'normal',
      headerStyle: 'fixed',
      contentSpacing: 'normal',
      showAnimations: true,
      showIcons: true,
      showDescriptions: true,
      compactMode: false,
      quickActions: true,
      keyboardShortcuts: true,
      tooltips: true,
      notifications: true,
      language: 'ar',
      textDirection: 'rtl',
      numberFormat: 'arabic',
      dateFormat: 'hijri'
    });
    setHasChanges(true);
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(customization, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'interface_settings.json';
    link.click();
  };

  const importSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const settings = JSON.parse(e.target?.result as string);
          setCustomization(settings);
          setHasChanges(true);
        } catch (error) {
          alert('خطأ في قراءة ملف الإعدادات');
        }
      };
      reader.readAsText(file);
    }
  };

  useEffect(() => {
    // تحميل الإعدادات المحفوظة
    const savedSettings = localStorage.getItem('interfaceCustomization');
    if (savedSettings) {
      try {
        setCustomization(JSON.parse(savedSettings));
      } catch (error) {
        console.error('خطأ في تحميل الإعدادات:', error);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* العنوان الرئيسي */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Settings className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">تخصيص الواجهة</h1>
                <p className="text-gray-600">خصص مظهر وتخطيط المنصة حسب تفضيلاتك</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={resetSettings}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                إعادة تعيين
              </button>
              <button
                onClick={saveSettings}
                disabled={!hasChanges || saveStatus === 'saving'}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {saveStatus === 'saving' ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    جاري الحفظ...
                  </>
                ) : saveStatus === 'saved' ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    تم الحفظ
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    حفظ التغييرات
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* قائمة الأقسام */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">أقسام التخصيص</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-right p-3 rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <section.icon className="h-5 w-5" />
                      <div>
                        <p className="font-medium">{section.title}</p>
                        <p className="text-xs text-gray-500">{section.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </nav>

              {/* استيراد وتصدير الإعدادات */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">نسخ احتياطي</h4>
                <div className="space-y-2">
                  <button
                    onClick={exportSettings}
                    className="w-full flex items-center gap-2 p-2 text-sm text-gray-600 hover:bg-gray-50 rounded"
                  >
                    <Download className="h-4 w-4" />
                    تصدير الإعدادات
                  </button>
                  <label className="w-full flex items-center gap-2 p-2 text-sm text-gray-600 hover:bg-gray-50 rounded cursor-pointer">
                    <Upload className="h-4 w-4" />
                    استيراد الإعدادات
                    <input
                      type="file"
                      accept=".json"
                      onChange={importSettings}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* محتوى القسم المحدد */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {/* قسم المظهر والألوان */}
              {activeSection === 'theme' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">المظهر والألوان</h2>
                  
                  {/* وضع المظهر */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">وضع المظهر</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { value: 'light', label: 'فاتح', icon: Sun },
                        { value: 'dark', label: 'داكن', icon: Moon },
                        { value: 'auto', label: 'تلقائي', icon: Monitor }
                      ].map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          onClick={() => updateSetting('theme', 'theme', value)}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            customization.theme === value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <Icon className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                          <p className="text-sm font-medium">{label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* اللون الأساسي */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">اللون الأساسي</label>
                    <div className="grid grid-cols-6 gap-3">
                      {colorPalettes.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => updateSetting('theme', 'primaryColor', color.value)}
                          className={`relative p-4 rounded-lg border-2 transition-colors ${
                            customization.primaryColor === color.value
                              ? 'border-gray-400'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`w-8 h-8 ${color.bg} rounded-full mx-auto mb-2`}></div>
                          <p className="text-xs">{color.name}</p>
                          {customization.primaryColor === color.value && (
                            <CheckCircle className="absolute top-1 left-1 h-4 w-4 text-green-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* حجم الخط */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">حجم الخط</label>
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { value: 'small', label: 'صغير', size: 'text-sm' },
                        { value: 'medium', label: 'متوسط', size: 'text-base' },
                        { value: 'large', label: 'كبير', size: 'text-lg' },
                        { value: 'extra-large', label: 'كبير جداً', size: 'text-xl' }
                      ].map(({ value, label, size }) => (
                        <button
                          key={value}
                          onClick={() => updateSetting('theme', 'fontSize', value)}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            customization.fontSize === value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <Type className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                          <p className={`${size} font-medium`}>{label}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* قسم تخطيط الواجهة */}
              {activeSection === 'layout' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">تخطيط الواجهة</h2>
                  
                  {/* موقع الشريط الجانبي */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">موقع الشريط الجانبي</label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 'right', label: 'يمين', description: 'الشريط الجانبي على اليمين' },
                        { value: 'left', label: 'يسار', description: 'الشريط الجانبي على اليسار' }
                      ].map(({ value, label, description }) => (
                        <button
                          key={value}
                          onClick={() => updateSetting('layout', 'sidebarPosition', value)}
                          className={`p-4 rounded-lg border-2 transition-colors text-right ${
                            customization.sidebarPosition === value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h4 className="font-medium mb-1">{label}</h4>
                          <p className="text-sm text-gray-600">{description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* عرض الشريط الجانبي */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">عرض الشريط الجانبي</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { value: 'compact', label: 'مضغوط', width: 'w-16' },
                        { value: 'normal', label: 'عادي', width: 'w-20' },
                        { value: 'wide', label: 'عريض', width: 'w-24' }
                      ].map(({ value, label, width }) => (
                        <button
                          key={value}
                          onClick={() => updateSetting('layout', 'sidebarWidth', value)}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            customization.sidebarWidth === value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`${width} h-16 bg-gray-300 rounded mx-auto mb-2`}></div>
                          <p className="text-sm font-medium">{label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* تباعد المحتوى */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">تباعد المحتوى</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { value: 'compact', label: 'مضغوط', description: 'مساحات أقل بين العناصر' },
                        { value: 'normal', label: 'عادي', description: 'تباعد متوازن' },
                        { value: 'comfortable', label: 'مريح', description: 'مساحات أكبر بين العناصر' }
                      ].map(({ value, label, description }) => (
                        <button
                          key={value}
                          onClick={() => updateSetting('layout', 'contentSpacing', value)}
                          className={`p-4 rounded-lg border-2 transition-colors text-center ${
                            customization.contentSpacing === value
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h4 className="font-medium mb-1">{label}</h4>
                          <p className="text-xs text-gray-600">{description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* قسم إعدادات العرض */}
              {activeSection === 'display' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">إعدادات العرض</h2>
                  
                  <div className="space-y-6">
                    {[
                      { key: 'showAnimations', label: 'تفعيل الحركات', description: 'عرض الحركات والانتقالات البصرية' },
                      { key: 'showIcons', label: 'عرض الأيقونات', description: 'إظهار الأيقونات بجانب النصوص' },
                      { key: 'showDescriptions', label: 'عرض الأوصاف', description: 'إظهار أوصاف الخدمات والعناصر' },
                      { key: 'compactMode', label: 'الوضع المضغوط', description: 'واجهة أكثر إحكاماً لعرض المزيد من المحتوى' }
                    ].map(({ key, label, description }) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{label}</h4>
                          <p className="text-sm text-gray-600">{description}</p>
                        </div>
                        <button
                          onClick={() => updateSetting('display', key, !customization[key as keyof typeof customization])}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                            customization[key as keyof typeof customization] ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              customization[key as keyof typeof customization] ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* قسم التفاعل والتنقل */}
              {activeSection === 'interaction' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">التفاعل والتنقل</h2>
                  
                  <div className="space-y-6">
                    {[
                      { key: 'quickActions', label: 'الإجراءات السريعة', description: 'عرض أزرار الإجراءات السريعة' },
                      { key: 'keyboardShortcuts', label: 'اختصارات لوحة المفاتيح', description: 'تفعيل اختصارات لو��ة المفاتيح' },
                      { key: 'tooltips', label: 'تلميحات الأدوات', description: 'عرض تلميحات توضيحية عند التمرير' },
                      { key: 'notifications', label: 'الإشعارات', description: 'تلقي إشعارات حول العمليات والتحديثات' }
                    ].map(({ key, label, description }) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{label}</h4>
                          <p className="text-sm text-gray-600">{description}</p>
                        </div>
                        <button
                          onClick={() => updateSetting('interaction', key, !customization[key as keyof typeof customization])}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                            customization[key as keyof typeof customization] ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              customization[key as keyof typeof customization] ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* قسم اللغة والنص */}
              {activeSection === 'language' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">اللغة والنص</h2>
                  
                  <div className="space-y-8">
                    {/* اللغة */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">لغة الواجهة</label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { value: 'ar', label: 'العربية', flag: '🇸🇦' },
                          { value: 'en', label: 'English', flag: '🇺🇸' }
                        ].map(({ value, label, flag }) => (
                          <button
                            key={value}
                            onClick={() => updateSetting('language', 'language', value)}
                            className={`p-4 rounded-lg border-2 transition-colors text-center ${
                              customization.language === value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <span className="text-2xl mb-2 block">{flag}</span>
                            <p className="font-medium">{label}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* تنسيق الأرقام */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">تنسيق الأرقام</label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { value: 'arabic', label: 'الأرقام العربية', example: '١٢٣٤' },
                          { value: 'english', label: 'الأرقام الإنجليزية', example: '1234' }
                        ].map(({ value, label, example }) => (
                          <button
                            key={value}
                            onClick={() => updateSetting('language', 'numberFormat', value)}
                            className={`p-4 rounded-lg border-2 transition-colors text-center ${
                              customization.numberFormat === value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <p className="font-medium mb-1">{label}</p>
                            <p className="text-sm text-gray-600">{example}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* تنسيق التاريخ */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">تنسيق التاريخ</label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { value: 'hijri', label: 'التاريخ الهجري', example: '١٤٤٥/٠٣/١٥' },
                          { value: 'gregorian', label: 'التاريخ الميلادي', example: '2024/03/15' }
                        ].map(({ value, label, example }) => (
                          <button
                            key={value}
                            onClick={() => updateSetting('language', 'dateFormat', value)}
                            className={`p-4 rounded-lg border-2 transition-colors text-center ${
                              customization.dateFormat === value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <p className="font-medium mb-1">{label}</p>
                            <p className="text-sm text-gray-600">{example}</p>
                          </button>
                        ))}
                      </div>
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
