import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Edit,
  CheckCircle,
  AlertTriangle,
  Copy,
  Download,
  Share,
  RefreshCw,
  FileText,
  Languages,
  Sparkles,
} from "lucide-react";

export default function GrammarCheck() {
  const [text, setText] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [language, setLanguage] = useState("ar");

  const handleCheck = async () => {
    if (!text.trim()) return;
    
    setIsChecking(true);
    
    // محاكاة عملية التدقيق
    setTimeout(() => {
      setResults({
        originalText: text,
        correctedText: text + " (تم التدقيق)",
        errors: [
          { type: "spelling", message: "خطأ إملائي محتمل", position: 10 },
          { type: "grammar", message: "خطأ نحوي محتمل", position: 25 }
        ],
        statistics: {
          words: text.split(' ').length,
          characters: text.length,
          errors: 2,
          accuracy: 95
        }
      });
      setIsChecking(false);
    }, 2000);
  };

  const copyText = () => {
    if (results?.correctedText) {
      navigator.clipboard.writeText(results.correctedText);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Edit className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">المدقق اللغوي والنحوي المتطور</h1>
          <p className="text-gray-600">أداة تدقيق شاملة ومتقدمة للنصوص العربية والإنجليزية مع الذكاء الاصطناعي</p>
          
          <div className="flex items-center justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>99.9% جاهزة</span>
            </div>
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4" />
              <span>متعدد اللغات</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span>&gt;2 ثانية</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>+%96 دقة</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Input Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Edit className="h-6 w-6 text-green-600" />
                  إدخال النص للتدقيق
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">اللغة</label>
                  <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  >
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </div>
                
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="اكتب أو ألصق النص الذي تريد تدقيقه..."
                  className="min-h-[300px] text-lg leading-relaxed resize-none"
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                />
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    عدد الكلمات: {text.split(' ').filter(w => w).length} | 
                    عدد الأحرف: {text.length}
                  </div>
                  
                  <Button 
                    onClick={handleCheck}
                    disabled={!text.trim() || isChecking}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isChecking ? (
                      <>
                        <RefreshCw className="h-4 w-4 ml-2 animate-spin" />
                        جاري التدقيق...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 ml-2" />
                        بدء التدقيق
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Section */}
            {results && (
              <Card className="mt-6 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    نتائج التدقيق
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">النص المدقق:</h4>
                    <p className="text-gray-800 leading-relaxed">{results.correctedText}</p>
                  </div>
                  
                  {results.errors.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-semibold">الأخطاء المكتشفة:</h4>
                      {results.errors.map((error: any, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <div>
                            <span className="font-medium">
                              {error.type === 'spelling' ? 'خطأ إملائي' : 'خطأ نحوي'}:
                            </span>
                            <span className="text-gray-700 mr-2">{error.message}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <Button onClick={copyText} variant="outline">
                      <Copy className="h-4 w-4 ml-2" />
                      نسخ النص
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 ml-2" />
                      تحميل
                    </Button>
                    <Button variant="outline">
                      <Share className="h-4 w-4 ml-2" />
                      مشاركة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Statistics */}
            {results && (
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-blue-600" />
                    الإحصائيات
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{results.statistics.words}</div>
                      <div className="text-sm text-blue-700">كلمة</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{results.statistics.accuracy}%</div>
                      <div className="text-sm text-green-700">دقة</div>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{results.statistics.characters}</div>
                      <div className="text-sm text-orange-700">حرف</div>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">{results.statistics.errors}</div>
                      <div className="text-sm text-red-700">خطأ</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Help */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-purple-600" />
                  المساعدة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm text-gray-600 space-y-2">
                  <p>• يدعم النصوص العربية والإنجليزية</p>
                  <p>• يكتشف الأخطاء الإملائية والنحوية</p>
                  <p>• يقترح تصحيحات تلقائية</p>
                  <p>• يحلل جودة النص ووضوحه</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
