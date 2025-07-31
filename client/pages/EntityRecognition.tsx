import React, { useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Tag, User, MapPin, Building, Calendar, Clock, Globe, Briefcase,
  Phone, Mail, Hash, DollarSign, Percent, FileText, Copy, Download,
  Share, Languages, Edit, Sparkles, Star, MessageCircle, BarChart3,
  Target, BookOpen, Settings, RefreshCw, Filter, Eye, Search, Brain,
  Users, CheckCircle, AlertTriangle, Info, Zap, Activity, TrendingUp,
  Database, Network, Shield, Award, Layers, Gauge, HelpCircle, X,
  Save, RotateCcw, Printer, FileDown, Trash2
} from "lucide-react";

interface Entity {
  text: string;
  type: string;
  confidence: number;
  startIndex: number;
  endIndex: number;
  metadata?: {
    [key: string]: any;
  };
}

interface EntityResult {
  entities: Entity[];
  summary: {
    totalEntities: number;
    entityTypes: { [key: string]: number };
    confidence: number;
  };
  processedText: string;
  processingTime: number;
}

// إعدادات الاستخراج
interface ExtractionSettings {
  recognitionMode: string;
  language: string;
  confidenceThreshold: number;
  enablePersons: boolean;
  enableOrganizations: boolean;
  enableLocations: boolean;
  enableDates: boolean;
  enableNumbers: boolean;
  enableContacts: boolean;
  customEntities: boolean;
  contextualAnalysis: boolean;
  multiLanguageDetection: boolean;
}

