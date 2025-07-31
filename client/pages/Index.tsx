import React, { useState } from "react";
import { ModernDashboard } from "../components/ModernDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Bell,
  Calendar,
  Download,
  RefreshCw,
  Target,
  Brain,
  Mic,
  Languages,
  FileText,
  Eye,
  FolderOpen,
  Copy,
  Sparkles,
  CheckCircle,
  Smile,
  Image,
  Users,
  BarChart3,
  Settings,
  Shield,
  HelpCircle,
  Headphones,
  BookOpen,
  Phone,
  User,
  Monitor,
  Zap,
  Star,
  Activity,
  ChevronRight,
  Home,
  Bot,
  FileSearch,
} from "lucide-react";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("month");

  // Most used services data
  const mostUsedServices = [
    {
      name: "تحويل الصوت",
      percentage: 95,
      icon: Mic,
      link: "/speech-to-text",
      color: "text-green-600"
    },
    {
      name: "الترجمة",
      percentage: 87,
      icon: Languages,
      link: "/translation",
      color: "text-orange-600"
    },
    {
      name: "التلخيص",
      percentage: 78,
      icon: Copy,
      link: "/summarization",
      color: "text-blue-600"
    },
    {
      name: "تحليل النصوص",
      percentage: 65,
      icon: FileText,
      link: "/text-analysis",
      color: "text-purple-600"
    }
  ];

  // Services categorization based on sidebar structure
  const serviceCategories = [
    {
      id: "desktop",
      title: "صفحة سطح المكتب",
      description: "الواجهة الرئيسية والمركزية للنظام",
      icon: Home,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      features: [
        "لمحة عامة عن بيئة عمل المستخدم",
        "نقطة البداية لرحلة المستخدم",
        "تبويب فرعي للإحصائيات التفصيلية",
      ],
    },
    {
      id: "smart-services",
      title: "قائمة الخدمات الذكية",
      description: "مجموعة شاملة من الخدمات المتقدمة بالذكاء الاصطناعي",
      icon: Brain,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      services: [
        {
          name: "تحويل الصوت والفيديو إلى نص",
          icon: Mic,
          desc: "تحويل المحتوى الصوتي والمرئي إلى نصوص مكتوبة",
        },
        {
          name: "الترجمة",
          icon: Languages,
          desc: "تحويل النصوص بين اللغات المختلفة",
        },
        {
          name: "تحليل النصوص",
          icon: FileText,
          desc: "فهم محتوى النصوص واستخلاص المعلومات",
        },
        {
          name: "تحليل الصور",
          icon: Image,
          desc: "معالجة وتحليل المحتوى المرئي في الصور",
        },
        {
          name: "التصنيف الذكي",
          icon: FolderOpen,
          desc: "تصنيف البيانات أو المعلومات آلياً",
        },
        {
          name: "التلخيص",
          icon: Copy,
          desc: "است��راج الأفكار الرئيسية وتوليد ملخصات موجزة",
        },
        {
          name: "إنشاء محتوى ذكي",
          icon: Sparkles,
          desc: "مساعدة في توليد محتوى نصي إبداعي",
        },
        {
          name: "التعرف البصري على الحروف (OCR)",
          icon: Eye,
          desc: "استخلاص النصوص من الصور والمستندات",
        },
        {
          name: "التدقيق اللغوي",
          icon: FileSearch,
          desc: "تحسين جودة النصوص وتصحيح الأخطاء",
        },
        {
          name: "الردود الذكية",
          icon: Smile,
          desc: "توليد ردود سريعة ومناسبة على الاستفسارات",
        },
        {
          name: "إنشاء عروض تقديمية ذكية",
          icon: Monitor,
          desc: "مساعدة في إعداد عروض جذابة",
        },
      ],
    },
    {
      id: "assistants",
      title: "المساعدين الذكيين المتخصصين",
      description: "فريق من المساعدين الذكيين لدعم مجالات عمل متنوعة",
      icon: Bot,
      color: "text-green-600",
      bgColor: "bg-green-50",
      assistants: [
        "مساعد رقمي",
        "مساعد مهام",
        "مساعد مبيعات",
        "مساعد تسويق",
        "مساعد دعم فني",
        "مساعد استراتيجي",
        "مساعد الموارد ال��شرية",
        "مساعد الأمن السيبراني",
        "مساعد اللوائح والقوانين",
      ],
    },
    {
      id: "management",
      title: "التحليلات والإدارة",
      description: "أدوات متقدمة لإدارة النظام ومراقبة الأداء",
      icon: BarChart3,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      features: [
        "نظام الإحصائيات والإدارة",
        "مراقبة الخدمة",
        "إدارة المستخدمين",
        "إدارة الفواتير",
      ],
    },
    {
      id: "support",
      title: "المساعدة والدعم",
      description: "دعم شامل وإرشادات لضمان أفضل تجربة مستخدم",
      icon: Headphones,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      features: ["الأسئلة الشائعة", "دعم فني", "دليل المستخدم"],
    },
    {
      id: "settings",
      title: "الإعدادات",
      description: "تخصيص النظام حسب احتياجاتك وتفضيلاتك",
      icon: Settings,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      features: ["ملف التعريف والإعدادات", "الأمان والخصوصية", "تخصيص الواجهة"],
    },
  ];

  return (
    <ModernDashboard />
  );
}

