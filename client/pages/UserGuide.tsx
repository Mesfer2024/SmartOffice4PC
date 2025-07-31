import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Search,
  PlayCircle,
  Zap,
  Settings,
  AlertTriangle,
  Download,
  Video,
  FileText,
  ExternalLink,
  Clock,
  CheckCircle,
  ChevronRight,
  User,
  Mic,
  Languages,
  Sparkles,
  Edit,
  Eye,
  Presentation,
  CalendarDays,
  UserCheck,
  Heart,
  Shield,
  Globe,
  Smartphone,
  Headphones,
  Monitor,
  Printer,
  Cloud,
  Database,
  Code,
} from "lucide-react";

export default function UserGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState("getting-started");

  const guideContent = [
    {
      id: "getting-started",
      title: "البدء السريع",
      icon: PlayCircle,
      color: "bg-blue-500",
      estimatedTime: "10 دقائق",
      difficulty: "مبتدئ",
      sections: [
        {
          title: "إنشاء حساب جديد",
          content:
            "تعلم كيفية إنشاء حسابك الأول في المنصة والبدء في استخدام الخدمات الذكية.",
          steps: [
            "انتقل إلى الصفحة الرئيسية وانقر ��لى 'إنشاء حساب جديد'",
            "املأ النموذج بمعلو��اتك: الاسم، البريد الإلكتروني، رقم الهاتف",
            "اختر كلمة مرور قوية (8 أحرف على الأقل مع أرقام ورموز)",
            "تحقق من بريدك الإلكتروني وانقر على رابط التفعيل",
            "أكمل معلومات ملفك الشخصي واختر تفضيلاتك",
            "ابدأ استكشاف الخدمات المتاحة",
          ],
          tips: [
            "استخدم بريد إلكتروني يمكنك الوصول إليه بسهولة",
            "احفظ كلمة المرور في مكان آمن",
            "فعّل المصادقة الثنائية لمزيد من الأمان",
          ],
        },
        {
          title: "جولة في الواجهة الرئيسية",
          content:
            "تعرف على عناصر الواجهة الأساسية وكيفية التنقل بين الخدمات المختلفة.",
          steps: [
            "القائمة الجانبية: تحتوي على جميع الخدمات والأدوات",
            "الشريط العلوي: البحث، الإشعارات، وإعدادات الحساب",
            "المنطقة الرئيسية: عرض المحتوى والأ��وات النشطة",
            "شريط الحالة: معلومات عن العمليات الجارية",
            "الاختصارات السريعة: للوصول المباشر للمهام الشائعة",
          ],
          tips: [
            "استخدم اختصارات لوحة المفاتيح للتنقل السريع",
            "خصص القائمة الجانبية حسب احتياجاتك",
            "فعّل الإشعارات للبقاء على اطلاع",
          ],
        },
      ],
    },
    {
      id: "core-services",
      title: "الخدمات الأساسية",
      icon: Zap,
      color: "bg-green-500",
      estimatedTime: "30 دقيقة",
      difficulty: "متوسط",
      sections: [
        {
          title: "تحويل الصوت إلى نص",
          content:
            "دليل شامل لاستخدام خدمة تحويل الملفات الصو��ية والمرئية إلى نصوص مكتوبة بدقة عالية.",
          steps: [
            "اذهب إلى صفحة 'تحويل الصوت إلى نص' من القائمة الرئيسية",
            "اختر طريقة الإدخال: رفع ملف أو تسجيل مباشر",
            "للرفع: انقر 'رفع ملف' و��ختر الملف من جهازك",
            "للتسجيل: انقر 'تسجيل الآن' واسمح بالوصول للميكروفون",
            "اختر لغة المحتوى الصوتي من القائمة المنسدلة",
            "حدد الإعدادات المتقدمة: فصل المتحدثين، إزالة الضوضاء، سرعة المعالجة",
            "انقر 'بدء التحويل' وانتظر اكتمال العملية",
            "راجع النص المنتج وحرره إذا لزم الأمر",
            "احفظ النتيجة أو صدّرها بالصيغة المطلوبة (TXT, DOCX, PDF)",
          ],
          tips: [
            "للحصول على أفضل النتائج، استخدم ملفات صوتية واضحة",
            "تأكد من اختيار اللغة الصحيحة للمحتوى",
            "استخدم ميكروفون عالي الجودة للتس��يل المباشر",
            "تجنب الضوضاء الخلفية قدر الإمكان",
          ],
        },
        {
          title: "الترجمة الذكية",
          content:
            "كيفية ترجمة النصوص بين اللغات المختلفة بدقة عالية وسرعة فائقة.",
          steps: [
            "انتقل إلى صفحة 'الترجمة الذكية'",
            "اختر لغة النص الأصلي من القائمة اليمنى",
            "اختر اللغة المطلوب التر��مة إليها من القائمة اليسرى",
            "اكتب أو الصق النص في المربع المخصص",
            "انقر 'ترجمة' للحصول على النتيجة فوراً",
            "استخدم أدوات التحرير لتحسين الترجمة",
            "احفظ الترجمة في مكتبتك الشخصية للرجوع إليها لاحقاً",
          ],
          tips: [
            "يمكن ترجمة النصوص الطويلة تلقائياً",
            "استخدم خاصية 'التشكيل التلقائي' للنصوص العربية",
            "راجع الترجمة للتأكد من دقة المعنى",
          ],
        },
        {
          title: "إنتاج المحتوى الذكي",
          content: "استخدم الذكاء الاصطناعي لإنشاء محتوى متنوع وعالي الجودة.",
          steps: [
            "اذهب إلى صفحة 'إنتاج المحتوى'",
            "اختر نوع المحتوى المطلوب: مقال، تقرير، رسالة، إعلان",
            "أدخل الموضوع أو الكلمات المفتاحية",
            "حدد الطول المطلوب والأسلوب (رسمي، ودود، تقني)",
            "اختر اللغة المطلوبة",
            "انقر 'إنشاء المحتوى' وانتظر النتيجة",
            "راجع المحتوى وحرره حسب الحاجة",
            "احفظ أو صدّر المحتوى النهائي",
          ],
          tips: [
            "كن محدداً في الوصف للحصول على نتائج أفضل",
            "استخدم الكلمات الم��تاحية ذا�� ا��صلة",
            "يمكن تعديل المحتوى المنتج حسب احتياجاتك",
          ],
        },
      ],
    },
    {
      id: "advanced-tools",
      title: "الأدوات المتقدمة",
      icon: Settings,
      color: "bg-purple-500",
      estimatedTime: "45 دقيقة",
      difficulty: "متقدم",
      sections: [
        {
          title: "إدارة الاجتماعات الذكية",
          content:
            "نظام متكامل لإدارة الاجتماعات وتسجيلها واستخراج المهام والقرارات تلقائياً.",
          steps: [
            "أنشئ اجتماع جديد من صفحة 'إدارة الاجتماعات'",
            "أضف عنوان الاجتماع والوصف",
            "حدد التاريخ والوقت ومدة الاجتماع المتوقعة",
            "أضف المشاركين عبر البريد الإلكتروني",
            "اختر مكان الاجتماع (حضوري أو افتراضي)",
            "ابدأ التسجيل أثناء الاجتماع بالنقر على 'بدء التسجيل'",
            "دع النظام ي��ول الحوار إلى نص ويحدد المتحدثين",
            "بعد انتهاء الاجتماع، راجع الملخص التلقائي",
            "استخرج المهام والقرارات والإجراءات المطلوبة",
            "أرسل التقرير للمشاركين تلقائياً",
          ],
          tips: [
            "تأكد من جودة الصوت في قاعة الاجتماع",
            "استخدم ميكروفون مركزي إذا أمكن",
            "قم بمراجعة الملخص قبل الإرسال",
          ],
        },
        {
          title: "تحليل المشاعر المتقدم",
          content:
            "حلل مشاعر النصوص واحصل على تقارير مفصلة عن المزاج العام والاتجاهات.",
          steps: [
            "ادخل إلى صفحة 'تحليل المشاعر'",
            "أدخل النص المراد تحليله أو ارفع ملف نصي",
            "اختر نوع التحليل: بسيط (إيجابي/سلبي/محايد) أو مفصل",
            "للتحليل المفصل، حدد الجوانب المطلوب تحليلها",
            "انقر 'بدء التحليل' وانتظر النتائج",
            "استعرض التقرير الشامل بالنسب والرس��م البيانية",
            "احفظ التقرير أو صدّره للاستخدام في العروض",
          ],
          tips: [
            "النصوص الأطول تعطي نتائج أكثر دقة",
            "يمكن تحليل ال��شاعر بعدة لغات",
            "استخدم النتائج لتحسين المحتوى والخدمات",
          ],
        },
      ],
    },
    {
      id: "troubleshooting",
      title: "استكشاف الأخطاء",
      icon: AlertTriangle,
      color: "bg-red-500",
      estimatedTime: "20 دقيقة",
      difficulty: "متوسط",
      sections: [
        {
          title: "مشاكل رفع الملفات",
          content: "حلول للمشاكل الشائعة في تحميل ورفع الملفات إلى المنصة.",
          steps: [
            "تحقق من حجم الملف - الحد الأقصى 500 ميجابايت للصوت و2 جيجابايت للفيديو",
            "تأكد من أن صيغة الملف مدعومة (MP3, WAV, MP4, إلخ)",
            "جرب ضغط الملف إذا كان كبير الحجم",
            "تأكد من استقرار الاتصال بالإن��رنت",
            "أعد تسمية الملف إذا كان يحتوي على رمو�� خاصة",
            "امسح ذاكرة التخزين المؤقت للمتصفح",
            "جرب متصفح آخر إذا استمرت المشكلة",
            "تأكد من وجود مساحة كافية على القرص الصلب",
          ],
          tips: [
            "استخدم أسماء ملفات باللغة الإنجليزية فقط",
            "تجنب المسافات والرموز ال��اصة في أسماء الملفات",
            "للملفات الكبيرة، استخدم خاصية 'الرفع المتقدم'",
          ],
        },
        {
          title: "مشاكل جودة الصوت والتعرف",
          content: "كيفية حل مشاكل جودة التسجيل والتعرف على الكلام.",
          steps: [
            "تحقق من عمل الميكروفون بشكل صحيح",
            "اختبر مستوى الصوت قبل بدء التسجيل",
            "تجنب الأماكن الصاخبة والضوضاء الخلفية",
            "استخدم سماعة رأس بميكروفون للجودة الأفضل",
            "تحدث بوضوح وبسرعة معتدلة",
            "اختر اللغة الصحيحة في إعدادا�� التعرف",
            "��عّل خاصية 'تحسين الصوت' في الإعدادات المتقدمة",
            "للتسجي��ات الطويلة، خذ فترات راحة قصيرة",
          ],
          tips: [
            "سجل عينة قصيرة أولاً لاخت��ار الجودة",
            "تجنب الكلمات السريعة والمتداخلة",
            "استخدم خاصية 'فصل المتحدثين' للمحادثات",
          ],
        },
      ],
    },
  ];

  const quickActions = [
    {
      title: "تحميل دليل PDF",
      description: "احصل على النسخة الكاملة للطباعة",
      icon: Download,
      action: "download",
    },
    {
      title: "دروس فيديو",
      description: "شاهد الدروس التفاعلية",
      icon: Video,
      action: "videos",
    },
    {
      title: "الدعم المباشر",
      description: "تحدث مع فريق الدعم",
      icon: Headphones,
      action: "support",
    },
  ];

  const filteredContent = guideContent.filter((section) =>
    searchQuery
      ? section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.sections.some(
          (subsection) =>
            subsection.title
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            subsection.content
              .toLowerCase()
              .includes(searchQuery.toLowerCase()),
        )
      : true,
  );

  const currentSection = guideContent.find(
    (section) => section.id === selectedSection,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <div className="p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            دليل المستخدم الشامل
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تعلم كيفية استخدام جميع ميزات المنصة خطوة بخطوة مع أمثلة عملية
            ونصائح مفيدة
          </p>
        </div>

        {/* Search Bar */}
        <Card className="shadow-xl border-0 mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute right-4 rtl:left-4 rtl:right-auto top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="ابحث في دليل المستخدم..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-12 rtl:pl-12 rtl:pr-4 text-right text-lg h-14"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="shadow-xl border-0 sticky top-6">
              <CardHeader className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-t-lg">
                <CardTitle>جدول المحتويات</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <nav className="space-y-0">
                  {filteredContent.map((section, index) => (
                    <Button
                      key={section.id}
                      variant={
                        selectedSection === section.id ? "default" : "ghost"
                      }
                      onClick={() => setSelectedSection(section.id)}
                      className={`w-full justify-start text-right h-auto p-4 border-b border-gray-100 ${
                        selectedSection === section.id
                          ? "bg-blue-50 text-blue-700 border-r-4 border-r-blue-500"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse w-full">
                        <div
                          className={`w-8 h-8 ${section.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                        >
                          <section.icon className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 text-right">
                          <div className="font-semibold">{section.title}</div>
                          <div className="text-xs text-gray-500">
                            {section.estimatedTime} • {section.difficulty}
                          </div>
                        </div>
                      </div>
                    </Button>
                  ))}
                </nav>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-xl border-0 mt-6">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-t-lg">
                <CardTitle>إجراءات سريعة</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start text-right h-auto p-4"
                  >
                    <action.icon className="h-5 w-5 ml-3 rtl:mr-3 rtl:ml-0" />
                    <div className="text-right">
                      <div className="font-semibold">{action.title}</div>
                      <div className="text-xs text-gray-500">
                        {action.description}
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {currentSection && (
              <div className="space-y-8">
                {/* Section Header */}
                <Card className="shadow-xl border-0">
                  <CardHeader
                    className={`bg-gradient-to-r from-${currentSection.color.replace("bg-", "")}/20 to-${currentSection.color.replace("bg-", "")}/10`}
                  >
                    <CardTitle className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                      <div
                        className={`w-16 h-16 ${currentSection.color} rounded-2xl flex items-center justify-center`}
                      >
                        <currentSection.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold">
                          {currentSection.title}
                        </div>
                        <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse mt-2">
                          <Badge
                            variant="secondary"
                            className="bg-blue-100 text-blue-700"
                          >
                            <Clock className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                            {currentSection.estimatedTime}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className="bg-green-100 text-green-700"
                          >
                            <User className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                            {currentSection.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                </Card>

                {/* Section Content */}
                {currentSection.sections.map((subsection, index) => (
                  <Card key={index} className="shadow-xl border-0">
                    <CardHeader className="bg-gray-50">
                      <CardTitle className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <div className="text-2xl font-bold text-gray-900">
                          {subsection.title}
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                      <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        {subsection.content}
                      </p>

                      {/* Steps */}
                      <div className="mb-8">
                        <h4 className="text-xl font-bold text-gray-900 mb-6">
                          خطوات التنفيذ:
                        </h4>
                        <div className="space-y-4">
                          {subsection.steps.map((step, stepIndex) => (
                            <div
                              key={stepIndex}
                              className="flex items-start space-x-4 space-x-reverse rtl:space-x-reverse p-4 bg-blue-50 rounded-xl border border-blue-100"
                            >
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {stepIndex + 1}
                              </div>
                              <p className="text-gray-800 leading-relaxed">
                                {step}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tips */}
                      {subsection.tips && (
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
                          <h4 className="text-lg font-bold text-green-800 mb-4 flex items-center">
                            <CheckCircle className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                            نصائح مهمة:
                          </h4>
                          <ul className="space-y-2">
                            {subsection.tips.map((tip, tipIndex) => (
                              <li
                                key={tipIndex}
                                className="flex items-start space-x-3 space-x-reverse rtl:space-x-reverse text-green-700"
                              >
                                <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            موارد إضافية مفي��ة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
              <CardContent className="p-6 text-center">
                <Video className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <div className="font-bold text-gray-900 mb-2">
                  دروس فيديو تفاعلية
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  شاهد الدروس العملية خطوة بخطوة
                </p>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  مشاهدة
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
              <CardContent className="p-6 text-center">
                <Code className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <div className="font-bold text-gray-900 mb-2">وثائق API</div>
                <p className="text-sm text-gray-600 mb-4">
                  للمطورين: دليل استخدام واجهات البر��جة
                </p>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  الوثائق
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
              <CardContent className="p-6 text-center">
                <FileText className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="font-bold text-gray-900 mb-2">قوالب جاهزة</div>
                <p className="text-sm text-gray-600 mb-4">
                  نماذج وقوالب لتسريع عملك
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  تحميل
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow border-0">
              <CardContent className="p-6 text-center">
                <Headphones className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <div className="font-bold text-gray-900 mb-2">دعم مباشر</div>
                <p className="text-sm text-gray-600 mb-4">
                  تحدث مع خبرائنا لحل مشاكلك
                </p>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  تواصل
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Progress Indicator */}
        <Card className="shadow-xl border-0 mt-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="p-8 text-center">
            <BookOpen className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <div className="text-2xl font-bold mb-4">
              هل استفدت من هذا الدليل؟
            </div>
            <p className="text-blue-100 mb-6 text-lg">
              ساعدنا في تحسين المحتوى بتقييمك وملاحظاتك
            </p>
            <div className="flex items-center justify-center space-x-4 space-x-reverse rtl:space-x-reverse">
              <Button variant="secondary" className="bg-white text-blue-600">
                ★★★★★ ممتاز
              </Button>
              <Button variant="outline" className="border-white text-white">
                إرسال ملاحظات
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
