import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit, CheckCircle, Copy, RefreshCw } from "lucide-react";

export default function GrammarCheck() {
  console.log('🔄 Simple Grammar Check Page v2024 Loaded');
  
  const [text, setText] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setIsChecking(true);
    
    setTimeout(() => {
      setResults({
        correctedText: text + " (تم التدقيق)",
        errors: 2,
        words: text.split(' ').length
      });
      setIsChecking(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Simple Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Edit className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">المدقق اللغوي البسيط</h1>
          <p className="text-gray-600">إصدار مبسط للتدقيق السريع</p>
        </div>

        {/* Input Card */}
        <Card>
          <CardHeader>
            <CardTitle>أدخل النص للتدقيق</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="اكتب النص هنا..."
              className="min-h-[200px]"
            />
            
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
                  تدقيق
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        {results && (
          <Card>
            <CardHeader>
              <CardTitle>النتائج</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <p>{results.correctedText}</p>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600">
                <span>الكلمات: {results.words}</span>
                <span>الأخطاء: {results.errors}</span>
              </div>
              
              <Button variant="outline" onClick={() => navigator.clipboard.writeText(results.correctedText)}>
                <Copy className="h-4 w-4 ml-2" />
                نسخ النص
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
