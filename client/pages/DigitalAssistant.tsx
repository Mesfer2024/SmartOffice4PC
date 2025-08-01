import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bot,
  Users,
  Shield,
  FileText,
  HeadphonesIcon,
  BarChart3,
  Search,
  Sparkles,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

interface DigitalAssistant {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
  path: string;
  available: boolean;
}

export default function DigitalAssistant() {
  console.log('🔥 NEW DESIGN - DigitalAssistant loaded successfully');
  
  const [searchTerm, setSearchTerm] = useState("");

  const digitalAssistants: DigitalAssistant[] = [
    {
      id: "hr",
      name: "مساعد الموارد البشرية",
      description: "شؤون الموظفين والإجازات والترقيات",
      icon: Users,
      color: "text-blue-600",
      gradient: "from-blue-500 to-cyan-500",
      path: "/digital-assistant/hr",
      available: true,
    },
    {
      id: "cybersecurity",
      name: "مساعد الأمن السيبراني",
      description: "الحماية والأمان والتهديدات السيبرانية",
      icon: Shield,
      color: "text-red-600",
      gradient: "from-red-500 to-pink-500",
      path: "/digital-assistant/cybersecurity",
      available: true,
    },
    {
      id: "regulations",
      name: "مساعد التعاميم والتعليمات",
      description: "اللوائح والتعاميم والقوانين التنظيمية",
      icon: FileText,
      color: "text-green-600",
      gradient: "from-green-500 to-emerald-500",
      path: "/digital-assistant/regulations",
      available: true,
    },
    {
      id: "tech-support",
      name: "مساعد الدعم الفني",
      description: "حل المشاكل التقنية واستكشاف الأخطاء",
      icon: HeadphonesIcon,
      color: "text-purple-600",
      gradient: "from-purple-500 to-violet-500",
      path: "/digital-assistant/tech-support",
      available: true,
    },
    {
      id: "strategic-planning",
      name: "مساعد التخطيط الاستراتيجي",
      description: "الأهداف والمبادرات الاستراتيجية",
      icon: BarChart3,
      color: "text-indigo-600",
      gradient: "from-indigo-500 to-blue-500",
      path: "/digital-assistant/strategic-planning",
      available: true,
    },
  ];

  const filteredAssistants = digitalAssistants.filter((assistant) =>
    assistant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assistant.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-cyan-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with special new design marker */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 rounded-full mb-8 shadow-2xl">
            <Bot className="h-12 w-12 text-white" />
            <div className="absolute ml-16 mb-16">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl font-black text-gray-900 mb-6 bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            🚀 التصميم الجديد الكامل 2024
          </h1>
          
          <p className="text-2xl text-gray-700 max-w-3xl mx-auto font-medium">
            اختر مساعدك الرقمي المتخصص واحصل على المساعدة الفورية
          </p>
        </div>

        {/* Enhanced Search Bar */}
        <div className="max-w-lg mx-auto mb-16">
          <div className="relative">
            <Search className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-500 h-6 w-6" />
            <Input
              placeholder="ابحث عن المساعد المناسب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-14 h-16 text-xl rounded-3xl border-2 border-gray-200 bg-white/90 backdrop-blur-md shadow-xl placeholder:text-gray-500 focus:border-violet-500 focus:ring-4 focus:ring-violet-200"
            />
          </div>
        </div>

        {/* Modern Assistants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          {filteredAssistants.map((assistant) => (
            <Card
              key={assistant.id}
              className="group relative overflow-hidden border-0 bg-white/70 backdrop-blur-xl hover:bg-white/90 hover:shadow-3xl hover:scale-110 transition-all duration-700 rounded-3xl shadow-xl hover:-translate-y-2"
            >
              <CardContent className="p-10">
                
                {/* Enhanced Icon */}
                <div className="relative mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-r ${assistant.gradient} rounded-3xl flex items-center justify-center shadow-2xl group-hover:shadow-3xl group-hover:scale-110 transition-all duration-500`}>
                    <assistant.icon className="h-10 w-10 text-white" />
                  </div>
                  
                  {assistant.available && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-3 border-white shadow-xl animate-pulse">
                    </div>
                  )}
                </div>

                {/* Enhanced Content */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors leading-tight">
                    {assistant.name}
                  </h3>
                  
                  <p className="text-gray-600 text-base leading-relaxed">
                    {assistant.description}
                  </p>
                </div>

                {/* Enhanced Action Button */}
                <div className="mt-10">
                  <Link to={assistant.path}>
                    <Button
                      className={`w-full h-14 bg-gradient-to-r ${assistant.gradient} hover:shadow-2xl hover:shadow-purple-500/40 border-0 rounded-2xl transition-all duration-500 text-white font-bold text-lg group-hover:scale-105`}
                    >
                      <MessageCircle className="h-6 w-6 ml-3" />
                      ابدأ المحادثة الآن
                      <ArrowRight className="h-5 w-5 mr-3 group-hover:translate-x-2 transition-transform duration-500" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced No Results */}
        {filteredAssistants.length === 0 && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
              <Bot className="h-16 w-16 text-gray-400" />
            </div>
            <h3 className="text-3xl font-bold text-gray-700 mb-6">
              لا توجد نتائج مطابقة
            </h3>
            <p className="text-gray-500 mb-8 text-lg">
              جرب البحث بكلمات مختلفة أو تصفح جميع المساعدين
            </p>
            <Button
              variant="outline"
              onClick={() => setSearchTerm("")}
              className="rounded-2xl px-10 h-12 text-lg font-medium"
            >
              مسح البحث
            </Button>
          </div>
        )}

        {/* Enhanced Stats */}
        <div className="mt-20 grid grid-cols-3 gap-12 max-w-4xl mx-auto">
          <div className="text-center p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl">
            <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              5+
            </div>
            <div className="text-lg font-medium text-gray-700">مساعدين متخصصين</div>
          </div>
          <div className="text-center p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl">
            <div className="text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              24/7
            </div>
            <div className="text-lg font-medium text-gray-700">متاح دائماً</div>
          </div>
          <div className="text-center p-8 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl">
            <div className="text-4xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
              &lt;3s
            </div>
            <div className="text-lg font-medium text-gray-700">زمن الاستجابة</div>
          </div>
        </div>

      </div>
    </div>
  );
}
