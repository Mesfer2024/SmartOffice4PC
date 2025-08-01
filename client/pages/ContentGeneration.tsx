import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Sparkles, Copy, Download, Share, FileText, Edit, Settings, 
  Star, BookOpen, MessageCircle, Mail, Users, Briefcase,
  PenTool, Target, Globe, Zap, Heart, Coffee
} from "lucide-react";

export default function ContentGeneration() {
  console.log('📝 Advanced Content Generation Page Loaded');
  
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");
  const [selectedType, setSelectedType] = useState("article");
  const [language, setLanguage] = useState("ar");
  const [tone, setTone] = useState("formal");
  const [length, setLength] = useState("medium");
  const [useAI, setUseAI] = useState(true);

  const contentTypes = [
    { id: "article", label: "مقال", icon: FileText, color: "bg-blue-500" },
    { id: "email", label: "بريد إلكتروني", icon: Mail, color: "bg-green-500" },
    { id: "social", label: "منشور اجتماعي", icon: MessageCircle, color: "bg-purple-500" },
    { id: "report", label: "تقرير", icon: Briefcase, color: "bg-orange-500" },
    { id: "story", label: "قصة", icon: BookOpen, color: "bg-pink-500" },
    { id: "presentation", label: "عرض تقديمي", icon: Users, color: "bg-indigo-500" },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    
    setTimeout(() => {
      setGeneratedContent(`تم إنشاء ${contentTypes.find(t => t.id === selectedType)?.label} بناءً على: "${prompt}"\n\nالمحتوى المولد:\n\nهذا نص تجريبي تم إنشاؤه باستخدام تقنيات الذكاء الاصطناعي المتقدمة. يتميز المحتوى بالجودة العالية والدقة في التعبير، مع مراعاة النبرة المطلوبة والطول المحدد.\n\nالمحتوى يتضمن العناصر التالية:\n- مقدمة جذابة تلفت انتباه القارئ\n- جسم المحتوى مع التفاصيل الأساسية\n- خاتمة مؤثرة تترك انطباعاً إيجابياً\n\nتم إنشاء هذا المحتوى وفقاً للمعايير العالية للكتابة الاحترافية باللغة العربية.`);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">مولد المحتوى الذكي المتطور</h1>
          <p className="text-xl text-gray-600">إنشاء محتوى احترافي، ومبدع باستخدام تقنيات الذكاء الاصطناعي المتقدمة</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Quick Options */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-yellow-500" />
                  الإرشادات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <BookOpen className="h-4 w-4 ml-2" />
                  كتابة مقال
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Mail className="h-4 w-4 ml-2" />
                  رسالة رسمية
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <MessageCircle className="h-4 w-4 ml-2" />
                  منشور تسويقي
                </Button>
              </CardContent>
            </Card>

            {/* Settings */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Settings className="h-5 w-5 text-gray-600" />
                  الإعدادات
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">اللغة</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">العربية</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">نبرة الكتابة</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="formal">رسمية</SelectItem>
                      <SelectItem value="friendly">ودية</SelectItem>
                      <SelectItem value="creative">إبداعية</SelectItem>
                      <SelectItem value="technical">تقنية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium">طول المحتوى</Label>
                  <Select value={length} onValueChange={setLength}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">قصير (100-200 كلمة)</SelectItem>
                      <SelectItem value="medium">متوسط (300-500 كلمة)</SelectItem>
                      <SelectItem value="long">طويل (600-1000 كلمة)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">تحسين بالذكاء الاصطناعي</Label>
                  <Switch checked={useAI} onCheckedChange={setUseAI} />
                </div>
              </CardContent>
            </Card>

            {/* Favorites */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-red-500" />
                  المفضلة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 text-center py-4">
                  لا توجد عناصر مفضلة حالياً
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Content Types */}
            <Card className="shadow-lg">
              <CardHeader className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                <CardTitle className="text-center text-xl">
                  مولد المحتوى المتطور
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                
                {/* Content Type Selection */}
                <div className="mb-6">
                  <Label className="text-lg font-medium mb-4 block">نوع المحتوى</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {contentTypes.map((type) => (
                      <div
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedType === type.id
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-center">
                          <div className={`w-12 h-12 ${type.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                            <type.icon className="h-6 w-6 text-white" />
                          </div>
                          <span className="text-sm font-medium">{type.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content Input */}
                <div className="space-y-4">
                  <div>
                    <Label className="text-lg font-medium mb-2 block">وصف المحتوى المطلوب</Label>
                    <Textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="اكتب وصفاً تفصيلياً للمحتوى الذي تريد إنشاءه... كن واضحاً ومحدداً للحصول على أفضل النتائج"
                      className="min-h-[150px] text-lg leading-relaxed resize-none"
                    />
                  </div>
                  
                  <div className="text-center">
                    <Button 
                      onClick={handleGenerate}
                      disabled={!prompt.trim() || isGenerating}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-12 py-4 text-lg font-semibold min-w-[250px] rounded-2xl shadow-lg"
                    >
                      {isGenerating ? (
                        <>
                          <Sparkles className="h-6 w-6 ml-3 animate-spin" />
                          جاري إنتاج المحتوى...
                        </>
                      ) : (
                        <>
                          <Zap className="h-6 w-6 ml-3" />
                          إنتاج المحتوى الآن
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {generatedContent && (
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="h-6 w-6 text-green-600" />
                      <span>المحتوى المُولد</span>
                    </div>
                    <div className="flex gap-2">
                      <Badge className="bg-green-100 text-green-800">جاهز</Badge>
                      <Badge variant="outline">{contentTypes.find(t => t.id === selectedType)?.label}</Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                    <div className="whitespace-pre-wrap text-gray-800 leading-relaxed text-lg">
                      {generatedContent}
                    </div>
                  </div>
                  
                  <div className="flex gap-3 justify-center flex-wrap">
                    <Button onClick={() => navigator.clipboard.writeText(generatedContent)} variant="outline" className="flex items-center gap-2">
                      <Copy className="h-4 w-4" />
                      نسخ النص
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      تحميل كـ PDF
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Share className="h-4 w-4" />
                      مشاركة
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Edit className="h-4 w-4" />
                      تحرير
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      إضافة للمفضلة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">دقيق</h3>
                    <p className="text-sm text-gray-600">محتوى مخصص حسب احتياجاتك</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                      <Zap className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">سريع</h3>
                    <p className="text-sm text-gray-600">إنتاج فوري في ثوانِ معدودة</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                      <Globe className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">متعدد اللغات</h3>
                    <p className="text-sm text-gray-600">دعم العربية والإنجليزية</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
