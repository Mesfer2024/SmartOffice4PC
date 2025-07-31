import React, { useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Eye, Upload, Copy, Download, Save, Share, Settings, HelpCircle,
  Image as ImageIcon, FileText, CheckCircle, AlertCircle, Info,
  BookOpen, X, Scan, RefreshCw, Camera, FileImage, Globe,
  Zap, Brain, Sparkles, Target, Trash2, RotateCcw, Crop,
  Contrast, Bold, Italic, Type, AlignLeft, AlignCenter, AlignRight,
  Languages, Edit3, Clipboard, Maximize2, Minimize2
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';

// اللغات المدعومة مع معلومات مفصلة
const supportedLanguages = [
  { code: "ar", name: "العربية", flag: "🇸🇦", confidence: "99%", specialization: "النصوص المطبوعة والمكتوبة بخط اليد" },
  { code: "en", name: "الإنجليزية", flag: "🇺🇸", confidence: "98%", specialization: "جميع أنواع النصوص والخطوط" },
  { code: "fr", name: "الفرنسية", flag: "🇫🇷", confidence: "96%", specialization: "النصوص الرسمية والأدبية" },
  { code: "de", name: "الألمانية", flag: "🇩🇪", confidence: "95%", specialization: "النصوص التقنية والعلمية" },
  { code: "zh", name: "الصينية", flag: "🇨🇳", confidence: "94%", specialization: "الحروف التقليدية والمبسطة" },
  { code: "ja", name: "اليابانية", flag: "🇯🇵", confidence: "93%", specialization: "الهيراغانا والكاتاكانا والكانجي" },
  { code: "ko", name: "الكورية", flag: "🇰🇷", confidence: "92%", specialization: "الهانغول والنصوص المختلطة" },
  { code: "es", name: "الإسبانية", flag: "🇪🇸", confidence: "97%", specialization: "جميع الخطوط اللاتينية" },
  { code: "it", name: "الإيطالية", flag: "🇮🇹", confidence: "96%", specialization: "النصوص الكلاسيكية والحديثة" },
  { code: "pt", name: "البرتغالية", flag: "🇵🇹", confidence: "95%", specialization: "البرتغالية الأوروبية والبرازيلية" },
  { code: "ru", name: "الروسية", flag: "🇷🇺", confidence: "94%", specialization: "الأبجدية السيريلية" },
  { code: "hi", name: "الهندية", flag: "🇮🇳", confidence: "93%", specialization: "خط الديفاناغاري" },
  { code: "th", name: "التايلاندية", flag: "🇹🇭", confidence: "91%", specialization: "الخط التايلاندي التقليدي" },
  { code: "tr", name: "التركية", flag: "🇹🇷", confidence: "95%", specialization: "الحروف اللاتينية المعدلة" },
  { code: "nl", name: "الهولندية", flag: "🇳🇱", confidence: "94%", specialization: "النصوص الأوروبية" }
];

// أنواع المستندات المدعومة
const documentTypes = [
  { type: "passport", name: "جواز السفر", description: "استخراج معلومات جوازات السفر" },
  { type: "id_card", name: "بطاقة الهوية", description: "معلومات بطاقات الهوية الوطنية" },
  { type: "license", name: "رخصة القيادة", description: "بيانات رخص القيادة" },
  { type: "receipt", name: "إيصال/فاتورة", description: "تفاصيل الفواتير والإيصالات" },
  { type: "certificate", name: "شهادة", description: "الشهادات الأكاديمية والمهنية" },
  { type: "contract", name: "عقد/اتفاقية", description: "العقود والوثائق القانونية" },
  { type: "general", name: "مستند عام", description: "أي نوع من النصوص العامة" }
];

export default function OCR() {
  // الحالات الأساسية
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // إعدادات الاستخراج
  const [selectedLanguage, setSelectedLanguage] = useState("ar");
  const [documentType, setDocumentType] = useState("general");
  const [autoCorrection, setAutoCorrection] = useState(true);
  const [preserveLayout, setPreserveLayout] = useState(true);
  const [enhanceImage, setEnhanceImage] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);
  const [imageQuality, setImageQuality] = useState("auto");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // التحقق من نوع الملف وحجمه
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        alert('نوع الملف غير مدعوم. يرجى اختيار صورة صالحة.');
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) { // 10MB
        alert('حجم الملف كبير جداً. يرجى اختيار صورة أصغر من 10 ميجابايت.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setExtractedText(""); // مسح النص السابق
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const processOCR = useCallback(() => {
    if (!selectedImage) return;
    
    setIsProcessing(true);
    setProcessingProgress(0);

    // محاكاة عملية الاستخراج مع تحديثات تدريجية
    const phases = [
      { progress: 20, message: "تحليل جودة الصورة..." },
      { progress: 40, message: "تحسي�� الصورة وإزالة التشويش..." },
      { progress: 60, message: "تحديد المناطق النصية..." },
      { progress: 80, message: "استخراج النصوص..." },
      { progress: 100, message: "تطبيق التصحيح التلقائي..." }
    ];

    let currentPhase = 0;
    const processInterval = setInterval(() => {
      if (currentPhase < phases.length) {
        setProcessingProgress(phases[currentPhase].progress);
        currentPhase++;
      } else {
        clearInterval(processInterval);
        
        // نص تجريبي يحاكي النتيجة
        const mockExtractedText = documentType === "id_card" 
          ? "المملكة العربية السعودية\nوزارة الداخلية\nبطاقة الأحوال المدنية\n\nالاسم: محمد أحمد العلي\nرقم الهوية: 1234567890\nتاريخ الميلاد: 1415/05/12 هـ\nالجنسية: سعودي\nتاريخ الإصدار: 1440/03/15 هـ\nتاريخ الانتهاء: 1450/03/15 هـ"
          : documentType === "receipt"
          ? "فاتورة ضريبية\nشركة التجارة المتقدمة\nالرقم الضريبي: 300012345600003\n\nالتاريخ: 2024/01/15\nرقم الفاتورة: INV-2024-001\n\nالبنود:\n• م��تج أ × 2 = 100.00 ريال\n• منتج ب × 1 = 50.00 ريال\n• ضريبة القيمة المضافة (15%) = 22.50 ريال\n\nالإجمالي: 172.50 ريال"
          : "هذا نص مستخرج من الصورة باستخدام تقنية التعرف الضوئي على النصوص المتقدمة. تتيح هذه التق��ية تحويل النصوص الموجودة في الصور إلى نصوص رقمية قابلة للتحرير والبحث والنسخ. يمكن ا��تخدام هذه الخدمة لرقمنة المستندات الورقية وتحويل الصور المحتوية على نصوص إلى ملفات نصية يمكن التعامل معها والاستفادة منها في مختلف التطبيقات والأغراض.";
        
        setExtractedText(mockExtractedText);
        setIsProcessing(false);
      }
    }, 800);
  }, [selectedImage, documentType]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(extractedText);
  };

  const saveToFile = (format: string) => {
    const blob = new Blob([extractedText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `extracted_text.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Guidelines and Settings */}
      <div className="bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 rounded-2xl p-6 border border-gray-200 shadow-lg relative overflow-hidden">
        <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto flex gap-2">
          <Button
            onClick={() => setShowGuidelines(true)}
            variant="outline"
            size="sm"
            className="bg-white/80 backdrop-blur-sm border-blue-200 text-blue-700 hover:bg-blue-100 shadow-md"
          >
            <HelpCircle className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
            <span>الإرشادات</span>
          </Button>
          <Button
            onClick={() => setShowSettings(true)}
            variant="outline"
            size="sm"
            className="bg-white/80 backdrop-blur-sm border-gray-200 text-gray-700 hover:bg-gray-100 shadow-md"
          >
            <Settings className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
            <span>الإعدادات</span>
          </Button>

          <div className="mt-2">
            <InlineFavoriteButton />
          </div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center relative shadow-lg">
              <Eye className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900">
              تحويل الصور إلى نص
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            استخراج النصوص من الصور والمستندات بدقة عالية وتقنيات ذكية
          </p>
        </div>
      </div>

      {/* Main Content with Tabs */}
      <Tabs defaultValue="convert-document" className="w-full">
        <TabsList className="grid w-full grid-cols-1 max-w-md mx-auto">
          <TabsTrigger value="convert-document" className="text-lg py-3">
            تحويل الصورة أو المستند
          </TabsTrigger>
        </TabsList>

        <TabsContent value="convert-document" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* File Upload Area */}
              <Card className="border-2 border-dashed border-orange-200 hover:border-orange-300 transition-colors bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                    <Camera className="h-6 w-6 text-orange-600" />
                    <span>تحميل الصورة أو المستند</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {!selectedImage ? (
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FileImage className="h-12 w-12 text-orange-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        اختر صورة تحتوي على نص
                      </h3>
                      <p className="text-gray-600 mb-6">
                        يدعم النظام جميع صيغ الصور الشائعة مع دقة تصل إلى 99%
                      </p>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".jpg,.jpeg,.png,.gif,.bmp,.tiff,.webp"
                        onChange={handleFileUpload}
                        className="hidden"
                      />

                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        size="lg"
                        className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 px-8 py-4 text-lg"
                      >
                        <Upload className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                        اختيار صورة
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="relative">
                        <img
                          src={selectedImage}
                          alt="Selected"
                          className="w-full max-h-96 object-contain border rounded-lg"
                        />
                        <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto flex flex-col gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedImage(null)}
                            className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                            title="إزالة الصورة"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-center gap-2">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          variant="outline"
                        >
                          <Upload className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                          تغيير الصورة
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Settings */}
              {selectedImage && (
                <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse text-orange-700">
                      <Zap className="h-6 w-6" />
                      <span>إعدادات سريعة</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium">لغة ال��ص</Label>
                        <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {supportedLanguages.slice(0, 6).map((lang) => (
                              <SelectItem key={lang.code} value={lang.code}>
                                <div className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                                  <span>{lang.flag}</span>
                                  <span>{lang.name}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label className="text-sm font-medium">نوع المستند</Label>
                        <Select value={documentType} onValueChange={setDocumentType}>
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {documentTypes.map((type) => (
                              <SelectItem key={type.type} value={type.type}>
                                {type.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Process Button */}
              {selectedImage && (
                <div className="flex justify-center">
                  <Button
                    onClick={processOCR}
                    size="lg"
                    disabled={isProcessing}
                    className={`h-16 px-12 text-lg font-bold transition-all duration-300 ${
                      isProcessing
                        ? "bg-gradient-to-r from-orange-500 to-red-500"
                        : "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 hover:scale-105 shadow-lg"
                    }`}
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0 animate-spin" />
                        جاري الاستخراج...
                      </>
                    ) : (
                      <>
                        <Scan className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                        استخراج النص
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Processing Status */}
              {isProcessing && (
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        جاري تحليل الصورة واستخراج النص...
                      </h3>
                      <Progress value={processingProgress} className="w-full mb-2" />
                      <p className="text-sm text-gray-600">
                        {processingProgress}% مكتمل
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Extracted Text Results */}
              {extractedText && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                        <span>النص المستخرج</span>
                        <Badge variant="outline">مكتمل</Badge>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      value={extractedText}
                      onChange={(e) => setExtractedText(e.target.value)}
                      rows={15}
                      className="font-mono text-sm"
                      dir="auto"
                    />

                    {/* Text Statistics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">عدد الكلمات</p>
                        <p className="text-lg font-bold text-blue-600">
                          {extractedText.split(/\s+/).filter((word) => word.length > 0).length}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">عدد الأحرف</p>
                        <p className="text-lg font-bold text-green-600">
                          {extractedText.length}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">دقة الاستخراج</p>
                        <p className="text-lg font-bold text-purple-600">
                          {confidenceThreshold}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-600">عدد الأسطر</p>
                        <p className="text-lg font-bold text-orange-600">
                          {extractedText.split("\n").length}
                        </p>
                      </div>
                    </div>

                    {/* Export Options */}
                    <div className="flex flex-wrap gap-2">
                      <Button onClick={copyToClipboard} variant="outline" size="sm">
                        <Copy className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                        نسخ
                      </Button>
                      <Button onClick={() => saveToFile('txt')} variant="outline" size="sm">
                        <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                        تصدير TXT
                      </Button>
                      <Button onClick={() => saveToFile('docx')} variant="outline" size="sm">
                        <FileText className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                        تصدير DOCX
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                        مشاركة
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar with Tips */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="shadow-lg border-blue-200 bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 space-x-reverse text-blue-700">
                    <Target className="h-5 w-5" />
                    <span>نصائح للحصول على أف��ل النتائج</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">1</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-blue-900">استخدم صوراً واضحة</p>
                        <p className="text-xs text-blue-700 mt-1">تأكد من وضوح النص وعدم وجود ضبابية</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">2</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-900">إضاءة جيدة</p>
                        <p className="text-xs text-green-700 mt-1">تجنب الظلال والانعكاسات</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">3</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-orange-900">التقط مباشرة</p>
                        <p className="text-xs text-orange-700 mt-1">احرص على أن تكون الصورة مستقيمة</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Guidelines Modal */}
      {showGuidelines && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white p-8 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold">
                      الإرشادات وشروط الاستخدام
                    </h3>
                    <p className="text-white/80 mt-1">
                      دليل شامل للحصول على أفضل نتائج الاستخراج
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowGuidelines(false)}
                  className="hover:bg-white/20 text-white"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div className="p-8 space-y-8">
              {/* Supported Languages Section */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <Globe className="h-6 w-6 text-blue-600" />
                  اللغات المدعومة
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {supportedLanguages.map((lang) => (
                    <div key={lang.code} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <span className="text-2xl">{lang.flag}</span>
                        <div>
                          <div className="font-medium text-blue-900">{lang.name}</div>
                          <div className="text-xs text-blue-700">{lang.specialization}</div>
                        </div>
                      </div>
                      <Badge className="text-xs text-blue-600 bg-blue-200 border-blue-300">
                        {lang.confidence}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage Guidelines */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                  <HelpCircle className="h-6 w-6 text-green-600" />
                  إرشادات الاستخدام
                </h4>
                <div className="space-y-4">
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>جودة الصورة:</strong> استخدم صوراً بدقة عالية (أعلى من 300 DPI) للحصول على أفضل النتائج.
                    </AlertDescription>
                  </Alert>
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>أنواع الملفات المدعومة:</strong> JPEG, PNG, GIF, BMP, TIFF, WebP
                    </AlertDescription>
                  </Alert>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>حد حجم الملف:</strong> أقصى حجم مسموح 10 ميجابايت لكل صورة.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              <div className="text-center">
                <Button
                  onClick={() => setShowGuidelines(false)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-12 py-3 text-lg rounded-xl"
                >
                  فهمت، أريد البدء الآن
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Settings className="h-6 w-6" />
                  <h3 className="text-2xl font-bold">إعدادات متقدمة</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(false)}
                  className="hover:bg-white/20 text-white"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label className="font-medium">التصحيح التلقائي</Label>
                    <p className="text-sm text-gray-600">��صحيح الأخطاء الإملائية تلقائياً</p>
                  </div>
                  <Switch checked={autoCorrection} onCheckedChange={setAutoCorrection} />
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label className="font-medium">الحفاظ على التخطيط</Label>
                    <p className="text-sm text-gray-600">المحافظة على تنسيق النص الأصلي</p>
                  </div>
                  <Switch checked={preserveLayout} onCheckedChange={setPreserveLayout} />
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label className="font-medium">تحسين الصورة</Label>
                    <p className="text-sm text-gray-600">تطبيق فلاتر لتحسين جودة الصورة</p>
                  </div>
                  <Switch checked={enhanceImage} onCheckedChange={setEnhanceImage} />
                </div>
                
                <div className="p-4 border rounded-lg">
                  <Label className="font-medium block mb-3">
                    ع��بة الثقة: {confidenceThreshold}%
                  </Label>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>أقل دقة</span>
                    <span>أعلى دقة</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowSettings(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700"
                >
                  حفظ الإعدادات
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
