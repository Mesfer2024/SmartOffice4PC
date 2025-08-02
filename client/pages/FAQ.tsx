import React, { useState } from 'react';
import { 
  ChevronDown, ChevronUp, Search, HelpCircle, Star, 
  BookOpen, MessageSquare, Mail, Phone, Clock
} from 'lucide-react';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const faqData = [
    {
      id: '1',
      category: 'general',
      question: 'ما هو المكتب الذكي؟',
      answer: 'المكتب الذكي هو منصة شاملة تقدم خدمات الذكاء الاصطناعي لمعالجة النصوص والصوت، بما في ذلك الترجمة، التلخيص، تحويل الصوت إلى نص، وأكثر.',
      popular: true
    },
    {
      id: '2',
      category: 'services',
      question: 'ما هي الخدمات المتاحة في المنصة؟',
      answer: 'نقدم خدمات متنوعة منها: تحويل الصوت إلى نص، الترجمة بين اللغات، التلخيص الذكي، استخراج النص من الصور (OCR)، المدقق اللغوي، وإنتاج المحتوى.',
      popular: true
    },
    {
      id: '3',
      category: 'technical',
      question: 'ما هي صيغ الملفات المدعومة؟',
      answer: 'ندعم معظم صيغ الملفات الشائعة: MP3, WAV, M4A للصوت، PDF, DOCX, TXT للنصوص، JPG, PNG, PDF للصور.',
      popular: false
    },
    {
      id: '4',
      category: 'account',
      question: 'كيف يمكنني إنشاء حساب جديد؟',
      answer: 'يمكنك إنشاء حساب جديد بالنقر على زر "تسجيل جديد" في أعلى الصفحة، ثم ملء البيانات المطلوبة والتحقق من البريد الإلكتروني.',
      popular: true
    },
    {
      id: '5',
      category: 'services',
      question: 'هل توجد قيود على حجم الملفات؟',
      answer: 'نعم، الحد الأقصى لحجم الملف هو 100 ميجابايت للملفات الصوتية، و50 ميجابايت للملفات ا��نصية والصور.',
      popular: false
    },
    {
      id: '6',
      category: 'technical',
      question: 'ما مدى دقة خدمة تحويل الصوت إلى نص؟',
      answer: 'تصل دقة التحويل إلى 95% للغة الإنجليزية و92% للغة العربية، وتختلف حسب وضوح الصوت وجودة التسجيل.',
      popular: true
    },
    {
      id: '7',
      category: 'account',
      question: 'كيف يمكنني استرداد كلمة المرور؟',
      answer: 'يمكنك النقر على "نسيت كلمة المرور" في صفحة تسجيل الدخول، وسيتم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.',
      popular: false
    },
    {
      id: '8',
      category: 'general',
      question: 'هل المنصة متاحة على الهواتف المحمولة؟',
      answer: 'نعم، المنصة متجاوبة بالكامل وتعمل بشكل ممتاز على جميع أحجام الشاشات، كما نعمل على تطبيق مخصص للهواتف.',
      popular: false
    }
  ];

  const categories = [
    { id: 'all', name: 'جميع الأسئلة', count: faqData.length },
    { id: 'general', name: 'عام', count: faqData.filter(item => item.category === 'general').length },
    { id: 'services', name: 'الخدمات', count: faqData.filter(item => item.category === 'services').length },
    { id: 'technical', name: 'تقني', count: faqData.filter(item => item.category === 'technical').length },
    { id: 'account', name: 'الحساب', count: faqData.filter(item => item.category === 'account').length }
  ];

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQ = faqData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const popularQuestions = faqData.filter(item => item.popular);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* العنوان الرئيسي */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <HelpCircle className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">الأسئلة الشائعة</h1>
            <p className="text-gray-600">ستجد هنا إجابات على الأسئلة الأكثر شيوعاً حول المنصة وخدماتها</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* شريط البحث */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث في الأسئلة الشائعة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* التصنيفات */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* الأسئلة الشائعة */}
        {searchQuery === '' && activeCategory === 'all' && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              الأسئلة الأكثر شيوعاً
            </h2>
            <div className="space-y-3">
              {popularQuestions.map((item) => (
                <div key={`popular-${item.id}`} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleItem(`popular-${item.id}`)}
                    className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                        <span className="font-medium text-gray-900">{item.question}</span>
                      </div>
                      {openItems.includes(`popular-${item.id}`) ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  {openItems.includes(`popular-${item.id}`) && (
                    <div className="px-4 pb-4">
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* جميع الأسئلة */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {activeCategory === 'all' ? 'جميع الأسئلة' : categories.find(c => c.id === activeCategory)?.name}
          </h2>
          <div className="space-y-3">
            {filteredFAQ.length > 0 ? (
              filteredFAQ.map((item) => (
                <div key={item.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full p-4 text-right hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{item.question}</span>
                      {openItems.includes(item.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  {openItems.includes(item.id) && (
                    <div className="px-4 pb-4">
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد نتائج</h3>
                <p className="text-gray-500">لم نجد أي أسئلة تطابق بحثك. جرب مصطلحات أخرى.</p>
              </div>
            )}
          </div>
        </div>

        {/* قسم الدعم */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">لم تجد ما تبحث عنه؟</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">تحدث معنا</h4>
              <p className="text-sm text-gray-600 mb-2">تواصل مع فريق الدعم</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                ابدأ محادثة
              </button>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">راسلنا</h4>
              <p className="text-sm text-gray-600 mb-2">أرسل استفسارك بالبريد</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                support@smartoffice.com
              </button>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-1">دليل المستخدم</h4>
              <p className="text-sm text-gray-600 mb-2">تصفح الدليل الشامل</p>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                اقرأ المزيد
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
