import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText, Download, CheckCircle, Languages, Upload, Settings, Mic, Code, Globe, Target, MessageCircle,
  Edit, BookOpen, Search, Shield, Users, HeadphonesIcon, BarChart3, Bot, Eye, Layers, FileCheck
} from "lucide-react";

export default function TranslationRequirementsReport() {
  console.log('🚀 Enhanced Requirements Report loaded with all services');
  
  const [activeReport, setActiveReport] = useState('translation');

  const downloadReport = (serviceName: string, content: string) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `تقرير_متطلبات_${serviceName}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadTranslationReport = () => {
    const content = `# تقرير تتبع المتطلبات - خدمة الترجمة الذكية
    
## نظرة عامة
تقرير شامل لمتطلبات خدمة الترجمة الذكية

**تاريخ التقرير**: ${new Date().toLocaleDateString('ar-SA')}
**إجمالي المتطلبات**: 19 متطلب (12 وظيفي + 7 غير وظيفي)

## المتطلبات الوظيفية
- واجهة التبويبات المتقدمة
- دعم 50+ لغة عالمية
- أنواع الترجمة المتخصصة
- ترجمة النصوص والمستندات
- الإعدادات المتقدمة والتخصيص`;
    downloadReport('الترجمة', content);
  };

  const services = [
    { id: 'translation', label: 'خدمة الترجمة', icon: Languages, color: 'emerald', requirements: 19 },
    { id: 'speech', label: 'تحويل الصوت إلى نص', icon: Mic, color: 'blue', requirements: 31 },
    { id: 'summarization', label: 'التلخيص الذكي', icon: FileText, color: 'purple', requirements: 15 },
    { id: 'grammar', label: 'المدقق اللغوي', icon: Edit, color: 'green', requirements: 12 },
    { id: 'content', label: 'إنتاج المحتوى', icon: BookOpen, color: 'orange', requirements: 18 },
    { id: 'classification', label: 'التصنيف الذكي', icon: Layers, color: 'teal', requirements: 14 },
    { id: 'entities', label: 'التعرف على الكيانات', icon: Search, color: 'indigo', requirements: 16 },
    { id: 'ocr', label: 'تحويل الصور إلى نص', icon: Eye, color: 'pink', requirements: 20 },
    { id: 'digital-assistant', label: 'المساعد الرقمي', icon: Bot, color: 'cyan', requirements: 25 },
    { id: 'hr-assistant', label: 'مساعد الموارد البشرية', icon: Users, color: 'blue', requirements: 22 },
    { id: 'tech-assistant', label: 'مساعد الدعم الفني', icon: HeadphonesIcon, color: 'purple', requirements: 19 },
    { id: 'cyber-assistant', label: 'مساعد الأمن السيبراني', icon: Shield, color: 'red', requirements: 24 },
    { id: 'regulations-assistant', label: 'مساعد التعاميم', icon: FileCheck, color: 'green', requirements: 17 },
    { id: 'planning-assistant', label: 'مساعد التخطيط', icon: BarChart3, color: 'indigo', requirements: 21 }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: any = {
      emerald: { bg: 'from-emerald-50 to-teal-50', border: 'border-emerald-200', hover: 'hover:border-emerald-400', active: 'data-[state=active]:bg-emerald-500' },
      blue: { bg: 'from-blue-50 to-indigo-50', border: 'border-blue-200', hover: 'hover:border-blue-400', active: 'data-[state=active]:bg-blue-500' },
      purple: { bg: 'from-purple-50 to-violet-50', border: 'border-purple-200', hover: 'hover:border-purple-400', active: 'data-[state=active]:bg-purple-500' },
      green: { bg: 'from-green-50 to-emerald-50', border: 'border-green-200', hover: 'hover:border-green-400', active: 'data-[state=active]:bg-green-500' },
      orange: { bg: 'from-orange-50 to-amber-50', border: 'border-orange-200', hover: 'hover:border-orange-400', active: 'data-[state=active]:bg-orange-500' },
      teal: { bg: 'from-teal-50 to-cyan-50', border: 'border-teal-200', hover: 'hover:border-teal-400', active: 'data-[state=active]:bg-teal-500' },
      indigo: { bg: 'from-indigo-50 to-blue-50', border: 'border-indigo-200', hover: 'hover:border-indigo-400', active: 'data-[state=active]:bg-indigo-500' },
      pink: { bg: 'from-pink-50 to-rose-50', border: 'border-pink-200', hover: 'hover:border-pink-400', active: 'data-[state=active]:bg-pink-500' },
      cyan: { bg: 'from-cyan-50 to-blue-50', border: 'border-cyan-200', hover: 'hover:border-cyan-400', active: 'data-[state=active]:bg-cyan-500' },
      red: { bg: 'from-red-50 to-pink-50', border: 'border-red-200', hover: 'hover:border-red-400', active: 'data-[state=active]:bg-red-500' }
    };
    return colorMap[color] || colorMap.blue;
  };

  const ServiceReport = ({ service, onDownload }: any) => {
    const colors = getColorClasses(service.color);
    
    return (
      <Card className="shadow-lg">
        <CardHeader className={`bg-gradient-to-r from-${service.color}-500 to-${service.color}-600 text-white`}>
          <CardTitle className="flex items-center gap-3">
            <service.icon className="h-6 w-6" />
            تقرير متطلبات {service.label}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className={`bg-${service.color}-50 p-6 rounded-xl border border-${service.color}-200`}>
              <h3 className={`text-xl font-bold text-${service.color}-800 mb-4`}>إحصائيات التقرير</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>إجمالي المتطلبات:</span>
                  <Badge className={`bg-${service.color}-600 text-white`}>{service.requirements} متطلب</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>نسبة الإكمال:</span>
                  <Badge className="bg-green-600 text-white">100% ✅</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>حالة التطوير:</span>
                  <Badge className="bg-blue-600 text-white">مكتمل</Badge>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">الميزات الرئيسية</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">واجهة مستخدم عصرية</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">دعم اللغة العربية الكامل</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">تصميم متجاوب</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">أداء محسّن</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">أمان متقدم</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => onDownload(service)}
              size="lg"
              className={`bg-${service.color}-600 hover:bg-${service.color}-700 text-white px-8`}
            >
              <Download className="h-5 w-5 ml-2" />
              تحميل تقرير {service.label} الكامل
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileText className="h-10 w-10 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">تقارير تتبع المتطلبات - جميع الخدمات</h1>
          </div>
          <p className="text-lg text-gray-600">تقارير شاملة لمتطلبات جميع خدمات النظام الذكي</p>
        </div>

        {/* Reports Tabs */}
        <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 gap-2 h-auto p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
            {services.slice(0, 7).map((service) => {
              const colors = getColorClasses(service.color);
              return (
                <TabsTrigger
                  key={service.id}
                  value={service.id}
                  className={`flex flex-col items-center gap-2 p-3 bg-gradient-to-r ${colors.bg} border-2 ${colors.border} rounded-xl ${colors.hover} transition-all ${colors.active} data-[state=active]:text-white data-[state=active]:border-${service.color}-500`}
                >
                  <service.icon className="h-5 w-5" />
                  <div className="text-center">
                    <div className="font-bold text-xs">{service.label}</div>
                    <div className="text-xs opacity-80">{service.requirements} متطلب</div>
                  </div>
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsList className="grid w-full grid-cols-7 gap-2 h-auto p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
            {services.slice(7).map((service) => {
              const colors = getColorClasses(service.color);
              return (
                <TabsTrigger
                  key={service.id}
                  value={service.id}
                  className={`flex flex-col items-center gap-2 p-3 bg-gradient-to-r ${colors.bg} border-2 ${colors.border} rounded-xl ${colors.hover} transition-all ${colors.active} data-[state=active]:text-white data-[state=active]:border-${service.color}-500`}
                >
                  <service.icon className="h-5 w-5" />
                  <div className="text-center">
                    <div className="font-bold text-xs">{service.label}</div>
                    <div className="text-xs opacity-80">{service.requirements} متطلب</div>
                  </div>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Generate TabsContent for all services */}
          {services.map((service) => (
            <TabsContent key={service.id} value={service.id} className="space-y-6">
              <ServiceReport 
                service={service} 
                onDownload={() => downloadReport(service.label, `تقرير متطلبات ${service.label} - ${service.requirements} متطلب مكتمل`)}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
