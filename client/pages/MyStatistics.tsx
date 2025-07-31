import React, { useState } from "react";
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
  Users,
  FileText,
  Clock,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Search,
  Bell,
  Filter,
  Calendar,
  Download,
  RefreshCw,
  Target,
  Timer,
  Files,
  AlertTriangle,
  Languages,
  Eye,
  Copy,
  Smile,
  Activity,
  Zap,
  Mic,
  ArrowUpRight,
  FileSearch,
  FolderOpen,
  Sparkles,
  Image,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

// Progress bar component for service usage
const ServiceUsageBar = ({
  percentage,
  color,
}: {
  percentage: number;
  color: string;
}) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div
      className={`h-2.5 rounded-full transition-all duration-300 ${color}`}
      style={{ width: `${percentage}%` }}
    />
  </div>
);

export default function MyStatistics() {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("month");
  const [sortOrder, setSortOrder] = useState("desc");

  // Personal performance data
  const personalStats = [
    {
      title: "مهامي المنجزة هذا الشهر",
      value: "127",
      change: "+12",
      changeType: "increase",
      period: "مقارنة بالشهر ال��اضي",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "مهامي المكتملة اليوم",
      value: "8",
      change: "+3",
      changeType: "increase",
      period: "مقارنة بالأمس",
      icon: CheckCircle,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "طلباتي المعتمدة هذا الشهر",
      value: "24",
      change: "+6",
      changeType: "increase",
      period: "مقارنة بالشهر الماضي",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "متوسط وقت إنجاز مهامي",
      value: "45 دقيقة",
      change: "-8 دقائق",
      changeType: "decrease",
      period: "تحسن مقارنة بالأسبوع الماضي",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "الوقت الموفر بالذكاء الاصطناعي",
      value: "12.5 ساعة",
      change: "+4.2 ساعة",
      changeType: "increase",
      period: "مقارنة بالشهر الماضي",
      icon: Timer,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "عدد المستندات المعالجة",
      value: "78 وثيقة",
      change: "+23 وثيقة",
      changeType: "increase",
      period: "مقارنة بالشهر الماضي",
      icon: Files,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
    },
    {
      title: "المهام ذات الأولوية القصوى",
      value: "3 مهام",
      change: "أقرب مهمة: يومين",
      changeType: "urgent",
      period: "آخر تحديث: الآن",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "التوفير في التكاليف",
      value: "500 ريال",
      change: "+125 ريال",
      changeType: "increase",
      period: "مقارنة بالربع الماضي",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  // AI services performance data
  const aiServicesStats = [
    {
      title: "المستندات المع��لجة",
      value: "18 مستنداً",
      change: "متوسط 1500 كلمة",
      changeType: "neutral",
      period: "تم تلخيصها هذا الشهر",
      icon: Files,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "الكلمات المترجمة",
      value: "5,247 كلمة",
      change: "1.2 ثانية/كلمة",
      changeType: "decrease",
      period: "هذا الشهر",
      icon: Languages,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "المحتوى المولد",
      value: "5 مقالات",
      change: "متوسط 350 كلمة",
      changeType: "neutral",
      period: "هذا الشهر",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "دقة التعرف الضوئي",
      value: "دقة: 98 %",
      change: "20 صفحة معالجة",
      changeType: "increase",
      period: "هذا الأسبوع",
      icon: Eye,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "الاجتماعات الموثقة",
      value: "7 اجتماعات",
      change: "متوسط 45 دقيقة",
      changeType: "neutral",
      period: "هذا ال��هر",
      icon: Users,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      title: "الأخطاء المصححة",
      value: "85 خطأ",
      change: "إملائية ونحوية",
      changeType: "neutral",
      period: "هذا الأسبوع",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
  ];

  // Top used services data
  const topServicesData = [
    {
      name: "تحويل الصوت والفيديو إلى نص",
      usage: 2847,
      maxUsage: 3000,
      icon: Mic,
      color: "bg-blue-500",
      path: "/speech-to-text",
    },
    {
      name: "الترجمة",
      usage: 2134,
      maxUsage: 3000,
      icon: Languages,
      color: "bg-green-500",
      path: "/translation",
    },

    {
      name: "التلخيص",
      usage: 1456,
      maxUsage: 3000,
      icon: Copy,
      color: "bg-purple-500",
      path: "/summarization",
    },

    {
      name: "المدقق اللغوي",
      usage: 1098,
      maxUsage: 3000,
      icon: FileSearch,
      color: "bg-indigo-500",
      path: "/grammar-check",
    },
    {
      name: "التصنيف الذكي",
      usage: 834,
      maxUsage: 3000,
      icon: FolderOpen,
      color: "bg-rose-500",
      path: "/smart-classification",
    },
    {
      name: "توليد المحتوى",
      usage: 723,
      maxUsage: 3000,
      icon: Sparkles,
      color: "bg-yellow-500",
      path: "/content-generation",
    },
    {
      name: "إنشاء عروض تقديمية",
      usage: 612,
      maxUsage: 3000,
      icon: FileText,
      color: "bg-blue-600",
      path: "/presentation-creator",
    },
    {
      name: "إدارة الاجتماعات",
      usage: 534,
      maxUsage: 3000,
      icon: Users,
      color: "bg-violet-500",
      path: "/meeting-management",
    },
    {
      name: "إدار�� اللجان",
      usage: 423,
      maxUsage: 3000,
      icon: Users,
      color: "bg-indigo-600",
      path: "/committee-management",
    },
  ];

  // Recent activities data
  const myRecentActivities = [
    {
      id: 1,
      service: "تحوي�� الصوت إلى نص",
      description: "معالجة 8 ملفات صوتية",
      time: "منذ 5 دقائق",
      status: "مكتمل",
      duration: "3 دقائق",
      filesCount: 8,
      icon: Mic,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      service: "الترجمة",
      description: "وثيقة من العربية للإنجليزية",
      time: "منذ 15 دقيقة",
      status: "مكتمل",
      duration: "45 ثانية",
      filesCount: 1,
      icon: Languages,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      id: 3,
      service: "المدقق اللغوي",
      description: "تدقيق وتصحيح 3 مستندات",
      time: "منذ 25 دقيقة",
      status: "مكتمل",
      duration: "2 دقيقة",
      filesCount: 3,
      icon: FileSearch,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      id: 4,
      service: "استخراج الكيانات",
      description: "ا��تطلاع رأي العملاء",
      time: "منذ 32 دقيقة",
      status: "مكتمل",
      duration: "1.5 دقيقة",
      filesCount: 1,
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      id: 5,
      service: "التعرف ال��وئي",
      description: "استخراج النص من 5 صور",
      time: "منذ ساعة",
      status: "مكتمل",
      duration: "4 دقائق",
      filesCount: 5,
      icon: Eye,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
    },
    {
      id: 6,
      service: "التلخيص",
      description: "تقرير اجتماع مجلس الإدارة",
      time: "منذ ساعتين",
      status: "مكتمل",
      duration: "30 ثانية",
      filesCount: 1,
      icon: Copy,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  const sortedServices = [...topServicesData].sort((a, b) =>
    sortOrder === "desc" ? b.usage - a.usage : a.usage - b.usage,
  );

  const filteredStats = personalStats
    .concat(aiServicesStats)
    .filter((stat) =>
      stat.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );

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
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl shadow-xl">
                <BarChart3 className="h-10 w-10 text-white" />
              </div>
              <div className="text-right">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                  لوحة مؤشرات الأداء الشخصية
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  مؤشرات ذكية وشاملة تعرض إنتاجيتك وأداءك باستخدام أحدث تقنيات
                  الذكاء الاصطناعي
                </p>
              </div>
            </div>

            {/* Right: Quick Stats */}
            <div className="flex gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-blue-600 mb-1">127</div>
                <div className="text-xs text-gray-600 font-medium">
                  المهام المكتملة
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  96.8%
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  نسبة الإنجاز
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 shadow-md text-center min-w-[100px]">
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  12.5
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  ساعة موفرة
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
                  placeholder="ابحث في المؤشرات والإحصائيات..."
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
                    <SelectItem value="week">هذا الأسبوع</SelectItem>
                    <SelectItem value="month">هذا الشهر</SelectItem>
                    <SelectItem value="quarter">هذا الربع</SelectItem>
                    <SelectItem value="year">هذا العام</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  size="sm"
                  className="px-4 py-2 rounded-xl border-gray-200 bg-gray-50 hover:bg-white text-gray-700 transition-colors"
                >
                  <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  تصدير التقرير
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
                  <span className="hidden md:inline">الإشعارات</span>
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    3
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredStats.map((stat, index) => (
          <Card
            key={index}
            className="border-l-4 border-l-blue-500 hover:shadow-lg transition-all duration-300"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div
                    className={`text-sm flex items-center gap-1 ${
                      stat.changeType === "increase"
                        ? "text-green-600"
                        : stat.changeType === "decrease"
                          ? "text-red-600"
                          : stat.changeType === "urgent"
                            ? "text-red-600"
                            : "text-gray-600"
                    }`}
                  >
                    {stat.changeType === "increase" && (
                      <TrendingUp className="h-3 w-3" />
                    )}
                    {stat.changeType === "decrease" && (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {stat.changeType === "urgent" && (
                      <AlertTriangle className="h-3 w-3" />
                    )}
                    {stat.change}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {stat.title}
                </h3>
                <p className="text-xs text-gray-500">{stat.period}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Services and Activities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Services Card */}
        <Card className="shadow-xl bg-white/70 backdrop-blur-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-indigo-900">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl">
                <Target className="h-6 w-6 text-white" />
              </div>
              الخدمات الأكثر استخداماً
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge
                variant="secondary"
                className="bg-indigo-100 text-indigo-700 border-indigo-200"
              >
                {sortedServices.length} خدمات
              </Badge>
              <Select value={sortOrder} onValueChange={setSortOrder}>
                <SelectTrigger className="w-32 h-8 text-sm">
                  <Filter className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">تنازلي</SelectItem>
                  <SelectItem value="asc">تصاعدي</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {sortedServices.slice(0, 6).map((service, index) => (
                <Link
                  key={index}
                  to={service.path}
                  className="block p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${service.color} bg-opacity-10`}
                      >
                        <service.icon
                          className={`h-5 w-5 ${service.color.replace("bg-", "text-")}`}
                        />
                      </div>
                      <span className="font-medium text-gray-900">
                        {service.name}
                      </span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-600 font-medium">
                        {service.usage.toLocaleString()} ��ستخدام
                      </p>
                    </div>
                  </div>
                  <ServiceUsageBar
                    percentage={(service.usage / service.maxUsage) * 100}
                    color={service.color}
                  />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities Card */}
        <Card className="shadow-xl bg-white/70 backdrop-blur-sm border border-gray-200">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-indigo-900">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-indigo-900">
                نشاطاتي الأخيرة
              </span>
            </CardTitle>
            <Badge
              variant="secondary"
              className="bg-purple-100 text-purple-700 border-purple-200 self-start"
            >
              {myRecentActivities.length} عمليات
            </Badge>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {myRecentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                    <activity.icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900 text-sm">
                        {activity.service}
                      </span>
                      <span className="text-xs text-gray-500">
                        {activity.time}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>المدة: {activity.duration}</span>
                      <span>الملفات: {activity.filesCount}</span>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-green-100 text-green-700"
                      >
                        {activity.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-200 text-center">
                <div className="flex items-center justify-between">
                  <span className="text-base text-gray-700 font-medium">
                    إجمالي العمليات اليوم:{" "}
                    <span className="font-bold text-indigo-600 text-base">
                      12
                    </span>
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 font-medium"
                  >
                    عرض الكل
                    <ArrowUpRight className="h-4 w-4 mr-1 rtl:ml-1 rtl:mr-0" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
