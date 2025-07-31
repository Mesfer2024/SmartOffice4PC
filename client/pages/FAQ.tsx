import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  Filter,
  MessageSquare,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  Star,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Video,
  ExternalLink,
  Headphones,
  Users,
  Shield,
  Zap,
  Globe,
  Smartphone,
  FileText,
} from "lucide-react";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const faqData = [
    {
      category: "الحساب والمصادق��",
      icon: Shield,
      color: "bg-blue-500",
      questions: [
        {
          id: 1,
          question: "كيف يمكنني إنشاء حساب جديد؟",
          answer:
            "لإنشاء حساب جديد، انقر على زر 'إنشاء حساب' في الصفحة الرئيسية، ثم املأ النموذ�� بمعلوماتك الأساسية: الاسم، البريد الإلكتروني، ورقم الهاتف. ستحتاج إلى التحقق من بريدك الإلكتروني قبل تفعيل الحساب.",
          helpful: 156,
          notHelpful: 8,
          tags: ["تسجيل", "حساب جديد", "تفعيل"],
        },
        {
          id: 2,
          question: "كيف يمكنني تغيير كلمة المرور؟",
          answer:
            "يمكنك تغيير كلمة المرور من خلال الانتقال إلى 'الإعدادات' ← 'الأمان والخصوصية' ← 'تغيير كلمة المرور'. ستحتاج إلى إدخال كلمة المرور الحالية والجديدة مرتين للتأكيد. تأكد من استخدام كلمة مرور قوية تحتوي على 8 أحرف على الأقل مع أرقام ورموز.",
          helpful: 234,
          notHelpful: 12,
          tags: ["كلمة المرور", "أمان", "تغيير"],
        },
        {
          id: 3,
          question: "ما هي المصادقة الثنائية وكيف أفعلها؟",
          answer:
            "المصادقة الثنائية هي طبقة حماية إضافية تتطلب كود تحقق من هاتفك بالإضافة لكلمة المرور. لتفعيلها، اذهب لتبويب الأمان في الإعدادات، وفعّل 'المصادقة الثنائية'. ستحتاج لتطبيق مثل Google Authenticator أو Authy.",
          helpful: 189,
          notHelpful: 15,
          tags: ["مصادقة ثنائية", "أمان", "حماية"],
        },
        {
          id: 4,
          question: "نسيت كلمة المرور، كيف أستردها؟",
          answer:
            "انقر على 'نسيت كلمة المرور' في صفحة تسجيل الدخول، وأدخل بريدك الإلكتروني. ستصلك رسالة تحتوي على رابط لإعادة تعيين كلمة المرور. الرابط صالح لمدة 24 ساعة فقط.",
          helpful: 298,
          notHelpful: 6,
          tags: ["نسيان كلمة المرور", "استرداد", "بريد إلكتروني"],
        },
      ],
    },
    {
      category: "الخدمات الأساسية",
      icon: Zap,
      color: "bg-green-500",
      questions: [
        {
          id: 5,
          question: "كيف أستخدم خدمة تحويل الصوت إلى نص؟",
          answer:
            "انتقل إلى صفحة 'تحويل الصوت إلى نص'، اخ��ر الملف الصوتي من جهازك أو سجل صوتك مباشرة، اختر لغة المحتوى، ثم انقر على 'بدء التحويل'. ستظهر النتيجة خلال ثوانٍ معدودة. يمكنك تحرير النص وتصديره بصيغ مختلفة.",
          helpful: 445,
          notHelpful: 23,
          tags: ["تحويل صوت", "نص", "تسجيل"],
        },
        {
          id: 6,
          question: "ما هي صيغ الملفات المدعومة؟",
          answer:
            "ندعم جميع صيغ الصوت الشائعة: MP3, WAV, M4A, FLAC, AAC, OGG وصيغ الفيديو: MP4, AVI, MOV, MKV, WMV. الحد الأقصى لحجم الملف هو 500 ميجابايت للصوت و2 جيجابايت للفيديو.",
          helpful: 367,
          notHelpful: 18,
          tags: ["صيغ الملفات", "دعم", "حجم الملف"],
        },
        {
          id: 7,
          question: "كيف أحسن دقة النتائج؟",
          answer:
            "للحصول على أفضل النتائج: (1) استخدم تسجيلات واضحة بدون ضوضاء خلفية، (2) اختر اللغة الصحيحة للمحتوى، (3) تأكد من جودة الصوت 16kHz أو أعلى، (4) تجنب الأماكن الصاخبة، (5) تحدث بوضوح وبسرعة معتدلة.",
          helpful: 512,
          notHelpful: 34,
          tags: ["دقة", "جودة", "تحسين"],
        },
        {
          id: 8,
          question: "كم من الوقت يستغرق تحويل الملف؟",
          answer:
            "متوسط وقت المعالجة هو 2-5 ثوانٍ لكل دقيقة من الصوت. الملفات الكبيرة قد تستغرق وقتاً أطول. ستحصل على إشعار عند اكتمال المعالجة، ويمكنك متابعة استخدام الموقع أثناء الانتظار.",
          helpful: 287,
          notHelpful: 19,
          tags: ["وقت المعالجة", "سرعة", "انتظار"],
        },
      ],
    },
    {
      category: "الخصوصية والبيانات",
      icon: Shield,
      color: "bg-purple-500",
      questions: [
        {
          id: 9,
          question: "ما البيانات التي يجمعها النظام؟",
          answer:
            "نجمع فقط البيانات الضرورية لتقديم الخدمة: معلومات الملف الشخصي، الملفات المرفوعة للمعالجة، سجل الاستخدام لتحسين الخدمة، وبيان��ت الأداء. جميع البيانات محمية بتشفير AES-256 ولا نشاركها مع طرف ثالث.",
          helpful: 198,
          notHelpful: 12,
          tags: ["خصوصية", "بيانات", "تشفير"],
        },
        {
          id: 10,
          question: "هل تحتفظون بالملفات بعد المعالجة؟",
          answer:
            "نحتفظ بالملفات لمدة 30 يوماً فقط لإتاحة إعادة التحميل، ثم تُحذف تلقائياً ونهائياً من خوادمنا. يمكنك حذف الملفات فوراً من حسابك في أي وقت. النصوص المنتجة تُحفظ في حسابك حتى تقوم بحذفها.",
          helpful: 267,
          notHelpful: 8,
          tags: ["حفظ الملفات", "حذف", "مدة الاحتفاظ"],
        },
        {
          id: 11,
          question: "كيف يمكنني حذف حسابي ��بياناتي؟",
          answer:
            "لحذف حسابك نهائياً، اذهب إلى الإعدادات ← الخصوصية ← حذف الحساب، أو تواصل مع فريق الدعم. سيتم حذف جميع بياناتك خلال 30 يوماً من تاريخ الطلب، ولن يمكن استرداد الحساب ��عد ذلك.",
          helpful: 145,
          notHelpful: 23,
          tags: ["حذف الحساب", "بيانات", "نهائي"],
        },
      ],
    },
    {
      category: "الدفع والاشتراكات",
      icon: Globe,
      color: "bg-orange-500",
      questions: [
        {
          id: 12,
          question: "ما هي الباقات المتاحة؟",
          answer:
            "نوفر ثلاث باقات: (1) المجانية: 30 دقيقة شهرياً، (2) الأساسية: 300 دقيقة شهرياً بـ 49 ريال، (3) المتقدمة: استخدام غير محدود بـ 149 ريال شهرياً مع ميزات إضافية مثل API ودعم أولوية.",
          helpful: 378,
          notHelpful: 15,
          tags: ["باقات", "أسعار", "اشتراك"],
        },
        {
          id: 13,
          question: "كيف يمكنني إلغاء الاشتراك؟",
          answer:
            "يمكنك إلغاء الاشتراك في أي وقت من الإعدادات ← الاشتراك ← إلغاء الاشتراك. ستبقى الخدمة فعالة حتى نهاية الفترة المدفوعة، ثم تعود للباقة المجانية تلقائياً.",
          helpful: 234,
          notHelpful: 11,
          tags: ["إلغاء اشتراك", "إنهاء", "باقة مجانية"],
        },
      ],
    },
    {
      category: "المشاكل التقنية",
      icon: Smartphone,
      color: "bg-red-500",
      questions: [
        {
          id: 14,
          question: "الملف لا يتم تحميله، ما الحل؟",
          answer:
            "تأكد من: (1) حجم الملف لا يتجاوز الحد المسموح، (2) صيغة الملف مدعومة، (3) استقرار الاتصال بالإنترنت، (4) تفريغ ذاكرة التخزين المؤقت للمتصفح، (5) تجربة متصفح آخر. إذا استمرت المشكلة، تواصل معنا.",
          helpful: 189,
          notHelpful: 45,
          tags: ["تحميل", "مشكلة", "ملف"],
        },
        {
          id: 15,
          question: "جودة التعرف على الصوت ضعيفة؟",
          answer:
            "لتحسين جودة التعرف: (1) تأكد من وضوح الصوت وخلوه من الضوضاء، (2) استخدم ميكروفون عالي الجودة، (3) اختر اللغة الصحيحة، (4) تجنب السرعة الزائدة في الكلام، (5) فعّل خيار 'تحسين الصوت' في الإعدادات.",
          helpful: 267,
          notHelpful: 28,
          tags: ["جودة الصوت", "تحسين", "تعرف"],
        },
      ],
    },
  ];

  const categories = [
    { id: "all", name: "جميع الفئات", icon: HelpCircle },
    ...faqData.map((cat) => ({
      id: cat.category,
      name: cat.category,
      icon: cat.icon,
    })),
  ];

  const filteredData = faqData.filter((category) => {
    if (selectedCategory === "all") return true;
    return category.category === selectedCategory;
  });

  const searchFilteredData = filteredData.map((category) => ({
    ...category,
    questions: category.questions.filter((q) =>
      searchQuery
        ? q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase()),
          )
        : true,
    ),
  }));

  const toggleExpand = (id: number) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const totalQuestions = faqData.reduce(
    (sum, cat) => sum + cat.questions.length,
    0,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6">
      <div>
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            إجابات شاملة على جميع أسئلتك حول استخدام المنصة وخدماتها المتقدمة
          </p>
          <div className="flex items-center justify-center space-x-6 space-x-reverse rtl:space-x-reverse mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {totalQuestions}
              </div>
              <div className="text-sm text-gray-600">سؤال</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {faqData.length}
              </div>
              <div className="text-sm text-gray-600">فئة</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-1">معدل الرضا:</div>
              <div className="text-2xl font-bold text-purple-600">97 %</div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <Card className="shadow-xl border-0 mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 relative">
                <Search className="absolute right-4 rtl:left-4 rtl:right-auto top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="ابحث في الأسئلة والإجابات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-12 rtl:pl-12 rtl:pr-4 text-right text-lg h-14"
                />
              </div>
              <div className="flex gap-3 overflow-x-auto">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={
                      selectedCategory === category.id ? "default" : "outline"
                    }
                    onClick={() => setSelectedCategory(category.id)}
                    className="whitespace-nowrap min-w-fit h-14"
                  >
                    <category.icon className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Content */}
        <div className="space-y-8">
          {searchFilteredData
            .filter((category) => category.questions.length > 0)
            .map((category, categoryIndex) => (
              <Card key={categoryIndex} className="shadow-xl border-0">
                <CardHeader
                  className={`bg-gradient-to-r from-${category.color.replace("bg-", "")}/20 to-${category.color.replace("bg-", "")}/10 border-b`}
                >
                  <CardTitle className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                    <div
                      className={`w-12 h-12 ${category.color} rounded-2xl flex items-center justify-center`}
                    >
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">
                        {category.category}
                      </h2>
                      <p className="text-gray-600 font-normal">
                        {category.questions.length} سؤال
                      </p>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-0">
                    {category.questions.map((faq, faqIndex) => (
                      <div
                        key={faq.id}
                        className={`border-b border-gray-100 ${faqIndex === category.questions.length - 1 ? "border-b-0" : ""}`}
                      >
                        <Button
                          variant="ghost"
                          onClick={() => toggleExpand(faq.id)}
                          className="w-full justify-between p-6 text-right h-auto hover:bg-gray-50"
                        >
                          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                              {faqIndex + 1}
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">
                              {faq.question}
                            </h3>
                          </div>
                          {expandedItems.includes(faq.id) ? (
                            <ChevronUp className="h-5 w-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500" />
                          )}
                        </Button>

                        {expandedItems.includes(faq.id) && (
                          <div className="px-6 pb-6">
                            <div className="bg-gray-50 rounded-2xl p-6 mb-4">
                              <p className="text-gray-800 leading-relaxed text-lg">
                                {faq.answer}
                              </p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                              {faq.tags.map((tag, tagIndex) => (
                                <Badge
                                  key={tagIndex}
                                  variant="secondary"
                                  className="bg-blue-100 text-blue-700"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            {/* Helpful/Not Helpful */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                                <span className="text-sm text-gray-600">
                                  هل كانت هذه الإجابة مفيدة؟
                                </span>
                                <div className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-green-600 hover:bg-green-50"
                                  >
                                    <ThumbsUp className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                                    {faq.helpful}
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 hover:bg-red-50"
                                  >
                                    <ThumbsDown className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                                    {faq.notHelpful}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>

        {/* No Results */}
        {searchFilteredData.every((cat) => cat.questions.length === 0) && (
          <Card className="shadow-xl border-0">
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                لم نجد نتائج
              </h3>
              <p className="text-gray-600 mb-6">
                جرب كلمات مفتاحية أخرى أو تصفح الفئات المختلفة
              </p>
              <Button onClick={() => setSearchQuery("")}>مسح البحث</Button>
            </CardContent>
          </Card>
        )}

        {/* Contact Support */}
        <Card className="shadow-xl border-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white mt-12">
          <CardContent className="p-8">
            <div className="text-center">
              <MessageSquare className="h-16 w-16 mx-auto mb-6 opacity-90" />
              <h3 className="text-2xl font-bold mb-4">لم تجد إجابة لسؤالك؟</h3>
              <p className="text-blue-100 mb-8 text-lg">
                فريق الدعم الفني متاح 24/7 لمساعدتك في حل أي مشكلة أو استفسار
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white/10 backdrop-blur border-white/20">
                  <CardContent className="p-6 text-center">
                    <MessageSquare className="h-8 w-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">محادثة مباشرة</h4>
                    <p className="text-sm text-blue-100 mb-4">
                      رد فوري من فريق الدعم
                    </p>
                    <Button variant="secondary" className="w-full">
                      بدء المحادثة
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur border-white/20">
                  <CardContent className="p-6 text-center">
                    <Mail className="h-8 w-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">البريد الإلكتروني</h4>
                    <p className="text-sm text-blue-100 mb-4">
                      support@smartoffice.com
                    </p>
                    <Button variant="secondary" className="w-full">
                      إرسال رسالة
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur border-white/20">
                  <CardContent className="p-6 text-center">
                    <Phone className="h-8 w-8 mx-auto mb-3" />
                    <h4 className="font-bold mb-2">الهاتف</h4>
                    <p className="text-sm text-blue-100 mb-4">
                      +966 11 123 4567
                    </p>
                    <Button variant="secondary" className="w-full">
                      اتصل بنا
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
            <CardContent className="p-6 text-center">
              <Video className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">دروس فيديو</h3>
              <p className="text-sm text-gray-600 mb-4">
                تعلم استخدام المنصة خطوة بخطوة
              </p>
              <Button variant="outline" className="w-full">
                <ExternalLink className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                مشاهدة الدروس
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
            <CardContent className="p-6 text-center">
              <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">دليل المستخدم</h3>
              <p className="text-sm text-gray-600 mb-4">
                دليل شامل لجميع الميزات والخدمات
              </p>
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                قراءة الدليل
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">منتدى المجتمع</h3>
              <p className="text-sm text-gray-600 mb-4">
                تواصل مع المستخدمين الآخرين
              </p>
              <Button variant="outline" className="w-full">
                <ExternalLink className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                زيارة المنتدى
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
