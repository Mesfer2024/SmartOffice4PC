import React, { useState } from 'react';
import {
  BookOpen, Search, ChevronRight, ChevronDown, Play, FileText,
  Mic, Languages, Copy, Eye, Star, Settings, User, HelpCircle,
  Download, ArrowRight, CheckCircle, Clock, Target, Zap
} from 'lucide-react';

export default function UserGuide() {
  const [activeSection, setActiveSection] = useState('getting-started');
  const [expandedItems, setExpandedItems] = useState<string[]>(['getting-started']);
  const [searchQuery, setSearchQuery] = useState('');

  const guideStructure = [
    {
      id: 'getting-started',
      title: 'البدء السريع',
      icon: Zap,
      color: 'blue',
      sections: [
        {
          id: 'introduction',
          title: 'مقدمة عن المنصة',
          content: `مرحباً بكم في المكتب الذكي - منصة متطورة تقدم خدمات الذكاء الاصطناعي لمعالجة النصوص والصوت. 
          
          تهدف المنصة إلى توفير أدوات قوية وسهلة الاستخدام للمؤسسات والأفراد لتحسين الإنتاجية وتوفير الوقت في المهام اليومية.
          
          **الميزات الرئيسية:**
          - تحويل الصوت إلى نص بدقة عالية
          - ترجمة فورية بين اللغات
          - تلخيص ذكي للوثائق
          - استخراج النص من الصور
          - مدقق لغوي متقدم`,
          estimatedTime: '5 دقائق'
        },
        {
          id: 'first-steps',
          title: 'الخطوات الأولى',
          content: `**1. إنشاء الحساب:**
          - انقر على "تسجيل جديد" في أعلى الصفحة
          - أدخل المعلومات المطلوبة
          - تحقق من بريدك الإلكتروني
          
          **2. تخصيص الواجهة:**
          - اذهب إلى صفحة "تخصيص الواجهة"
          - اختر المظهر المفضل لديك
          - احفظ الإعدادات
          
          **3. استكشاف الخدمات:**
          - تصفح الخدمات المتاحة في الشريط الجانبي
          - جرب الخدمات المختلفة
          - احفظ المفضلة لديك`,
          estimatedTime: '10 دقائق'
        }
      ]
    },
    {
      id: 'services',
      title: 'دليل الخدمات',
      icon: Settings,
      color: 'green',
      sections: [
        {
          id: 'speech-to-text',
          title: 'تحويل الصوت إلى نص',
          content: `**استخدام خدمة تحويل الصوت إلى نص:**

          **الخطوات:**
          1. انقر على خدمة "تحويل الصوت إلى نص"
          2. رفع الملف الصوتي أو التسجيل المباشر
          3. اختر إعدادات التحويل
          4. انقر على "ابدأ التحويل"
          5. راجع النتائج وحملها
          
          **نصائح للحصول على أفضل النتائج:**
          - استخدم تسجيلات واضحة وبدون ضوضاء
          - تحدث بوضوح وبسرعة مناسبة
          - تأكد من جودة الملف الصوتي
          
          **الصيغ المدعومة:** MP3, WAV, M4A, OGG`,
          estimatedTime: '3 دقائق'
        },
        {
          id: 'translation',
          title: 'خدمة الترجمة',
          content: `**استخدام خدمة الترجمة:**

          **الخطوات:**
          1. اختر اللغة المصدر والهدف
          2. أدخل النص أو رفع ملف
          3. راجع خيارات الترجمة
          4. انقر على "ترجم"
          5. احفظ أو انسخ النتيجة
          
          **اللغات المدعومة:**
          - العربية ⟷ الإنجليزية
          - العربية ⟷ الفرنسية
          - الإنجليزية ⟷ الفرنسية
          - والمزيد...
          
          **نصائح:**
          - راجع السياق للترجمة الدقيقة
          - استخدم النصوص الواضحة
          - تحقق من النتائج قبل الاستخدام`,
          estimatedTime: '2 دقيقة'
        },
        {
          id: 'summarization',
          title: 'التلخيص الذكي',
          content: `**استخدام خدمة التلخيص:**

          **الخطوات:**
          1. أدخل النص أو رفع مستند
          2. اختر نسبة التلخيص المطلوبة
          3. حدد نوع التلخيص (استخراجي أو توليدي)
          4. انقر على "لخص"
          5. راجع الملخص وحمله
          
          **أنواع التلخيص:**
          - **الاستخراجي:** استخراج الجمل المهمة
          - **التوليدي:** إنشاء ملخص بصياغة جديدة
          
          **أفضل الممارسات:**
          - استخدم نصوص منظمة
          - اختر النسبة المناسبة للغرض
          - راجع الملخص للتأكد من الدقة`,
          estimatedTime: '4 دقائق'
        }
      ]
    },
    {
      id: 'features',
      title: 'الميزات المتقدمة',
      icon: Star,
      color: 'purple',
      sections: [
        {
          id: 'favorites',
          title: 'نظام المفضلة',
          content: `**استخدام نظام المفضلة:**

          **إضافة للمفضلة:**
          - انقر على أيقونة النجمة بجانب أي خدمة
          - ستظهر الخدمة في تبويب "المفضلة"
          
          **إدارة المفضلة:**
          - اذهب إلى تبويب "المفضلة" في الشريط الجانبي
          - انقر على النجمة مرة أخرى لإزالة الخدمة
          - يمكنك ترتيب المفضلة حسب الاستخد��م
          
          **فوائد النظام:**
          - وصول سريع للخدمات المستخدمة كثيراً
          - توفير الوقت في التنقل
          - تخصيص تجربة الاستخدام`,
          estimatedTime: '2 دقيقة'
        },
        {
          id: 'search',
          title: 'البحث المتقدم',
          content: `**استخدام البحث المتقدم:**

          **البحث الفوري:**
          - اكتب في صندوق البحث بالشريط الجانبي
          - النتائج تظهر فوراً أثناء الكتابة
          - امسح البحث بالنقر على X
          
          **تقنيات البحث:**
          - ابحث بأسماء الخدمات
          - ابحث بالوصف أو الوظيفة
          - استخدم كلمات مفتاحية
          
          **نصائح:**
          - استخدم كلمات مختصرة
          - جرب كلمات مرادفة
          - يدعم البحث العربي والإنجليزي`,
          estimatedTime: '3 دقائق'
        }
      ]
    },
    {
      id: 'settings',
      title: 'الإعدادات والتخصيص',
      icon: Settings,
      color: 'orange',
      sections: [
        {
          id: 'interface-customization',
          title: 'تخصيص الواجهة',
          content: `**تخصيص مظهر المنصة:**

          **تغيير المظهر:**
          - اذهب إلى "تخصيص الواجهة"
          - اختر بين الوضع الفاتح والداكن
          - حدد الألوان المفضلة
          
          **تخصيص التخطيط:**
          - غيّر موقع الشريط الجانبي
          - اضبط عرض الشريط الجانبي
          - تحكم في تباعد المحتوى
          
          **الإعدادات المتقدمة:**
          - تفعيل/إلغاء الحركات
          - إظهار/إخفاء الأيقونات
          - تخصيص اللغة والنص`,
          estimatedTime: '5 دقائق'
        },
        {
          id: 'notifications',
          title: 'إدارة الإشعارات',
          content: `**التحكم في الإشعارات:**

          **أنواع الإشعارات:**
          - إشعارات اكتمال العمليات
          - تنبيهات الأخطاء
          - إشعارات التحديثات
          
          **إدارة الإشعارات:**
          - تفعيل/إلغاء أنواع محددة
          - تخصيص أو��ات الإشعارات
          - اختيار طريقة العرض
          
          **الإجراءات:**
          - مسح الإشعارات المقروءة
          - وضع علامة كمقروء
          - أرشفة الإشعارات القديمة`,
          estimatedTime: '3 دقائق'
        }
      ]
    },
    {
      id: 'troubleshooting',
      title: 'حل المشاكل',
      icon: HelpCircle,
      color: 'red',
      sections: [
        {
          id: 'common-issues',
          title: 'المشاكل الشائعة',
          content: `**المشاكل الشائعة وحلولها:**

          **مشكلة: فشل في رفع الملف**
          - تحقق من حجم الملف (الحد الأقصى 100 ميجا)
          - تأكد من صيغة الملف المدعومة
          - جرب إعادة تحميل الصفحة
          
          **مشكلة: بطء في المعالجة**
          - تحقق من اتصال الإنترنت
          - قلل من حجم الملف إن أمكن
          - جرب في وقت أقل ازدحاماً
          
          **مشكلة: نتائج غير دقيقة**
          - تحقق من جودة الإدخال
          - جرب إعدادات مختلفة
          - راجع دليل الخدمة المحددة`,
          estimatedTime: '4 دقائق'
        },
        {
          id: 'contact-support',
          title: 'التواصل مع الدعم',
          content: `**طرق التواصل مع الدعم:**

          **الدعم الفوري:**
          - استخدم المحادثة المباشرة
          - متاح 24/7 للمساعدة السريعة
          
          **تذاكر الدعم:**
          - أنشئ تذكرة دعم للمشاكل المعقدة
          - أرفق تفاصيل المشكلة والملفات
          - تابع حالة التذكرة
          
          **الموارد الذاتية:**
          - راجع الأسئلة الشائعة
          - ابحث في قاعدة المعرفة
          - شاهد الفيديوهات التعليمية
          
          **معلومات مهمة للإرسال:**
          - وصف دقيق للمشكلة
          - الخطوات المتبعة
          - رسائل الخطأ إن وجدت`,
          estimatedTime: '3 دقائق'
        }
      ]
    }
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedItems(prev => 
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const filteredGuide = guideStructure.map(category => ({
    ...category,
    sections: category.sections.filter(section =>
      section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      section.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.sections.length > 0);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* العنوان الرئيسي */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">دليل المستخدم</h1>
            <p className="text-gray-600">دليل شامل لاستخدام جميع ميزات المنصة بفعالية</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* شريط البحث */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث في الدليل..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* فهرس المحتويات */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">فهرس المحتويات</h3>
              <nav className="space-y-1">
                {guideStructure.map((category) => (
                  <div key={category.id}>
                    <button
                      onClick={() => {
                        setActiveSection(category.id);
                        toggleSection(category.id);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-right transition-colors ${
                        activeSection === category.id
                          ? `bg-${category.color}-50 text-${category.color}-700`
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <category.icon className="h-4 w-4" />
                        <span className="font-medium text-sm">{category.title}</span>
                      </div>
                      {expandedItems.includes(category.id) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                    {expandedItems.includes(category.id) && (
                      <div className="mr-6 mt-1 space-y-1">
                        {category.sections.map((section) => (
                          <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={`w-full text-right p-2 rounded text-sm transition-colors ${
                              activeSection === section.id
                                ? 'bg-gray-100 text-gray-900'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            {section.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* المحتوى الرئيسي */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {searchQuery ? (
                // نتائج البحث
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    نتائج البحث عن "{searchQuery}"
                  </h2>
                  {filteredGuide.length > 0 ? (
                    <div className="space-y-8">
                      {filteredGuide.map((category) => (
                        <div key={category.id}>
                          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                            <category.icon className="h-5 w-5" />
                            {category.title}
                          </h3>
                          <div className="space-y-4">
                            {category.sections.map((section) => (
                              <div key={section.id} className="border border-gray-200 rounded-lg p-4">
                                <h4 className="font-medium text-gray-900 mb-2">{section.title}</h4>
                                <div className="prose prose-sm max-w-none text-gray-600">
                                  {section.content.split('\n').map((line, index) => (
                                    <p key={index} className="mb-2">{line}</p>
                                  ))}
                                </div>
                                <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                                  <Clock className="h-4 w-4" />
                                  <span>وقت القراءة: {section.estimatedTime}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد نتائج</h3>
                      <p className="text-gray-500">لم نجد أي محتوى يطابق بحثك. جرب مصطلحات أخرى.</p>
                    </div>
                  )}
                </div>
              ) : (
                // عرض القسم المحدد
                (() => {
                  const currentCategory = guideStructure.find(cat => cat.id === activeSection);
                  const currentSection = guideStructure
                    .flatMap(cat => cat.sections)
                    .find(section => section.id === activeSection);

                  if (currentSection) {
                    return (
                      <div className="p-6">
                        <div className="mb-6">
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentSection.title}</h2>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>وقت القراءة: {currentSection.estimatedTime}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Target className="h-4 w-4" />
                              <span>مستوى: مبتدئ</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="prose prose-lg max-w-none">
                          {currentSection.content.split('\n').map((line, index) => (
                            <div key={index} className="mb-3">
                              {line.startsWith('**') && line.endsWith('**') ? (
                                <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
                                  {line.slice(2, -2)}
                                </h3>
                              ) : line.startsWith('- ') ? (
                                <li className="text-gray-700 mr-6">{line.slice(2)}</li>
                              ) : line.trim() === '' ? (
                                <div className="h-3" />
                              ) : (
                                <p className="text-gray-700 leading-relaxed">{line}</p>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* أزرار التنقل */}
                        <div className="mt-8 pt-6 border-t border-gray-200">
                          <div className="flex justify-between">
                            <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                              <ArrowRight className="h-4 w-4 rotate-180" />
                              الموضوع السابق
                            </button>
                            <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                              الموضوع التالي
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  } else if (currentCategory) {
                    return (
                      <div className="p-6">
                        <div className="text-center mb-8">
                          <div className="flex justify-center mb-4">
                            <div className={`p-3 bg-${currentCategory.color}-100 rounded-full`}>
                              <currentCategory.icon className={`h-8 w-8 text-${currentCategory.color}-600`} />
                            </div>
                          </div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentCategory.title}</h2>
                          <p className="text-gray-600">اخت�� موضوعاً من القائمة الجانبية للبدء</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {currentCategory.sections.map((section) => (
                            <button
                              key={section.id}
                              onClick={() => setActiveSection(section.id)}
                              className="p-4 bg-gray-50 rounded-lg text-right hover:bg-gray-100 transition-colors"
                            >
                              <h3 className="font-medium text-gray-900 mb-2">{section.title}</h3>
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Clock className="h-4 w-4" />
                                <span>{section.estimatedTime}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  
                  return null;
                })()
              )}
            </div>
          </div>
        </div>

        {/* مساعدة إضافية */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">هل تحتاج مساعدة إضافية؟</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <HelpCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">الأسئلة الشائعة</h4>
              <p className="text-sm text-gray-600 mb-2">إجابات سريعة للأسئلة المتكررة</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                عرض الأسئلة
              </button>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Play className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">فيديوهات تعليمية</h4>
              <p className="text-sm text-gray-600 mb-2">شاهد كيفية استخدام الخدمات</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                شاهد الفيد��وهات
              </button>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">دعم مباشر</h4>
              <p className="text-sm text-gray-600 mb-2">تحدث مع فريق الدعم</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                ابدأ محادثة
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
