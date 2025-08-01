import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Copy, Download, Share } from "lucide-react";

export default function ContentGeneration() {
  console.log('📝 Simple Content Generation Page Loaded');
  
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    // محاكاة توليد المحتوى
    setTimeout(() => {
      setGeneratedContent(`هذا محتوى تم إنشاؤه بناءً على: "${prompt}"\n\nالمحتوى المولد:\nلوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم النص الوهمي القياسي في الصناعة منذ القرن الخامس عشر، عندما أخذت طابعة غير معروفة مجموعة من الحروف وخلطتها لتكوين كتاب عينة للحروف.\n\nلقد بقي هذا النص ليس فقط لخمسة قرون، بل قفز أيضاً إلى التنضيد الإلكتروني، ليبقى دون تغيير أساسي. تم تشهيره في الستينيات مع إصدار أوراق ليتراسيت التي تحتوي على مقاطع من لوريم إيبسوم، ومؤخراً مع برامج النشر المكتبي مثل ألدوس بيج ميكر التي تتضمن إصدارات من لوريم إيبسوم.`);
      setIsGenerating(false);
    }, 2000);
  };

  const copyContent = () => {
    navigator.clipboard.writeText(generatedContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">إنتاج المحتوى</h1>
          <p className="text-gray-600">أداة ذكية لإنشاء المحتوى التفاعلي</p>
        </div>

        {/* Input Section */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
            <CardTitle className="text-center text-xl">
              مولد المحتوى المتطور
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف المحتوى المطلوب
                </label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="اكتب أو الصق النص الذي تريد تدقيقه..."
                  className="min-h-[150px] text-lg leading-relaxed resize-none"
                />
              </div>
              
              <div className="text-center">
                <Button 
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-semibold min-w-[200px]"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="h-5 w-5 ml-2 animate-spin" />
                      جاري الإنتاج...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5 ml-2" />
                      إنتاج المحتوى
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {generatedContent && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>المحتوى المُولد</span>
                <div className="flex gap-2">
                  <Badge className="bg-green-100 text-green-800">جاهز</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                  {generatedContent}
                </div>
              </div>
              
              <div className="flex gap-3 justify-center">
                <Button onClick={copyContent} variant="outline" className="flex items-center gap-2">
                  <Copy className="h-4 w-4" />
                  نسخ النص
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  تحميل
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Share className="h-4 w-4" />
                  مشاركة
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help Section */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-pink-600 mb-2">سريع</div>
                <div className="text-sm text-gray-600">إنتاج فوري للمحتوى</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600 mb-2">ذكي</div>
                <div className="text-sm text-gray-600">تقنيات ذكاء اصطناعي</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-600 mb-2">دقيق</div>
                <div className="text-sm text-gray-600">محتوى عالي الجودة</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
