import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText, Download, CheckCircle, Languages, Upload,
  Settings, Mic, Code, Globe, Target, MessageCircle
} from "lucide-react";

export default function RequirementsReportSimple() {
  console.log('🚀 NEW RequirementsReportSimple component loaded with TRANSLATION REPORT');
  
  const [activeReport, setActiveReport] = useState('translation');

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileText className="h-10 w-10 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">تقارير تتبع المتطلبات الجديدة</h1>
          </div>
          <p className="text-lg text-gray-600">تقارير شاملة للخدمات المطورة في النظام</p>
        </div>

        {/* Reports Tabs */}
        <Tabs value={activeReport} onValueChange={setActiveReport} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 gap-4 h-auto p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
            <TabsTrigger
              value="translation"
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl hover:border-emerald-400 transition-all data-[state=active]:bg-emerald-500 data-[state=active]:text-white data-[state=active]:border-emerald-500"
            >
              <Languages className="h-6 w-6" />
              <div className="text-right">
                <div className="font-bold text-base">خدمة الترجمة الذكية</div>
                <div className="text-sm opacity-80">19 متطلب مكتمل</div>
              </div>
            </TabsTrigger>

            <TabsTrigger
              value="speech"
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl hover:border-blue-400 transition-all data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:border-blue-500"
            >
              <Mic className="h-6 w-6" />
              <div className="text-right">
                <div className="font-bold text-base">تحويل الصوت إلى نص</div>
                <div className="text-sm opacity-80">31 متطلب مكتمل</div>
              </div>
            </TabsTrigger>
          </TabsList>

          {/* Translation Service Report */}
          <TabsContent value="translation" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                <CardTitle className="flex items-center gap-3">
                  <Languages className="h-6 w-6" />
                  تقرير متطلبات خدمة الترجمة الذكية
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-emerald-50 p-6 rounded-xl border border-emerald-200">
                    <h3 className="text-xl font-bold text-emerald-800 mb-4">إحصائيات التقرير</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>المتطلبات الوظيفية:</span>
                        <Badge className="bg-emerald-100 text-emerald-800">12 متطلب ✅</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>المتطلبات غير الوظيفية:</span>
                        <Badge className="bg-emerald-100 text-emerald-800">7 متطلبات ✅</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>إجمالي المتطلبات:</span>
                        <Badge className="bg-emerald-600 text-white">19 متطلب</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>نسبة الإكمال:</span>
                        <Badge className="bg-green-600 text-white">100% ✅</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                    <h3 className="text-xl font-bold text-blue-800 mb-4">الميزات الرئيسية</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">دعم 50+ لغة عالمية</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">5 أنواع ترجمة متخصصة</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">ترجمة النصوص والمستندات</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">إعدادات متقدمة وبدائل</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">تصدير وطباعة احترافية</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">واجهة RTL عربية كاملة</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-100 via-teal-100 to-cyan-100 p-6 rounded-xl border border-emerald-300 mb-6">
                  <h3 className="text-lg font-bold text-emerald-800 mb-3">المتطلبات الوظيفية الرئيسية</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Code className="h-4 w-4 text-emerald-600" />
                        <span>واجهة التبويبات المتقدمة</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-emerald-600" />
                        <span>نظام دعم اللغات المتعدد (50+ لغة)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Settings className="h-4 w-4 text-emerald-600" />
                        <span>أنواع الترجمة المتخصصة (5 أنواع)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-emerald-600" />
                        <span>ترجمة النصوص المباشرة</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Upload className="h-4 w-4 text-emerald-600" />
                        <span>ترجمة المستندات (PDF, DOCX, TXT)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-emerald-600" />
                        <span>مؤشرات التقدم التفاعلية</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Settings className="h-4 w-4 text-emerald-600" />
                        <span>الإعدادات المتقدمة والتخصيص</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-emerald-600" />
                        <span>بدائل الترجمة والاختيارات</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Code className="h-4 w-4 text-emerald-600" />
                        <span>تحرير النتائج مباشرة</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-emerald-600" />
                        <span>نسخ وتصدير المحتوى</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Download className="h-4 w-4 text-emerald-600" />
                        <span>الطباعة الاحترافية</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    onClick={() => alert('سيتم تحميل تقرير خدمة الترجمة الكامل')}
                    size="lg"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-8"
                  >
                    <Download className="h-5 w-5 ml-2" />
                    تحميل تقرير خدمة الترجمة الكامل
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Speech-to-Text Report */}
          <TabsContent value="speech" className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <CardTitle className="flex items-center gap-3">
                  <Mic className="h-6 w-6" />
                  تقرير متطلبات خدمة تحويل الصوت إلى نص
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <h3 className="text-xl font-bold text-blue-800 mb-4">ملخص التقرير</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>إجمالي المتطلبات:</span>
                      <Badge className="bg-blue-600 text-white">31 متطلب</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>نسبة الإكمال:</span>
                      <Badge className="bg-green-600 text-white">100% ✅</Badge>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-6">
                  <Button 
                    onClick={() => alert('سيتم تحميل تقرير تحويل الصوت إلى نص الكامل')}
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                  >
                    <Download className="h-5 w-5 ml-2" />
                    تحميل تقرير تحويل الصوت الكامل
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
