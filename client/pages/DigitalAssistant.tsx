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
  console.log('🚀 UPDATED DigitalAssistant with modern design loaded');
  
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Modern Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl mb-6 shadow-xl">
            <Bot className="h-10 w-10 text-white" />
            <div className="absolute ml-12 mb-12">
              <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            اختر مساعدك الرقمي - التصميم الجديد
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            احصل على المساعدة الفورية من خبراء متخصصين في مختلف المجالات
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="ابحث عن مساعد..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-12 h-14 text-lg rounded-2xl border-0 bg-white/80 backdrop-blur-sm shadow-lg placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Assistants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAssistants.map((assistant) => (
            <Card
              key={assistant.id}
              className="group relative overflow-hidden border-0 bg-white/60 backdrop-blur-sm hover:bg-white/80 hover:shadow-2xl hover:scale-105 transition-all duration-500 rounded-3xl"
            >
              <CardContent className="p-8">
                
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${assistant.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    <assistant.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  {assistant.available && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white shadow-sm">
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                    {assistant.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {assistant.description}
                  </p>
                </div>

                {/* Action Button */}
                <div className="mt-8">
                  <Link to={assistant.path}>
                    <Button
                      className={`w-full h-12 bg-gradient-to-r ${assistant.gradient} hover:shadow-lg hover:shadow-blue-500/25 border-0 rounded-xl transition-all duration-300 text-white font-medium`}
                    >
                      <MessageCircle className="h-5 w-5 ml-2" />
                      ابدأ المحادثة
                      <ArrowRight className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredAssistants.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bot className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-4">
              لا توجد نتائج
            </h3>
            <p className="text-gray-500 mb-6">
              جرب البحث بكلمات مختلفة
            </p>
            <Button
              variant="outline"
              onClick={() => setSearchTerm("")}
              className="rounded-xl px-8"
            >
              إعادة تعيين
            </Button>
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              5
            </div>
            <div className="text-sm text-gray-600">مساعدين متخصصين</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
              24/7
            </div>
            <div className="text-sm text-gray-600">متاح دائماً</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
              &lt;5s
            </div>
            <div className="text-sm text-gray-600">زمن الاستجابة</div>
          </div>
        </div>

      </div>
    </div>
  );
}
