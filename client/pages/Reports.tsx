import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  FileText,
  Mic,
  Sparkles,
  Edit,
  Eye,
  Monitor,
  CalendarDays,
  UserCheck,
  Languages,
  Heart,
  Clock,
  Target,
  Globe,
  CheckCircle,
  Settings,
  Star,
  Award,
  BarChart3 as PieChart,
  TrendingUp as LineChart,
  Shield,
  Database,
  Network,
  Layers,
  Zap,
  Building,
  MessageSquare,
  Brain,
  Cpu,
  HardDrive,
  Copy,
  FileSearch,
  Image,
  FolderOpen,
} from "lucide-react";

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedService, setSelectedService] = useState("all");

  // Overall System KPIs
  const overallKPIs = [
    {
      title: "إجمالي العمليات",
      value: "187,459",
      change: "+18.2%",
      trend: "up",
      icon: Activity,
      color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
      title: "المستخدمين ��لنشطين",
      value: "12,847",
      change: "+12.5%",
      trend: "up",
      icon: Users,
      color: "text-green-600 bg-green-50 border-green-200",
    },
    {
      title: "معدل النجاح الإجمالي",
      value: "97.2%",
      change: "+2.1%",
      trend: "up",
      icon: CheckCircle,
      color: "text-purple-600 bg-purple-50 border-purple-200",
    },
    {
      title: "متوسط وقت الاستجابة",
      value: "1.8s",
      change: "-15.3%",
      trend: "up",
      icon: Clock,
      color: "text-orange-600 bg-orange-50 border-orange-200",
    },
  ];

  // Service-specific comprehensive statistics
  const serviceComprehensiveStats = [
    {
      id: "speech-to-text",
      name: "تحويل الصوت والفيديو إلى نص",
      icon: Mic,
      mainStats: {
        processed: "2,847",
        hours: "124",
        accuracy: "98.5%",
        speakers: "36",
        avgTime: "2.3 ��انية",
        languages: "15",
        satisfaction: "94",
      },
      description: "خدمة تحويل الملفات ا��صوتية والمرئية إلى نصوص مكتوبة",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      usage: 89,
      satisfaction: 94,
    },
    {
      id: "translation",
      name: "الترجمة الذكية",
      icon: Languages,
      mainStats: {
        translated: "5,247",
        accuracy: "96.8%",
        languages: "18",
        users: "1,234",
        avgTime: "1.2 ثانية",
        dailyTranslations: "247",
        satisfaction: "94",
      },
      description: "ترجمة النصوص بين اللغات المختلفة بدقة عالية",
      color: "from-cyan-500 to-cyan-600",
      bgColor: "bg-cyan-50",
      borderColor: "border-cyan-200",
      usage: 85,
      satisfaction: 94,
    },
    {
      id: "content-generation",
      name: "إبداع المحتوى",
      icon: Sparkles,
      mainStats: {
        generated: "7,249",
        types: "15",
        satisfaction: "89",
        languages: "12",
        avgLength: "350 كلمة",
        avgTime: "1.8 ثانية",
      },
      description: "إنتاج محتوى ذكي ��استخدام تقنيات الذكاء الاصطناعي",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      usage: 82,
      satisfaction: 89,
    },
    {
      id: "summarization",
      name: "التلخيص الذكي",
      icon: FileText,
      mainStats: {
        summarized: "4,125",
        compression: "87%",
        wordsPerDay: "2,800",
        users: "456",
        avgLength: "150 كلمة",
        types: "5",
        satisfaction: "91",
      },
      description: "تلخيص النصو�� الطويلة واستخراج المعلومات ��لأساسية",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      usage: 76,
      satisfaction: 91,
    },
    {
      id: "grammar-check",
      name: "المدقق اللغوي والنحوي",
      icon: Edit,
      mainStats: {
        checked: "3,845",
        corrected: "12,467",
        accuracy: "96.8%",
        errorTypes: "4",
        avgErrors: "3.2 خطأ",
        avgTime: "1.1 ثانية",
        satisfaction: "96",
      },
      description: "تدقيق النصوص وتصحيح الأخطاء اللغوية والإملائية",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      usage: 71,
      satisfaction: 96,
    },
    {
      id: "entity-recognition",
      name: "التعرف على ال��يانات",
      icon: Eye,
      mainStats: {
        analyzed: "5,672",
        entities: "18,934",
        accuracy: "95.2%",
        types: "8",
        avgEntities: "3.3 كيان",
        avgTime: "0.9 ثانية",
        satisfaction: "92",
      },
      description: "استخراج وتصنيف الكيانات من النصوص",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      usage: 64,
      satisfaction: 92,
    },
    {
      id: "presentation-creator",
      name: "إنشاء العروض التقديمية",
      icon: Monitor,
      mainStats: {
        presentations: "1,245",
        slides: "18,670",
        templates: "4",
        satisfaction: "92",
        avgSlides: "15 شريحة",
        avgTime: "45 ثانية",
      },
      description: "إنشاء عروض تق��يمية احترافية تلقائياً",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
      usage: 58,
      satisfaction: 92,
    },
    {
      id: "meeting-management",
      name: "إدارة الاجتم��عات",
      icon: CalendarDays,
      mainStats: {
        meetings: "567",
        tasks: "2,134",
        attendance: "89%",
        completion: "76%",
        avgDuration: "45 دقيقة",
        avgParticipants: "8 أشخاص",
        satisfaction: "87",
      },
      description: "إدارة شاملة للاجتماعات واستخراج المهام",
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
      usage: 67,
      satisfaction: 87,
    },
    {
      id: "committee-management",
      name: "إدارة اللجان",
      icon: UserCheck,
      mainStats: {
        committees: "47",
        members: "324",
        decisions: "1,856",
        efficiency: "82%",
        avgMembers: "6.9 عضو",
        taskCompletion: "78%",
        satisfaction: "85",
      },
      description: "نظام متكامل لإدارة اللجان والقرارات",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      usage: 73,
      satisfaction: 85,
    },
    {
      id: "sentiment-analysis",
      name: "تحليل ��لمشاعر",
      icon: Heart,
      mainStats: {
        analyzed: "6,891",
        accuracy: "94.3%",
        words: "15,247",
        emotions: "8",
        avgTime: "0.8 ثانية",
        positive: "67%",
        satisfaction: "88",
      },
      description: "تحليل المشاعر والعواطف في النصوص",
      color: "from-rose-500 to-rose-600",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
      usage: 62,
      satisfaction: 88,
    },

    {
      id: "entity-recognition",
      name: "استخراج الكيانات",
      icon: FileText,
      mainStats: {
        analyzed: "1,287",
        insights: "4,234",
        accuracy: "94.8",
        categories: "12",
        avgTime: "1.5 ثانية",
        keywords: "8,945",
        satisfaction: "93",
      },
      description: "تحليل وفهم محت��ى النصوص و��ستخراج المعاني",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      usage: 75,
      satisfaction: 93,
    },
    {

      mainStats: {
        processed: "945",
        enhanced: "3,456",
        formats: "12",
        filters: "25",
        avgTime: "3.2 ثان��ة",
        quality: "96",
        satisfaction: "94",
      },

      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      usage: 68,
      satisfaction: 94,
    },
    {
      id: "smart-classification",
      name: "التصنيف الذكي",
      icon: FolderOpen,
      mainStats: {
        classified: "834",
        categories: "18",
        accuracy: "93.7",
        autoSorted: "2,345",
        avgTime: "1.8 ثانية",
        efficiency: "91",
        satisfaction: "90",
      },
      description: "تصنيف وتنظي�� الملفات والمستندات تلقائياً",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      usage: 65,
      satisfaction: 90,
    },
  ];

  // System performance metrics
  const systemMetrics = [
    {
      name: "استخدام المعالج",
      value: 68,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "استخدام الذاكرة",
      value: 72,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "حركة الشبكة",
      value: 45,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "التخزين ��لمستخدم",
      value: 58,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  // All services sorted by usage for comprehensive statistics
  const topServices = serviceComprehensiveStats.sort(
    (a, b) => b.usage - a.usage,
  );

  // Recent activities
  const recentActivities = [
    {
      service: "تحويل الصوت إلى نص",
      action: "معالجة 145 ملف جديد",
      time: "منذ 5 دقائق",
      status: "success",
    },
    {
      service: "الترجمة الذكية",
      action: "ترجمة 89 نص",
      time: "��نذ 12 دقيقة",
      status: "success",
    },
    {
      service: "��ن��اج المحتوى",
      action: "إنشاء 23 محتوى جديد",
      time: "منذ 18 دق��قة",
      status: "success",
    },
    {
      service: "التدقيق اللغوي",
      action: "تصحيح 156 نص",
      time: "منذ 25 دقيقة",
      status: "success",
    },
    {
      service: "إدارة الاجتما��ات",
      action: "جدولة 8 اجتماعات جديدة",
      time: "منذ 32 دقي��ة",
      status: "success",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Enhanced Header */}
      <div className="relative bg-white border-b border-gray-200 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="relative py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-xl">
                  <BarChart3 className="h-10 w-10 text-white" />
                  <div className="absolute -top-2 -right-2 rtl:-left-2 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-3 w-3 text-white" />
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                  التقارير والإحصائيات
                </h1>
                <p className="text-lg text-gray-600 mt-2 max-w-2xl">
                  ل��حة تحكم شاملة ومفصلة لجميع إحصائيات وأداء خدمات المكتب الذكي
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">آخر 7 أيا��</SelectItem>
                  <SelectItem value="30d">آخر 30 يو��</SelectItem>
                  <SelectItem value="90d">آخر 90 يوم</SelectItem>
                  <SelectItem value="1y">آخر سنة</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                تحديث
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                تصدير
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-8">
        {/* OCR Quick Stats Card */}
        <Card className="border-blue-200 bg-white/70 backdrop-blur-sm shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse text-blue-700">
              <BarChart3 className="h-5 w-5" />
              <span>إحصائيات سريعة - الخدمات الأساسية</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <span className="text-sm font-medium">
                  الصور المعالجة اليوم
                </span>
                <span className="text-xl font-bold text-blue-600">156</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
                <span className="text-sm font-medium">معدل الدقة</span>
                <span className="text-xl font-bold text-green-600">96.2%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                <span className="text-sm font-medium">متوسط وقت المعالجة</span>
                <span className="text-xl font-bold text-orange-600">
                  3.1 ثانية
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                <span className="text-sm font-medium">النصوص المستخرجة</span>
                <span className="text-xl font-bold text-purple-600">2,847</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overall KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overallKPIs.map((kpi, index) => (
            <Card
              key={index}
              className={`${kpi.color} bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {kpi.title}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-3xl font-bold text-gray-900">
                        {kpi.value}
                      </p>
                      <Badge
                        variant={kpi.trend === "up" ? "default" : "secondary"}
                        className={`${kpi.trend === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"} text-xs`}
                      >
                        {kpi.change}
                      </Badge>
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center`}
                  >
                    {kpi.icon ? (
                      <kpi.icon className="h-6 w-6" />
                    ) : (
                      <Activity className="h-6 w-6" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="comprehensive" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/50 backdrop-blur-sm">
            <TabsTrigger
              value="comprehensive"
              className="flex items-center gap-2"
            >
              <Layers className="h-4 w-4" />
              <span>إحصائيات شاملة</span>
            </TabsTrigger>
            <TabsTrigger
              value="performance"
              className="flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>الأداء</span>
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span>النظام</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>التقارير</span>
            </TabsTrigger>
          </TabsList>

          {/* Comprehensive Statistics Tab */}
          <TabsContent value="comprehensive" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {topServices.map((service, index) => (
                <Card
                  key={index}
                  className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="text-sm text-gray-500 mb-1">
                          معدل الاستخدام
                        </div>
                        <div className="text-3xl font-bold text-blue-600">
                          <span dir="ltr">{service.usage}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <h3 className="text-xl font-bold text-gray-900 leading-tight">
                            {service.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {service.description}
                          </p>
                        </div>
                        <div
                          className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center shadow-lg`}
                        >
                          {service.icon ? (
                            <service.icon className="h-8 w-8 text-white" />
                          ) : (
                            <FileText className="h-8 w-8 text-white" />
                          )}
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {Object.entries(service.mainStats)
                        .slice(0, 6)
                        .map(([key, value], idx) => (
                          <div
                            key={idx}
                            className="text-center p-4 bg-gray-50 rounded-xl border border-gray-100"
                          >
                            <div className="text-2xl font-bold text-gray-900 mb-1">
                              {key === "satisfaction" ? (
                                <span dir="ltr">{value}%</span>
                              ) : (
                                value
                              )}
                            </div>
                            <div className="text-xs text-gray-600 font-medium">
                              {key === "processed" && "مع��لج"}
                              {key === "hours" && "س��عة"}
                              {key === "accuracy" && "دقة"}
                              {key === "speakers" && "م��حدث"}
                              {key === "avgTime" && "متوسط الوقت"}
                              {key === "languages" && "لغة"}
                              {key === "summarized" && "ملخص"}
                              {key === "compression" && "ضغط"}
                              {key === "wordsPerDay" && "كلمة/يوم"}
                              {key === "users" && "مستخدم"}
                              {key === "avgLength" && "متوسط الطول"}
                              {key === "types" && "نوع"}
                              {key === "generated" && "منتج"}
                              {key === "satisfaction" && "معدل الرضا"}
                              {key === "checked" && "مدقق"}
                              {key === "corrected" && "م��حح"}
                              {key === "errorTypes" && "نوع خطأ"}
                              {key === "avgErrors" && "متوس���� الأخطاء"}
                              {key === "analyzed" && "محلل"}
                              {key === "entities" && "كيا��"}
                              {key === "avgEntities" && "متوسط ا����يانات"}
                              {key === "presentations" && "عرض"}
                              {key === "slides" && "��ريحة"}
                              {key === "templates" && "قالب"}
                              {key === "avgSlides" && "متوسط الشرائح"}
                              {key === "meetings" && "اجتماع"}
                              {key === "tasks" && "مهمة"}
                              {key === "attendance" && "حضور"}
                              {key === "completion" && "إنجاز"}
                              {key === "avgDuration" && "متوسط المدة"}
                              {key === "avgParticipants" && "متوسط المشاركين"}
                              {key === "committees" && "لجنة"}
                              {key === "members" && "عضو"}
                              {key === "decisions" && "ق��ار"}
                              {key === "efficiency" && "كفاءة"}
                              {key === "avgMembers" && "متوسط الأعضاء"}
                              {key === "taskCompletion" && "إنجاز المهام"}
                              {key === "translated" && "مترجم"}
                              {key === "dailyTranslations" && "��رجمة/يوم"}
                              {key === "words" && "كلمة"}
                              {key === "emotions" && "مشاعر"}
                              {key === "positive" && "إ��جابي"}
                              {key === "pages" && "صفحة"}
                              {key === "formats" && "صيغة"}
                              {key === "insights" && "رؤية"}
                              {key === "categories" && "تصنيف"}
                              {key === "keywords" && "كلمة مفتاحية"}
                              {key === "enhanced" && "محسن"}
                              {key === "filters" && "مرشح"}
                              {key === "quality" && "جودة"}
                              {key === "classified" && "مصن��"}
                              {key === "autoSorted" && "مرتب تلقائياً"}
                            </div>
                          </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-600">
                        <span className="font-semibold text-green-600">
                          معدل الرضا:{" "}
                          <span dir="ltr" className="inline-block">
                            {service.satisfaction}%
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={service.satisfaction}
                          className="w-24 h-3"
                        />
                        <div className="text-xs font-medium text-green-600">
                          أداء أخضر
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Performing Services */}
              <Card className="bg-white/70 backdrop-blur-sm shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span>أفضل ال��دمات ��داءً</span>
                    <Award className="h-5 w-5 text-yellow-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topServices.map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg"
                      >
                        <div className="text-left">
                          <div className="text-sm text-gray-500 mb-1">
                            معدل الاستخدام
                          </div>
                          <div className="text-2xl font-bold text-blue-600">
                            <span dir="ltr">{service.usage}%</span>
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 mt-2">
                            #{index + 1}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="font-semibold text-base text-gray-900">
                              {service.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              خدمة ذكية متطورة
                            </p>
                          </div>
                          <div
                            className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center shadow-md`}
                          >
                            {service.icon ? (
                              <service.icon className="h-6 w-6 text-white" />
                            ) : (
                              <FileText className="h-6 w-6 text-white" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="bg-white/70 backdrop-blur-sm shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span>الأنشطة الأخيرة</span>
                    <Activity className="h-5 w-5 text-green-600" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg"
                      >
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">
                            {activity.service}
                          </p>
                          <p className="text-xs text-gray-600">
                            {activity.action}
                          </p>
                        </div>
                        <div className="text-xs text-gray-500">
                          {activity.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {systemMetrics.map((metric, index) => (
                <Card
                  key={index}
                  className="bg-white/70 backdrop-blur-sm shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 ${metric.bgColor} rounded-xl flex items-center justify-center`}
                      >
                        {index === 0 && (
                          <Cpu className={`h-6 w-6 ${metric.color}`} />
                        )}
                        {index === 1 && (
                          <HardDrive className={`h-6 w-6 ${metric.color}`} />
                        )}
                        {index === 2 && (
                          <Network className={`h-6 w-6 ${metric.color}`} />
                        )}
                        {index === 3 && (
                          <Database className={`h-6 w-6 ${metric.color}`} />
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">
                          <span dir="ltr">{metric.value}%</span>
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-600 mb-2">
                      {metric.name}
                    </p>
                    <Progress value={metric.value} className="h-2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>��قارير مفصلة</span>
                  <FileText className="h-6 w-6 text-blue-600" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "تقرير ال��ستخدام الشامل",
                      description: "تقرير مفصل لجميع ا��خدمات وال��ستخدام",
                      icon: BarChart3,
                      color: "text-blue-600 bg-blue-50 border-blue-200",
                    },
                    {
                      title: "ت��رير الأداء ��لأسبوعي",
                      description: "مؤشرات الأداء وسرعة الاستجابة",
                      icon: TrendingUp,
                      color: "text-green-600 bg-green-50 border-green-200",
                    },
                    {
                      title: "ت��رير المستخدمين",
                      description: "إحصائيات شاملة للمستخدمين ال��شطين",
                      icon: Users,
                      color: "text-purple-600 bg-purple-50 border-purple-200",
                    },
                    {
                      title: "تق��ير النظام التقني",
                      description: "حالة النظام والموارد المستخدمة",
                      icon: Settings,
                      color: "text-orange-600 bg-orange-50 border-orange-200",
                    },
                    {
                      title: "تقرير رضا العملاء",
                      description: "ت��ييمات المستخدمين ومعدلات الرضا",
                      icon: Star,
                      color: "text-yellow-600 bg-yellow-50 border-yellow-200",
                    },
                    {
                      title: "تقرير ��لأمان والحماية",
                      description: "سجل الأمان وال��صول غير المصرح",
                      icon: Shield,
                      color: "text-red-600 bg-red-50 border-red-200",
                    },
                  ].map((report, index) => (
                    <Card
                      key={index}
                      className={`${report.color} hover:shadow-lg transition-shadow`}
                    >
                      <CardHeader>
                        <CardTitle className="flex items-center gap-3">
                          <span className="text-lg">{report.title}</span>
                          {report.icon ? (
                            <report.icon className="h-6 w-6" />
                          ) : (
                            <FileText className="h-6 w-6" />
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">
                          {report.description}
                        </p>
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                            تحمي��
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
