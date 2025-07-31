import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bot,
  Users,
  Shield,
  FileText,
  HeadphonesIcon,
  BarChart3,
  Search,
  Filter,
  Sparkles,
  MessageCircle,
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
  Info,
  Star,
  TrendingUp,
} from "lucide-react";

interface DigitalAssistant {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  bgColor: string;
  borderColor: string;
  path: string;
  specialties: string[];
  rating: number;
  responseTime: string;
  availability: string;
  popular: boolean;
}

export default function DigitalAssistant() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const digitalAssistants: DigitalAssistant[] = [
    {
      id: "hr",
      name: "مساعد الموارد البشرية",
      description: "دليلك الشامل لجميع سياسات وإجراءات الموارد البشرية.",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      path: "/digital-assistant/hr",
      specialties: [
        "شؤون الموظفين",
        "الإجازات والانتدابات",
        "الترقيات والمسار الوظيفي",
        "البدلات والمكافآت",
        "التدريب والتطوير",
      ],
      rating: 4.9,
      responseTime: "< 2 ثانية",
      availability: "24/7",
      popular: true,
    },
    {
      id: "cybersecurity",
      name: "مساعد الأمن السيبراني",
      description: "احصل على نصائح أمنية وإرشادات لحماية بياناتك وأنظمتك.",
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      path: "/digital-assistant/cybersecurity",
      specialties: [
        "أفضل الممارسات الأمنية",
        "سياسات أمان البيانات",
        "الإبلاغ عن الحوادث",
        "تأمين الأجهزة",
        "التهديدات السيبرانية",
      ],
      rating: 4.8,
      responseTime: "< 3 ثانية",
      availability: "24/7",
      popular: true,
    },
    {
      id: "regulations",
      name: "مساعد التعاميم والتعليمات",
      description: "مصدرك الرسمي لفهم وتطبيق آخر التعاميم واللوائح التنظيمية.",
      icon: FileText,
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      path: "/digital-assistant/regulations",
      specialties: [
        "البحث عن تعاميم محددة",
        "تفسير المواد القانونية",
        "ملخصات تنفيذية",
        "آخر التحديثات",
        "الامتثال",
      ],
      rating: 4.7,
      responseTime: "< 4 ثانية",
      availability: "24/7",
      popular: false,
    },
    {
      id: "tech-support",
      name: "مساعد الدعم الفني",
      description:
        "مساعدك لحل المشاكل التقنية واستكشاف الأخطاء في أنظمة المكتب.",
      icon: HeadphonesIcon,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      path: "/digital-assistant/tech-support",
      specialties: [
        "مشاكل الشبكة",
        "مشاكل البرامج",
        "مشاكل الأجهزة",
        "إدارة الحسابات",
        "التثبيت والترقية",
      ],
      rating: 4.6,
      responseTime: "< 5 ثانية",
      availability: "24/7",
      popular: false,
    },
    {
      id: "strategic-planning",
      name: "مساعد التخطيط الاستراتيجي",
      description:
        "دليلك لفهم ومتابعة الأهداف والمبادرات الاستراتيجية للمؤسسة.",
      icon: BarChart3,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      path: "/digital-assistant/strategic-planning",
      specialties: [
        "أهداف المؤسسة الاستراتيجية",
        "مؤشرات الأداء الرئيسية",
        "المبادرات والمشاريع",
        "تقارير الأداء",
        "الت��ديات والفرص",
      ],
      rating: 4.8,
      responseTime: "< 3 ثانية",
      availability: "24/7",
      popular: true,
    },
  ];

  const categories = [
    { id: "all", name: "جميع المساعدين" },
    { id: "hr", name: "الموارد البشرية" },
    { id: "security", name: "الأمن والحماية" },
    { id: "technical", name: "الدعم الفني" },
    { id: "management", name: "الإدارة والتخطيط" },
  ];

  const filteredAssistants = digitalAssistants.filter((assistant) => {
    const matchesSearch =
      assistant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assistant.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assistant.specialties.some((specialty) =>
        specialty.toLowerCase().includes(searchTerm.toLowerCase()),
      );

    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "hr" && assistant.id === "hr") ||
      (selectedCategory === "security" &&
        ["cybersecurity", "regulations"].includes(assistant.id)) ||
      (selectedCategory === "technical" && assistant.id === "tech-support") ||
      (selectedCategory === "management" &&
        assistant.id === "strategic-planning");

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 border border-gray-200 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto">
          <Button
            variant="outline"
            size="sm"
            className="bg-white/80 backdrop-blur-sm border-blue-200 text-blue-700 hover:bg-blue-100 shadow-md"
          >
            <Info className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
            <span>معلومات المساعدين</span>
          </Button>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center relative shadow-lg">
              <Bot className="h-10 w-10 text-white" />
              <div className="absolute -top-2 -right-2 rtl:-left-2 rtl:-right-auto w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900">
              اختر مساعدك الرقمي المتخصص
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            استكشف مجموعة من المساعدين الخبراء للحصول على المعلومات والإجابات
            الدقيقة
          </p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <Card className="shadow-lg border-gray-200 bg-white/70 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="ابحث عن مساعد أو تخصص معين..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 rtl:pl-10 rtl:pr-4 text-lg py-3"
                />
              </div>
            </div>
            <div>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="text-lg py-3">
                  <Filter className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="text-center p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <div className="text-2xl font-bold text-blue-600 mb-2">5</div>
          <div className="text-sm text-blue-700 font-medium">
            مساعدين متخصصين
          </div>
        </div>
        <div className="text-center p-5 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
          <div className="text-2xl font-bold text-green-600 mb-2">4.8</div>
          <div className="text-sm text-green-700 font-medium">
            متوسط التقييم
          </div>
        </div>
        <div className="text-center p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
          <div className="text-2xl font-bold text-purple-600 mb-2">24/7</div>
          <div className="text-sm text-purple-700 font-medium">متاح دائماً</div>
        </div>
        <div className="text-center p-5 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
          <div className="text-2xl font-bold text-orange-600 mb-2">&lt; 5</div>
          <div className="text-sm text-orange-700 font-medium">
            ثواني استجابة
          </div>
        </div>
      </div>

      {/* Digital Assistants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssistants.map((assistant) => (
          <Card
            key={assistant.id}
            className={`hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${assistant.borderColor} ${assistant.bgColor}/50 backdrop-blur-sm relative`}
          >
            {assistant.popular && (
              <div className="absolute -top-2 -right-2 rtl:-left-2 rtl:-right-auto">
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 shadow-lg">
                  <Star className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0 fill-current" />
                  الأكثر استخداماً
                </Badge>
              </div>
            )}

            <CardHeader className="pb-4">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-16 h-16 ${assistant.bgColor} rounded-2xl flex items-center justify-center shadow-lg`}
                >
                  <assistant.icon className={`h-8 w-8 ${assistant.color}`} />
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">
                      {assistant.rating}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {assistant.availability}
                  </Badge>
                </div>
              </div>

              <CardTitle className={`text-xl ${assistant.color} mb-2`}>
                {assistant.name}
              </CardTitle>
              <p className="text-gray-600 text-sm leading-relaxed">
                {assistant.description}
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Specialties */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  التخصصات:
                </h4>
                <div className="flex flex-wrap gap-1">
                  {assistant.specialties.slice(0, 3).map((specialty, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                  {assistant.specialties.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{assistant.specialties.length - 3} أخرى
                    </Badge>
                  )}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-3 py-3 border-t border-gray-200">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-xs text-gray-500">زمن الاستجابة</span>
                  </div>
                  <div className="text-sm font-medium text-green-600">
                    {assistant.responseTime}
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle className="h-4 w-4 text-gray-500" />
                    <span className="text-xs text-gray-500">معدل النجاح</span>
                  </div>
                  <div className="text-sm font-medium text-blue-600">
                    {Math.round(assistant.rating * 20)}%
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Link to={assistant.path} className="block">
                <Button
                  className={`w-full bg-gradient-to-r ${assistant.color.replace("text-", "from-").replace("-600", "-500")} ${assistant.color.replace("text-", "to-").replace("-600", "-600")} hover:shadow-lg transition-all duration-300`}
                >
                  <MessageCircle className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  ابدأ المحادثة
                  <ArrowRight className="h-4 w-4 mr-2 rtl:ml-2 rtl:mr-0" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results Message */}
      {filteredAssistants.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Bot className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              لم يتم العثور على مساعدين
            </h3>
            <p className="text-gray-500 mb-4">
              جرب البحث بكلمات مختلفة أو غيّر فئة التصفية
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
            >
              إعادة تعيين البحث
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
              <Info className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-indigo-900 mb-2">
                نصائح لاستخدام المساعدين الرقميين
              </h3>
              <ul className="text-sm text-indigo-700 space-y-1">
                <li>• كن محدداً في أسئلتك للحصول على إجابات دقيقة</li>
                <li>• يمكنك تحميل ملفات أو مستندات لمساعدة أفضل</li>
                <li>• استخدم الكلمات المفتاحية المتعلقة بمجال تخصص المساعد</li>
                <li>• جميع المحادثات آمنة ومحمية وفقاً لسياسات الخصوصية</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