export default function EntityRecognition() {
  const [inputText, setInputText] = useState("");
  const [entityResult, setEntityResult] = useState<EntityResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentTab, setCurrentTab] = useState("text-recognition");
  
  // إعدادات الاستخراج
  const [extractionSettings, setExtractionSettings] = useState<ExtractionSettings>({
    recognitionMode: 'comprehensive',
    language: 'ar',
    confidenceThreshold: 0.7,
    enablePersons: true,
    enableOrganizations: true,
    enableLocations: true,
    enableDates: true,
    enableNumbers: true,
    enableContacts: true,
    customEntities: false,
    contextualAnalysis: true,
    multiLanguageDetection: false
  });
  
  // حالات الواجهة
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  
  // المراجع
  const fileInputRef = useRef<HTMLInputElement>(null);

  const supportedLanguages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  ];

  const recognitionModes = [
    {
      id: "basic",
      name: "أساسي",
      description: "استخراج الكيانات الأساسية فقط",
      icon: Tag,
    },
    {
      id: "detailed",
      name: "مفصل",
      description: "استخراج شامل مع معلومات إضافية",
      icon: Brain,
    },
    {
      id: "comprehensive",
      name: "شامل",
      description: "استخراج متقدم مع جميع أنواع الكيانات",
      icon: Activity,
    },
  ];

  const entityTypes = [
    {
      type: "PERSON",
      name: "الأشخاص",
      icon: User,
      color: "text-blue-600 bg-blue-50 border-blue-200",
      description: "أسماء الأشخاص والشخصيات المشهورة والألقاب",
      examples: ["أحمد محمد", "الدكتور سعد", "المهندس فاطمة"],
    },
    {
      type: "ORGANIZATION",
      name: "المؤسسات",
      icon: Building,
      color: "text-green-600 bg-green-50 border-green-200",
      description: "أسماء الشركات والمؤسسات والجامعات والوزارات",
      examples: ["شركة أرامكو", "جامعة الملك سعود", "وزارة التعليم"],
    },
    {
      type: "LOCATION",
      name: "الأماكن",
      icon: MapPin,
      color: "text-red-600 bg-red-50 border-red-200",
      description: "المدن والدول والمناطق والعناوين الجغرافية",
      examples: ["الرياض", "المملكة العربية السعودية", "شارع الملك فهد"],
    },
    {
      type: "DATE",
      name: "التواريخ",
      icon: Calendar,
      color: "text-purple-600 bg-purple-50 border-purple-200",
      description: "الت��اريخ والأيام والأوقات والفترات الزمنية",
      examples: ["15 ي��اير 2024", "يوم الأحد", "الساعة 3:30"],
    },
    {
      type: "NUMBER",
      name: "الأرقام",
      icon: Hash,
      color: "text-orange-600 bg-orange-50 border-orange-200",
      description: "الأرقام والكميات والنسب المئوية وال��حصائيات",
      examples: ["1000", "50%", "عشرة آلاف"],
    },
    {
      type: "EMAIL",
      name: "البريد الإلكتروني",
      icon: Mail,
      color: "text-cyan-600 bg-cyan-50 border-cyan-200",
      description: "عناوين البريد الإلكتروني ومواقع الويب",
      examples: ["ahmed@company.com", "www.example.com"],
    },
    {
      type: "PHONE",
      name: "أرقام الهاتف",
      icon: Phone,
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      description: "أرقام الهواتف والفاكس وأرقام الاتصال",
      examples: ["0501234567", "+966501234567", "011-4567890"],
    },
    {
      type: "MONEY",
      name: "المبالغ المالية",
      icon: DollarSign,
      color: "text-yellow-600 bg-yellow-50 border-yellow-200",
      description: "المبالغ المالية والعملات والأسعار",
      examples: ["500 ريال", "$1000", "ألف دولار"],
    },
  ];



  // دالة استخراج الكيانات
  const performRecognition = useCallback(async () => {
    if (!inputText.trim()) {
      alert("يرجى إدخال نص لاستخراج الكيانات");
      return;
    }
    
    setEntityResult(null); 
    setIsProcessing(true);
    setProcessingProgress(0);

    try {
      // محاكاة تقدم المعالجة
      const progressInterval = setInterval(() => {
        setProcessingProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // استخدام ع��وان الخادم المحلي مباشرة
      const apiUrl = import.meta.env.VITE_API_URL || "http://192.168.100.31:3000";
      console.log("API URL:", apiUrl);
      console.log("Request data:", {
        text: inputText.substring(0, 100) + "...",
        language: extractionSettings.language,
        recognitionMode: extractionSettings.recognitionMode
      });

      // إنشاء AbortController للتحكم في timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 ثانية timeout

      const response = await fetch(`${apiUrl}/api/entity-recognition`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          text: inputText,
          language: extractionSettings.language,
          recognitionMode: extractionSettings.recognitionMode,
          enablePersons: extractionSettings.enablePersons,
          enableOrganizations: extractionSettings.enableOrganizations,
          enableLocations: extractionSettings.enableLocations,
          enableDates: extractionSettings.enableDates,
          enableNumbers: extractionSettings.enableNumbers,
          enableContacts: extractionSettings.enableContacts,
          confidenceThreshold: extractionSettings.confidenceThreshold,
        }),
      });

      clearTimeout(timeoutId);

      clearInterval(progressInterval);
      setProcessingProgress(100);

      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error(`خطأ من الخادم (${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Response data:", data);

      // التحقق من صحة البيانات
      if (!data || !data.entities) {
        console.warn("Invalid response format, creating mock data");
        throw new Error("تنسيق البيانات المستلمة غير صحيح");
      }

      setEntityResult(data);

    } catch (error: any) {
      console.error("فشل طلب استخراج الكيانات:", error);

      // معالجة أخطاء الـ timeout
      if (error.name === 'AbortError') {
        alert("انتهت مهلة الطلب. يرجى المحاولة مرة أخرى أو استخدام نص أقصر.");
        return;
      }

      // في حالة فشل الاتصال، استخدم بيانات تجريبية للعرض
      if (error.message.includes("Failed to fetch")) {
        console.log("استخدام بيانات تجريبية للعرض...");

        // بيانات تجريبية للعرض
        const mockResult = {
          entities: [
            {
              text: "أحمد محمد",
              type: "PERSON",
              confidence: 0.95,
              startIndex: inputText.indexOf("أحمد محمد"),
              endIndex: inputText.indexOf("أحمد محمد") + "أحمد محمد".length,
              metadata: {}
            },
            {
              text: "الرياض",
              type: "LOCATION",
              confidence: 0.92,
              startIndex: inputText.indexOf("الرياض"),
              endIndex: inputText.indexOf("الرياض") + "الرياض".length,
              metadata: {}
            }
          ].filter(entity => entity.startIndex !== -1), // فلترة الكيانات غير الموجودة
          summary: {
            totalEntities: 0,
            entityTypes: {},
            confidence: 0.9
          },
          processedText: inputText,
          processingTime: 1200
        };

        // حساب الإحصائيات
        mockResult.summary.totalEntities = mockResult.entities.length;
        mockResult.entities.forEach(entity => {
          mockResult.summary.entityTypes[entity.type] =
            (mockResult.summary.entityTypes[entity.type] || 0) + 1;
        });

        if (mockResult.entities.length > 0) {
          setEntityResult(mockResult);
          alert("تم استخدام بيانات تجريبية للعرض نظراً لعدم توفر الاتصال بالخادم");
        } else {
          alert("فشل الاتصال بالخادم. يرجى التحقق من الشبكة والمحاولة مرة أخرى.");
        }
      } else {
        alert("عذراً، حدث خطأ أثناء محاولة استخراج الكيانات: " + error.message);
      }
    } finally {
      setIsProcessing(false);
    }
  }, [inputText, extractionSettings]);

  // دالة تصدير النتائج
  const exportResults = (format: string) => {
    if (!entityResult) return;
    
    console.log(`Exporting results as ${format}`);
    // تطبيق وظيفة التصدير هنا
  };

  // دالة نسخ النتائج
  const copyResults = async () => {
    if (!entityResult) return;
    
    const resultText = entityResult.entities.map(entity => 
      `${entity.text} (${getEntityTypeConfig(entity.type).name})`
    ).join('\n');
    
    try {
      await navigator.clipboard.writeText(resultText);
      alert('تم نسخ النتائج بنجاح');
    } catch (error) {
      console.error('فشل في نسخ النتائج:', error);
    }
  };

  // دالة الحصول على إعداد��ت نوع الكيان
  const getEntityTypeConfig = (type: string) => {
    return entityTypes.find((et) => et.type === type) || entityTypes[0];
  };

  // دالة تمييز الكيانات في النص
  const highlightEntities = (text: string, entities: Entity[]) => {
    if (!entities || entities.length === 0) return text;

    let highlightedText = text;
    const sortedEntities = [...entities].sort((a, b) => b.startIndex - a.startIndex);

    sortedEntities.forEach((entity) => {
      const entityConfig = getEntityTypeConfig(entity.type);
      const before = highlightedText.substring(0, entity.startIndex);
      const entityText = highlightedText.substring(entity.startIndex, entity.endIndex);
      const after = highlightedText.substring(entity.endIndex);

      highlightedText = `${before}<span class="px-2 py-1 rounded-md ${entityConfig.color} font-medium" title="${entityConfig.name} - ${Math.round(entity.confidence * 100)}% ثقة">${entityText}</span>${after}`;
    });

    return highlightedText;
  };

  return (
    <div className="space-y-8">
      {/* وصف الخدمة */}
      <div className="text-center mb-6">
        <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto flex flex-col gap-2">
          <Button
            onClick={() => setShowGuidelinesModal(true)}
            className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
            title="الإرشادات وشروط الاستخدام"
          >
            <HelpCircle className="h-4 w-4 text-blue-600" />
            <span className="text-blue-700 font-medium">الإرشادات</span>
          </Button>
          <Button
            onClick={() => setShowSettingsModal(true)}
            className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
            title="الإعدادات"
          >
            <Settings className="h-4 w-4 text-blue-600" />
            <span className="text-blue-700 font-medium">الإعدادات</span>
          </Button>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center relative shadow-lg">
              <Tag className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Brain className="h-3 w-3 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              خدمة التعرف على الكيانات و استخراجها آليا

            </h2>
          </div>

        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <div className="space-y-6">
        {/* التبويبات */}
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 h-auto p-1 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
            <TabsTrigger 
              value="text-recognition" 
              className="flex items-center gap-3 py-4 px-6 text-lg font-medium data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-blue-700 transition-all duration-200"
            >
              <FileText className="h-5 w-5" />
              <span>النص</span>
            </TabsTrigger>
          </TabsList>

          {/* تبويب النص */}
          <TabsContent value="text-recognition" className="space-y-6 mt-6">
            <div className="max-w-5xl mx-auto">
              {/* قسم الإدخال ال��ئيسي */}
              <div className="space-y-6">
                {/* إدخال النص */}
                <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 p-6">
                    <CardTitle className="flex items-center gap-3">
                      <FileText className="h-6 w-6 text-blue-600" />
                      <span>النص المراد تحليله</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-lg font-medium mb-3 block">النص</Label>
                        <Textarea
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          rows={12}
                          className="text-lg resize-none"
                          placeholder="اكتب أو الصق النص الذي تريد استخراج الكيانات م��ه هنا..."
                          dir="auto"
                        />
                        <div className="flex justify-between text-sm text-gray-500 mt-2">
                          <span>
                            عدد الكلمات:{" "}
                            {inputText.split(/\s+/).filter((word) => word.length > 0).length}
                          </span>
                          <span>عدد الأحرف: {inputText.length}</span>
                        </div>
                      </div>
                      {/* زر الاستخراج داخل البطاقة */}
                      <div className="pt-4 border-t border-gray-200">
                        <div className="text-center">
                          <Button
                            onClick={performRecognition}
                            size="lg"
                            disabled={!inputText.trim() || isProcessing}
                            className="px-8 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                          >
                            <Brain className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                            {isProcessing ? "جاري الاستخ��اج..." : "استخراج الكيانات"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* حالة المعالجة */}
                {isProcessing && (
                  <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          جاري استخراج وتحليل الكيانات...
                        </h3>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div
                            className="bg-gradient-to-r from-cyan-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${processingProgress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-600">
                          {processingProgress}% مكتمل
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* النتائج */}
                {entityResult && (
                  <div className="lg:col-span-4 space-y-6">
                    {/* ملخص النتائج */}
                    <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                      <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 p-6">
                        <CardTitle className="flex items-center gap-3">
                          <BarChart3 className="h-6 w-6 text-green-600" />
                          <span>ملخص النتائج</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="text-center">
                            <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-blue-100">
                              <Tag className="h-12 w-12 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              إجمال�� الكيانات
                            </h3>
                            <div className="text-3xl font-bold text-blue-600">
                              {entityResult.summary.totalEntities}
                            </div>
                          </div>

                          <div className="text-center">
                            <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-green-100">
                              <Target className="h-12 w-12 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              متوسط الثقة
                            </h3>
                            <div className="text-3xl font-bold text-green-600">
                              {Math.round(entityResult.summary.confidence * 100)}%
                            </div>
                          </div>

                          <div className="text-center">
                            <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-purple-100">
                              <Layers className="h-12 w-12 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              أنواع الكيانات
                            </h3>
                            <div className="text-3xl font-bold text-purple-600">
                              {Object.keys(entityResult.summary.entityTypes).length}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-4">
                            توزيع أنواع الكيانات
                          </h4>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(entityResult.summary.entityTypes).map(
                              ([type, count]) => {
                                const entityConfig = getEntityTypeConfig(type);
                                return (
                                  <div
                                    key={type}
                                    className={`p-3 rounded-lg border ${entityConfig.color}`}
                                  >
                                    <div className="flex items-center space-x-2 space-x-reverse">
                                      <entityConfig.icon className="h-4 w-4" />
                                      <span className="text-sm font-medium">
                                        {entityConfig.name}
                                      </span>
                                    </div>
                                    <div className="text-2xl font-bold mt-2">
                                      {count}
                                    </div>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* النص مع الكيانات المميزة */}
                    <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                      <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 p-6">
                        <CardTitle className="flex items-center gap-3">
                          <Eye className="h-6 w-6 text-purple-600" />
                          <span>النص مع الكيانات المميزة</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div
                          className="p-4 bg-gray-50 rounded-lg border text-sm leading-relaxed"
                          dir="auto"
                          dangerouslySetInnerHTML={{
                            __html: highlightEntities(
                              entityResult.processedText,
                              entityResult.entities
                            ),
                          }}
                        />
                      </CardContent>
                    </Card>

                    {/* قائمة الكيانات */}
                    <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                      <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6">
                        <CardTitle className="flex items-center gap-3">
                          <Database className="h-6 w-6 text-indigo-600" />
                          <span>قائمة الكيانات المستخرجة</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          {entityResult.entities.map((entity, index) => {
                            const entityConfig = getEntityTypeConfig(entity.type);
                            return (
                              <div
                                key={index}
                                className={`p-4 border rounded-lg ${entityConfig.color}`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center space-x-2 space-x-reverse">
                                    <entityConfig.icon className="h-5 w-5" />
                                    <span className="font-medium text-lg">
                                      {entity.text}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2 space-x-reverse">
                                    <Badge variant="outline">
                                      {entityConfig.name}
                                    </Badge>
                                    <Badge
                                      variant={
                                        entity.confidence >= 0.8
                                          ? "default"
                                          : entity.confidence >= 0.6
                                            ? "secondary"
                                            : "destructive"
                                      }
                                    >
                                      {Math.round(entity.confidence * 100)}% ثقة
                                    </Badge>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-600">
                                  <span>الموقع في النص: </span>
                                  <span className="font-mono">
                                    {entity.startIndex} - {entity.endIndex}
                                  </span>
                                  {entity.metadata && (
                                    <div className="mt-2">
                                      <span>معلومات إضافية: </span>
                                      <span className="font-mono">
                                        {JSON.stringify(entity.metadata)}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    {/* خيارات التصدير */}
                    <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
                      <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 p-6">
                        <CardTitle className="flex items-center gap-3">
                          <Download className="h-6 w-6 text-green-600" />
                          <span>تصدير ومشاركة النتائج</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-3">
                          <Button
                            onClick={() => exportResults("json")}
                            variant="outline"
                            className="flex items-center gap-2"
                          >
                            <Download className="h-4 w-4" />
                            تصدير JSON
                          </Button>
                          <Button
                            onClick={() => exportResults("csv")}
                            variant="outline"
                            className="flex items-center gap-2"
                          >
                            <FileDown className="h-4 w-4" />
                            تصدير CSV
                          </Button>
                          <Button
                            onClick={() => exportResults("pdf")}
                            variant="outline"
                            className="flex items-center gap-2"
                          >
                            <Printer className="h-4 w-4" />
                            تقرير PDF
                          </Button>
                          <Button 
                            onClick={copyResults}
                            variant="outline"
                            className="flex items-center gap-2"
                          >
                            <Copy className="h-4 w-4" />
                            نسخ النتائج
                          </Button>
                          <Button 
                            variant="outline"
                            className="flex items-center gap-2"
                          >
                            <Share className="h-4 w-4" />
                            مشاركة
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>

            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* مودال الإعدادات */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* هيدر المودال */}
            <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-8">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Settings className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">إعدادات الاستخراج</h2>
                    <p className="text-blue-100 mt-1">تخصيص إعدادات استخراج الكيانات</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setExtractionSettings(prev => ({
                        ...prev,
                        enablePersons: true,
                        enableOrganizations: true,
                        enableLocations: true,
                        enableDates: true,
                        enableNumbers: true,
                        enableContacts: true,
                        customEntities: true,
                        contextualAnalysis: true,
                        multiLanguageDetection: true
                      }));
                    }}
                    className="text-white hover:bg-white/20 border border-white/30"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    اختيار الكل
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setExtractionSettings(prev => ({
                        ...prev,
                        enablePersons: false,
                        enableOrganizations: false,
                        enableLocations: false,
                        enableDates: false,
                        enableNumbers: false,
                        enableContacts: false,
                        customEntities: false,
                        contextualAnalysis: false,
                        multiLanguageDetection: false
                      }));
                    }}
                    className="text-white hover:bg-white/20 border border-white/30"
                  >
                    <X className="h-4 w-4 mr-2" />
                    إلغا�� الكل
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowSettingsModal(false)}
                    className="text-white hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
            
            {/* محتوى المودال */}
            <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* إعدادات الاستخراج */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">إعدادات الاستخراج</h3>
                  
                  <div>
                    <Label className="text-sm font-medium mb-2 block">نوع الاستخراج</Label>
                    <Select
                      value={extractionSettings.recognitionMode}
                      onValueChange={(value) => setExtractionSettings(prev => ({...prev, recognitionMode: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {recognitionModes.map((mode) => (
                          <SelectItem key={mode.id} value={mode.id}>
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <mode.icon className="h-4 w-4" />
                              <div>
                                <div>{mode.name}</div>
                                <div className="text-xs text-gray-500">
                                  {mode.description}
                                </div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">اللغة</Label>
                    <Select
                      value={extractionSettings.language}
                      onValueChange={(value) => setExtractionSettings(prev => ({...prev, language: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {supportedLanguages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            <div className="flex items-center space-x-2 space-x-reverse">
                              <span>{lang.flag}</span>
                              <span>{lang.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">حد الثقة المطلوب</Label>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0.5"
                        max="1"
                        step="0.05"
                        value={extractionSettings.confidenceThreshold}
                        onChange={(e) => setExtractionSettings(prev => ({...prev, confidenceThreshold: Number(e.target.value)}))}
                        className="w-full"
                      />
                      <div className="text-sm text-gray-600 text-center">
                        {Math.round(extractionSettings.confidenceThreshold * 100)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* أنواع الكيانات المطلوبة */}
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">أنواع الكيانات ال��طلوبة</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-600" />
                        الأشخاص
                      </Label>
                      <Switch
                        checked={extractionSettings.enablePersons}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enablePersons: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-green-600" />
                        المؤسسات
                      </Label>
                      <Switch
                        checked={extractionSettings.enableOrganizations}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enableOrganizations: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-red-600" />
                        الأماكن
                      </Label>
                      <Switch
                        checked={extractionSettings.enableLocations}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enableLocations: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-purple-600" />
                        التواريخ
                      </Label>
                      <Switch
                        checked={extractionSettings.enableDates}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enableDates: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Hash className="h-4 w-4 text-orange-600" />
                        الأرقام
                      </Label>
                      <Switch
                        checked={extractionSettings.enableNumbers}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enableNumbers: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-cyan-600" />
                        معلومات الاتصال
                      </Label>
                      <Switch
                        checked={extractionSettings.enableContacts}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, enableContacts: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-indigo-600" />
                        الكيانات المخصصة
                      </Label>
                      <Switch
                        checked={extractionSettings.customEntities}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, customEntities: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Brain className="h-4 w-4 text-pink-600" />
                        التحليل السياقي
                      </Label>
                      <Switch
                        checked={extractionSettings.contextualAnalysis}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, contextualAnalysis: checked}))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-teal-600" />
                        اكتشاف متعدد اللغات
                      </Label>
                      <Switch
                        checked={extractionSettings.multiLanguageDetection}
                        onCheckedChange={(checked) => setExtractionSettings(prev => ({...prev, multiLanguageDetection: checked}))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* تذييل المودال */}
            <div className="p-6 bg-gray-50 border-t flex justify-between gap-4">
              <Button
                variant="outline"
                onClick={() => setShowSettingsModal(false)}
                className="flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                إلغاء
              </Button>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setExtractionSettings({
                      recognitionMode: 'comprehensive',
                      language: 'ar',
                      confidenceThreshold: 0.7,
                      enablePersons: true,
                      enableOrganizations: true,
                      enableLocations: true,
                      enableDates: true,
                      enableNumbers: true,
                      enableContacts: true,
                      customEntities: false,
                      contextualAnalysis: true,
                      multiLanguageDetection: false
                    });
                  }}
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  استعادة الافتراضي
                </Button>
                <Button
                  onClick={() => setShowSettingsModal(false)}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Save className="h-4 w-4" />
                  حفظ الإعدادات
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* مودال الإرشادات */}
      {showGuidelinesModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* هيدر ا��مودال */}
            <div className="relative bg-gradient-to-br from-green-600 via-blue-600 to-purple-700 text-white p-8">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <HelpCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">دليل الإرشادات وشروط الاستخدام</h2>
                    <p className="text-green-100 mt-1">تعليمات شاملة لاستخدام خدمة التعرف على الكيانات</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowGuidelinesModal(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            {/* محتوى المودال */}
            <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto space-y-6">
              {/* قسم الترحيب */}
              <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-blue-600" />
                  مرحباً بك في خدمة التعرف على الكيانات
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  خدمة متطورة لاستخراج وتحديد الكيانات المهمة من النصوص باستخدام تقن��ات الذكاء الاصطناعي.
                  تساعدك في تحليل النصوص وفهرسة المحتوى وإستخراج المعلومات المفيدة بدقة عالية.
                </p>
              </div>

              {/* محتوى الإرشادات في بطاقات */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* كيفية الاستخدام */}
                <Card className="border border-blue-200 shadow-lg">
                  <CardHeader className="bg-blue-50 pb-3">
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <BookOpen className="h-5 w-5" />
                      كيفية الاستخدام
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="space-y-2 text-sm">
                      <p><strong>1.</strong> اكتب أو الصق النص في حقل الإدخال</p>
                      <p><strong>2.</strong> اختر الإعدادات المناسبة من أيقونة الإعدادات</p>
                      <p><strong>3.</strong> انقر على زر "استخراج الكيانات"</p>
                      <p><strong>4.</strong> راجع النتائج واستخدم خيارات التصدير</p>
                    </div>
                  </CardContent>
                </Card>

                {/* أفضل الممارسات */}
                <Card className="border border-green-200 shadow-lg">
                  <CardHeader className="bg-green-50 pb-3">
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <Target className="h-5 w-5" />
                      أفضل الممارسات
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="space-y-2 text-sm">
                      <p><strong>•</strong> استخدم نصوص و��ضحة ومكتوبة بشكل صحيح</p>
                      <p><strong>•</strong> اختر اللغة الصحي��ة للنص</p>
                      <p><strong>•</strong> حدد أنواع الكيانات المطلوبة فقط</p>
                      <p><strong>•</strong> راجع النتائج وتحقق من دقتها</p>
                    </div>
                  </CardContent>
                </Card>

                {/* الميزا�� المتاحة */}
                <Card className="border border-purple-200 shadow-lg">
                  <CardHeader className="bg-purple-50 pb-3">
                    <CardTitle className="flex items-center gap-2 text-purple-700">
                      <Zap className="h-5 w-5" />
                      الميزات المتاحة
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="space-y-2 text-sm">
                      <p><strong>•</strong> استخراج الأشخاص والمؤسسات</p>
                      <p><strong>•</strong> تحديد الأ��اكن والتواريخ</p>
                      <p><strong>•</strong> استخراج الأرقام ومعلومات الاتصال</p>
                      <p><strong>•</strong> تحليل سياقي متقدم</p>
                      <p><strong>•</strong> دعم متعد�� اللغات</p>
                    </div>
                  </CardContent>
                </Card>

                {/* الأمان والخصوصية */}
                <Card className="border border-orange-200 shadow-lg">
                  <CardHeader className="bg-orange-50 pb-3">
                    <CardTitle className="flex items-center gap-2 text-orange-700">
                      <Shield className="h-5 w-5" />
                      الأمان والخصوصية
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="space-y-2 text-sm">
                      <p><strong>•</strong> حماية كاملة للنصوص المرسلة</p>
                      <p><strong>•</strong> عدم حفظ المحتوى بعد المع��لجة</p>
                      <p><strong>•</strong> تشفير البيانات أثناء النقل</p>
                      <p><strong>•</strong> معا��ير أمان عالمية</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* دليل أنواع الكيانات */}
              <Card className="border border-gray-200 shadow-lg">
                <CardHeader className="bg-gray-50 pb-3">
                  <CardTitle className="flex items-center gap-2 text-gray-700">
                    <BookOpen className="h-5 w-5" />
                    دليل أنواع الكيانات
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {entityTypes.map((entityType) => (
                      <div
                        key={entityType.type}
                        className={`p-4 rounded-lg border ${entityType.color}`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <entityType.icon className="h-5 w-5" />
                          <span className="font-semibold">{entityType.name}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{entityType.description}</p>
                        <div className="text-xs text-gray-500">
                          <strong>أمثلة:</strong> {entityType.examples?.join("، ")}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* قسم المساعدة */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                  تحتاج مساعدة إضافية��
                </h3>
                <p className="text-gray-700 mb-4">
                  فريق الدعم التقني متاح لمساعدتك في حل أي مشاكل أو الإجابة على استفساراتك حول الخدمة.
                </p>
                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    ��واصل معنا
                  </Button>
                  <Button size="sm" variant="outline" className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    المساعدة
                  </Button>
                </div>
              </div>
            </div>
            
            {/* تذييل المودال */}
            <div className="p-6 bg-gray-50 border-t">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>بالمتابعة، أنت توافق على شروط الاستخدام وسياسة الخصوصية</span>
                </div>
                <Button
                  onClick={() => setShowGuidelinesModal(false)}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  فهمت، إغلاق
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