function OldIndex() {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("month");

  // Most used services data
  const mostUsedServices = [
    {
      name: "تحويل الصوت",
      percentage: 95,
      icon: Mic,
      link: "/speech-to-text",
      color: "text-green-600"
    },
    {
      name: "الترجمة",
      percentage: 87,
      icon: Languages,
      link: "/translation",
      color: "text-orange-600"
    },
    {
      name: "التلخيص",
      percentage: 78,
      icon: Copy,
      link: "/summarization",
      color: "text-blue-600"
    },
    {
      name: "تحليل النصوص",
      percentage: 65,
      icon: FileText,
      link: "/text-analysis",
      color: "text-purple-600"
    }
  ];

  // Services categorization based on sidebar structure
  const serviceCategories = [
    {
      id: "desktop",
      title: "صفحة سطح المكتب",
      description: "الواجهة الرئيسية والمركزية للنظام",
      icon: Home,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      features: [
        "لمحة عامة عن بيئة عمل المستخدم",
        "نقطة البداية لرحلة المستخدم",
        "تبويب فرعي للإحصائيات التفصيلية",
      ],
    },
    {
      id: "smart-services",
      title: "قائمة الخدمات الذكية",
      description: "مجموعة شاملة من الخدمات المتقدمة بالذكاء الاصطناعي",
      icon: Brain,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      services: [
        {
          name: "تحويل الصوت والفيديو إلى نص",
          icon: Mic,
          desc: "تحويل المحتوى الصوتي والمرئي إلى نصوص مكتوبة",
        },
        {
          name: "الترجمة",
          icon: Languages,
          desc: "تحويل النصوص بين اللغات المختلفة",
        },
        {
          name: "تحليل النصوص",
          icon: FileText,
          desc: "فهم محتوى النصوص واستخلاص المعلومات",
        },
        {
          name: "تحليل الصور",
          icon: Image,
          desc: "معالجة وتحليل المحتوى المرئي في الصور",
        },
        {
          name: "التصنيف الذكي",
          icon: FolderOpen,
          desc: "تصنيف البيانات أو المعلومات آلياً",
        },
        {
          name: "التلخيص",
          icon: Copy,
          desc: "استخراج الأفكار الرئيسية وتوليد ملخصات موجزة",
        },
        {
          name: "إنشاء محتوى ذكي",
          icon: Sparkles,
          desc: "مساعدة في توليد محتوى نصي إبداعي",
        },
        {
          name: "التعرف البصري على الحروف (OCR)",
          icon: Eye,
          desc: "استخلاص النصوص من الصور والمستندات",
        },
        {
          name: "التدقيق اللغوي",
          icon: FileSearch,
          desc: "تحسين جودة النصوص وتصحيح الأخطاء",
        },
        {
          name: "الردود الذكية",
          icon: Smile,
          desc: "توليد ردود سريعة ومناسبة على الاستفسارات",
        },
        {
          name: "إنشاء عروض تقديمية ذكية",
          icon: Monitor,
          desc: "مساعدة في إعداد عروض جذابة",
        },
      ],
    },
    {
      id: "assistants",
      title: "المساعدين الذكيين المتخصصين",
      description: "فريق من المساعدين الذكيين لدعم مجالات عمل متنوعة",
      icon: Bot,
      color: "text-green-600",
      bgColor: "bg-green-50",
      assistants: [
        "مساعد رقمي",
        "مساعد مهام",
        "مساعد مبيعات",
        "مساعد تسويق",
        "مساعد دعم فني",
        "مساعد استراتيجي",
        "مساعد الموارد البشرية",
        "مساعد الأمن السيبراني",
        "مساعد اللوائح والقوانين",
      ],
    },
    {
      id: "management",
      title: "التحليلات والإدارة",
      description: "أدوات متقدمة لإدارة النظام ومراقبة الأداء",
      icon: BarChart3,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      features: [
        "نظام الإحصائيات والإدارة",
        "مراقبة الخدمة",
        "إدارة المستخدمين",
        "إدارة الفواتير",
      ],
    },
    {
      id: "support",
      title: "المساعدة والدعم",
      description: "دعم شامل وإرشادات لضمان أفضل تجربة مستخدم",
      icon: Headphones,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      features: ["الأسئلة الشائعة", "دعم فني", "دليل المستخدم"],
    },
    {
      id: "settings",
      title: "الإعدادات",
      description: "تخصيص النظام حسب احتياجاتك وتفضيلاتك",
      icon: Settings,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
      features: ["ملف التعريف والإعدادات", "الأمان والخصوصية", "تخصيص الواجهة"],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Enhanced Header Section */}
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-3xl border border-gray-200 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5"></div>
        <div className="relative z-10 p-8">
          {/* Top Section: Title and Quick Actions */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8">
            {/* Left: Title and Description */}
            <div className="flex items-center gap-6 flex-1">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl shadow-xl">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <div className="text-right">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                  المكتب الذكي: نبذة عامة
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  نظام متكامل يهدف إلى تسهيل العمل وتعزيز الأداء في بيئة العمل
                  المكتبي
                </p>
              </div>
            </div>

            {/* Right: Quick Stats */}
            <div className="flex gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-blue-600 mb-1">25+</div>
                <div className="text-xs text-gray-600 font-medium">
                  خدمة ذكية
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-green-600 mb-1">9</div>
                <div className="text-xs text-gray-600 font-medium">
                  مساعد متخصص
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  24/7
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  دعم متاح
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Integrated Controls */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-md">
            <div className="flex flex-col lg:flex-row items-center gap-4">
              {/* Left: Search */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none rtl:left-0 rtl:right-auto rtl:pl-4 rtl:pr-0">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <Input
                  placeholder="ابحث في الخدمات والمزايا..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-12 pl-4 py-3 rounded-xl border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 bg-gray-50 text-base"
                />
              </div>

              {/* Center: Filters and Actions */}
              <div className="flex items-center gap-3">
                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-36 border-gray-200 rounded-xl bg-gray-50 hover:bg-white transition-colors">
                    <Calendar className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0 text-gray-500" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border shadow-xl">
                    <SelectItem value="overview">نظرة عامة</SelectItem>
                    <SelectItem value="services">الخدمات</SelectItem>
                    <SelectItem value="assistants">المساعدين</SelectItem>
                    <SelectItem value="management">الإدارة</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  size="sm"
                  className="px-4 py-2 rounded-xl border-gray-200 bg-gray-50 hover:bg-white text-gray-700 transition-colors"
                >
                  <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  دليل المستخدم
                </Button>
              </div>

              {/* Right: Notifications and Actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="px-3 py-2 rounded-xl border-gray-200 bg-gray-50 hover:bg-white text-gray-700 transition-colors"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="px-4 py-2 rounded-xl border-gray-200 bg-gray-50 hover:bg-white text-gray-700 transition-colors relative"
                >
                  <Bell className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  <span className="hidden md:inline">��لإشعارات</span>
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    3
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Description */}
      <Card className="shadow-lg bg-white border border-gray-200">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ما هو المكتب الذكي؟
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
              المكتب الذكي هو نظام متكامل يهدف إلى تسهيل العمل وتعزيز الأداء
              للمستخدمين في بيئة العمل المكتبي. يوفر النظام مجموعة واسعة من
              الخدمات المتقدمة، معتمداً على إمكانات الذكاء الاصطناعي لتبسيط
              المهام وتحليل البيانات.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Services Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceCategories.map((category, index) => (
          <Card
            key={category.id}
            className="shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 group"
          >
            <CardHeader className={`${category.bgColor} rounded-t-xl pb-4`}>
              <CardTitle className="flex items-center gap-3">
                <div className="p-3 bg-white/80 rounded-xl shadow-sm">
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors">
                    {category.title}
                  </h3>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-600 mb-4 leading-relaxed">
                {category.description}
              </p>

              {/* Services List */}
              {category.services && (
                <div className="space-y-3">
                  {category.services
                    .slice(0, 4)
                    .map((service, serviceIndex) => (
                      <div
                        key={serviceIndex}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <service.icon className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm text-gray-800">
                            {service.name}
                          </p>
                          <p className="text-xs text-gray-600">
                            {service.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  {category.services.length > 4 && (
                    <div className="text-center pt-2">
                      <span className="text-sm text-blue-600 font-medium">
                        +{category.services.length - 4} خدمات أخرى
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Assistants List */}
              {category.assistants && (
                <div className="grid grid-cols-1 gap-2">
                  {category.assistants
                    .slice(0, 5)
                    .map((assistant, assistantIndex) => (
                      <div
                        key={assistantIndex}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Bot className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-gray-700">
                          {assistant}
                        </span>
                      </div>
                    ))}
                  {category.assistants.length > 5 && (
                    <div className="text-center pt-2">
                      <span className="text-sm text-green-600 font-medium">
                        +{category.assistants.length - 5} مساعدين آخرين
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Features List */}
              {category.features && (
                <div className="space-y-2">
                  {category.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-gray-200">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-medium w-full justify-between"
                >
                  استكشف المزيد
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <Card className="shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
        <CardContent className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">
            ابدأ رحلتك مع المكتب الذكي
          </h2>
          <p className="text-lg mb-6 opacity-90">
            اكتشف كيف يمكن للذكاء الاصطناعي أن يحول طريقة عملك ويزيد من إنتاجيتك
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8"
            >
              جرب الخدمات الآن
              <Zap className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600 font-bold px-8"
            >
              اطلع على الدليل
              <BookOpen className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
