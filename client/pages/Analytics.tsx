import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  TrendingDown,
  TrendingUp,
  Users,
  Mic,
  FileText,
  Sparkles,
  Edit,
  Eye,
  Presentation,
  CalendarDays,
  UserCheck,
  Clock,
  Target,
  Globe,
  CheckCircle,
  MessageSquare,
  Layers,
  Database,
  Zap,
  Settings,
  Star,
  Award,
  PieChart,
  LineChart,
  Shield,
  Cpu,
  HardDrive,
  Network,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [selectedService, setSelectedService] = useState("all");

  // System Monitoring KPIs
  const overallKPIs = [
    {
      title: "حالة النظام",
      value: "تعمل بكفاءة",
      change: "99.98% Uptime",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-600 bg-green-50",
      border: "border-green-200",
    },
    {
      title: "استخدام الخادم",
      value: "68%",
      change: "ضمن الحدود الطبيعية",
      trend: "up",
      icon: Cpu,
      color: "text-blue-600 bg-blue-50",
      border: "border-blue-200",
    },
    {
      title: "حالة قاعدة البيانات",
      value: "مستقرة",
      change: "2.3ms متوسط الاستجابة",
      trend: "up",
      icon: Database,
      color: "text-purple-600 bg-purple-50",
      border: "border-purple-200",
    },
    {
      title: "الأمان والحماية",
      value: "آمن",
      change: "0 تهديدات نشطة",
      trend: "up",
      icon: Shield,
      color: "text-orange-600 bg-orange-50",
      border: "border-orange-200",
    },
  ];

  // Service-specific statistics
  const serviceStats = [
    {
      id: "speech-to-text",
      name: "تحويل الصوت والفيديو إلى نص",
      icon: Mic,
      stats: {
        processed: 2847,
        hours: 124,
        accuracy: 98.5,
        speakers: 36,
        avgTime: 2.3,
        languages: 15,
      },
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      id: "summarization",
      name: "تلخيص النصوص",
      icon: FileText,
      stats: {
        summarized: 4125,
        compression: 87,
        wordsPerDay: 2800,
        users: 456,
        avgLength: 150,
        types: 5,
      },
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      id: "content-generation",
      name: "إنتاج المحتوى",
      icon: Sparkles,
      stats: {
        generated: 7249,
        types: 15,
        satisfaction: 89,
        languages: 12,
        avgLength: 350,
        avgTime: 1.8,
      },
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      id: "grammar-check",
      name: "المدقق اللغوي والنحوي",
      icon: Edit,
      stats: {
        checked: 3845,
        corrected: 12467,
        accuracy: 96.8,
        errorTypes: 4,
        avgErrors: 3.2,
        avgTime: 1.1,
      },
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      id: "entity-recognition",
      name: "التعرف على الكيانات",
      icon: Eye,
      stats: {
        analyzed: 5672,
        entities: 18934,
        accuracy: 95.2,
        types: 8,
        avgEntities: 3.3,
        avgTime: 0.9,
      },
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
    },
    {
      id: "presentation-creator",
      name: "إنشاء العروض التقديمية",
      icon: Presentation,
      stats: {
        presentations: 1245,
        slides: 18670,
        templates: 4,
        satisfaction: 92,
        avgSlides: 15,
        avgTime: 45,
      },
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
    },
    {
      id: "meeting-management",
      name: "إدارة الاجتماعات",
      icon: CalendarDays,
      stats: {
        meetings: 567,
        tasks: 2134,
        attendance: 89,
        completion: 76,
        avgDuration: 45,
        avgParticipants: 8,
      },
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
    },
    {
      id: "committee-management",
      name: "إدارة اللجان",
      icon: UserCheck,
      stats: {
        committees: 47,
        members: 324,
        decisions: 1856,
        efficiency: 82,
        avgMembers: 6.9,
        taskCompletion: 78,
      },
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
  ];

  // System metrics
  const systemMetrics = [
    {
      name: "معالج خادم الذكاء الاصطناعي",
      value: 68,
      icon: Cpu,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "ذاكرة خادم قواعد البيانات",
      value: 72,
      icon: HardDrive,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "شبكة الخدمات السحابية",
      value: 45,
      icon: Network,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "أمان ومراقبة التهديدات",
      value: 2,
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ];

  // Performance trends
  const performanceTrends = [
    {
      period: "آخر 7 أيام",
      requests: 45621,
      success: 97.8,
      avgTime: 1.6,
      trend: "up",
    },
    {
      period: "آخر 30 يوم",
      requests: 189453,
      success: 97.2,
      avgTime: 1.8,
      trend: "stable",
    },
    {
      period: "آخر 90 يوم",
      requests: 567234,
      success: 96.9,
      avgTime: 2.1,
      trend: "down",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Enhanced Header */}
      <div className="relative bg-white border-b border-gray-200 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="relative py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-6 gap-2">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 via-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl">
                  <Activity className="h-10 w-10 text-white" />
                  <div className="absolute -top-2 -right-2 rtl:-left-2 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                    <CheckCircle className="h-3 w-3 text-white" />
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                  مراقبة النظام
                </h1>
                <p className="text-lg text-gray-600 mt-2 max-w-2xl">
                  مراقبة فورية لحالة النظام والخوادم والشبكة والأمان
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">آخر 7 أيام</SelectItem>
                  <SelectItem value="30d">آخر 30 يوم</SelectItem>
                  <SelectItem value="90d">آخر 90 يوم</SelectItem>
                  <SelectItem value="1y">آخر سنة</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 ml-2" />
                تحديث
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 ml-2" />
                تصدير
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-8">
        {/* Overall KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overallKPIs.map((kpi, index) => (
            <Card
              key={index}
              className={`${kpi.border} bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {kpi.title}
                    </p>
                    <div className="flex items-center space-x-2 gap-2">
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
                    className={`w-12 h-12 ${kpi.color} rounded-xl flex items-center justify-center`}
                  >
                    <kpi.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="servers" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm">
            <TabsTrigger
              value="services"
              className="flex items-center space-x-2 gap-2"
            >
              <Layers className="h-4 w-4" />
              <span>إحصائيات الخدما��</span>
            </TabsTrigger>
            <TabsTrigger
              value="performance"
              className="flex items-center space-x-2 gap-2"
            >
              <LineChart className="h-4 w-4" />
              <span>الأداء</span>
            </TabsTrigger>
            <TabsTrigger
              value="system"
              className="flex items-center space-x-2 gap-2"
            >
              <Settings className="h-4 w-4" />
              <span>النظام</span>
            </TabsTrigger>
            <TabsTrigger
              value="trends"
              className="flex items-center space-x-2 gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>الاتجاهات</span>
            </TabsTrigger>
          </TabsList>

          {/* Services Statistics Tab */}
          <TabsContent value="services" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {serviceStats.map((service, index) => (
                <Card
                  key={index}
                  className={`${service.borderColor} bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center shadow-lg`}
                        >
                          <service.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {service.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            إحصائيات شا��لة للخدمة
                          </p>
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {service.id === "speech-to-text" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.processed.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              ملف معالج
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.hours}
                            </div>
                            <div className="text-xs text-gray-600">
                              ساعة تسجيل
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.accuracy}%
                            </div>
                            <div className="text-xs text-gray-600">
                              دقة التعرف
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.speakers}
                            </div>
                            <div className="text-xs text-gray-600">
                              متحدث مميز
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "summarization" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.summarized.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">نص ملخص</div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.compression}%
                            </div>
                            <div className="text-xs text-gray-600">
                              متوسط الضغط
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.wordsPerDay.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              كلمة موفرة يومياً
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.users}
                            </div>
                            <div className="text-xs text-gray-600">
                              مستخدم نشط
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "content-generation" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.generated.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              محتوى منتج
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.types}
                            </div>
                            <div className="text-xs text-gray-600">
                              نوع ��حتوى
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xs text-gray-600 mb-1">
                              معدل الرضا:
                            </div>
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.satisfaction} %
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.languages}
                            </div>
                            <div className="text-xs text-gray-600">
                              لغة مدعومة
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "grammar-check" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.checked.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">نص مدقق</div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.corrected.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              خطأ مصحح
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.accuracy}%
                            </div>
                            <div className="text-xs text-gray-600">
                              دقة التصحيح
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.errorTypes}
                            </div>
                            <div className="text-xs text-gray-600">نوع خطأ</div>
                          </div>
                        </>
                      )}

                      {service.id === "entity-recognition" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.analyzed.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">نص محلل</div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.entities.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              كيان مستخرج
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.accuracy}%
                            </div>
                            <div className="text-xs text-gray-600">
                              دقة التعرف
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.types}
                            </div>
                            <div className="text-xs text-gray-600">
                              نوع كيا��
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "presentation-creator" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.presentations.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              عرض تقديمي
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.slides.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              شريحة منشأة
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.templates}
                            </div>
                            <div className="text-xs text-gray-600">
                              قالب متاح
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xs text-gray-600 mb-1">
                              معدل الرضا:
                            </div>
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.satisfaction} %
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "meeting-management" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.meetings}
                            </div>
                            <div className="text-xs text-gray-600">
                              اجتماع مدار
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.tasks.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              مهمة مستخرجة
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.attendance}%
                            </div>
                            <div className="text-xs text-gray-600">
                              معدل الحضور
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.completion}%
                            </div>
                            <div className="text-xs text-gray-600">
                              إنجا�� المهام
                            </div>
                          </div>
                        </>
                      )}

                      {service.id === "committee-management" && (
                        <>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-blue-600">
                              {service.stats.committees}
                            </div>
                            <div className="text-xs text-gray-600">
                              لجنة نشطة
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-green-600">
                              {service.stats.members}
                            </div>
                            <div className="text-xs text-gray-600">
                              عضو مشارك
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-purple-600">
                              {service.stats.decisions.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-600">
                              قرا�� متخذ
                            </div>
                          </div>
                          <div
                            className={`text-center p-3 ${service.bgColor} rounded-lg border ${service.borderColor}`}
                          >
                            <div className="text-xl font-bold text-orange-600">
                              {service.stats.efficiency}%
                            </div>
                            <div className="text-xs text-gray-600">
                              كفاءة الأداء
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {performanceTrends.map((trend, index) => (
                <Card
                  key={index}
                  className="bg-white/70 backdrop-blur-sm shadow-lg"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{trend.period}</span>
                      <Badge
                        variant={
                          trend.trend === "up"
                            ? "default"
                            : trend.trend === "stable"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {trend.trend === "up"
                          ? "صاعد"
                          : trend.trend === "stable"
                            ? "مستقر"
                            : "نازل"}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        إجمالي الطلبات
                      </span>
                      <span className="font-bold">
                        {trend.requests.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">معدل النجاح</span>
                      <span className="font-bold text-green-600">
                        {trend.success}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        وقت الاستجابة
                      </span>
                      <span className="font-bold text-blue-600">
                        {trend.avgTime}s
                      </span>
                    </div>
                    <Progress value={trend.success} className="h-2" />
                  </CardContent>
                </Card>
              ))}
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
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">
                          {metric.name}
                        </p>
                        <p className="text-2xl font-bold">{metric.value}%</p>
                      </div>
                      <div
                        className={`w-12 h-12 ${metric.bgColor} rounded-xl flex items-center justify-center`}
                      >
                        <metric.icon className={`h-6 w-6 ${metric.color}`} />
                      </div>
                    </div>
                    <Progress value={metric.value} className="mt-2 h-2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <span>اتجاهات الاستخدام الشهرية</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center py-12 text-gray-500">
                    <BarChart3 className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg">
                      سيتم عرض الرسوم البيانية التفاعلية هنا
                    </p>
                    <p className="text-sm">
                      تتضمن اتجاهات الاستخدام والنمو لجميع الخدمات
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
