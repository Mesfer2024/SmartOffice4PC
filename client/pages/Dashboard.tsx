import React from "react";
import {
  Activity,
  BarChart3,
  Bot,
  Brain,
  Database,
  FileText,
  Globe,
  Image,
  Languages,
  MessageSquare,
  Mic,
  Search,
  TrendingUp,
  Users,
  Zap,
  CheckCircle,
  Clock,
  Target,
  Calendar,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "طلباتي المكتملة",
    value: "127",
    change: "+12.5%",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    title: "المهام المنجزة اليوم",
    value: "8",
    change: "+3",
    icon: Calendar,
    color: "text-blue-600",
  },
  {
    title: "معدل إنتاجيتي",
    value: "92.5%",
    change: "+2.1%",
    icon: Target,
    color: "text-purple-600",
  },
  {
    title: "متوسط وقت إنجاز المهام",
    value: "45 دقيقة",
    change: "-8 دقائق",
    icon: Clock,
    color: "text-orange-600",
  },
];

const services = [
  {
    title: "الترجمة الذكية",
    description: "ترجمة النصوص والمستندات بدقة عالية",
    usage: 89,
    requests: "2,341",
    status: "نش��",
    icon: Languages,
    color: "from-blue-500 to-cyan-500",
    href: "/ai/translation",
  },


  {
    title: "التعرف على الكلام",
    description: "تحويل الكلام إلى نص وتحليله",
    usage: 52,
    requests: "876",
    status: "نشط",
    icon: Mic,
    color: "from-orange-500 to-red-500",
    href: "/ai/speech",
  },

  {
    title: "المساعد الذكي",
    description: "مساعد محادثة ذكي متقدم",
    usage: 94,
    requests: "3,567",
    status: "نشط",
    icon: MessageSquare,
    color: "from-indigo-500 to-blue-500",
    href: "/ai/assistant",
  },
  {
    title: "البحث الذكي",
    description: "محرك بحث ذكي ��ي قواعد البيانات",
    usage: 41,
    requests: "567",
    status: "تجريبي",
    icon: Search,
    color: "from-teal-500 to-green-500",
    href: "/search",
  },
];

const recentActivity = [
  {
    action: "ترجمة مستند",
    user: "أحمد محمد",
    time: "منذ 5 دقائق",
    status: "مكتمل",
  },
  {
    action: "تحليل نص",
    user: "فاطمة علي",
    time: "منذ 12 دقيقة",
    status: "مكتم��",
  },
  {
    action: "معالجة صورة",
    user: "محمد أحمد",
    time: "منذ 18 دقيقة",
    status: "قيد المعالجة",
  },
  {
    action: "مساعد ذكي",
    user: "سارة حسن",
    time: "منذ 25 دقيقة",
    status: "مكتمل",
  },
];

export default function Dashboard() {
  return (
    <div className="py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          لوحة أنشطتي الشخصية
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          متابعة مهامي ومعدل إنتاجيتي وإنجازاتي في استخدام خدمات الذ��اء
          الاصطناعي
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.color}`}>{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Services Overview */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="ml-2 rtl:mr-2 rtl:ml-0 h-5 w-5" />
                خدمات الذكاء الاصطناعي
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <Link key={index} to={service.href}>
                    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 cursor-pointer group">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-left">
                          <div className="text-sm text-gray-500 mb-1">
                            معدل الاس��خدام
                          </div>
                          <div className="text-xl font-bold text-blue-600">
                            {service.usage}%
                          </div>
                        </div>
                        <div className="text-center flex-1 mx-4">
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                            {service.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {service.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
                          >
                            <service.icon className="h-6 w-6 text-white" />
                          </div>
                          <Badge
                            variant={
                              service.status === "نشط" ? "default" : "secondary"
                            }
                          >
                            {service.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Progress value={service.usage} className="h-2" />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>الطلبات اليومية</span>
                          <span>{service.requests}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="ml-2 rtl:mr-2 rtl:ml-0 h-5 w-5" />
                النشاطات الأ��يرة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">
                        بواسطة {activity.user}
                      </p>
                    </div>
                    <div className="text-left">
                      <Badge
                        variant={
                          activity.status === "مكتمل" ? "default" : "secondary"
                        }
                        className="mb-1"
                      >
                        {activity.status}
                      </Badge>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                عرض جميع النشاطات
              </Button>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="ml-2 rtl:mr-2 rtl:ml-0 h-5 w-5" />
                حالة النظام
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">خوادم الذكاء الاصطناعي</span>
                  <Badge className="bg-green-100 text-green-800">متصل</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">قاعدة البيانات</span>
                  <Badge className="bg-green-100 text-green-800">متصل</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">خدمات التخزين</span>
                  <Badge className="bg-yellow-100 text-yellow-800">صيانة</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">شبكة التوصيل</span>
                  <Badge className="bg-green-100 text-green-800">متصل</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
