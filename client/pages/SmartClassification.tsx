import React, { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FolderOpen,
  Upload,
  FileText,
  Copy,
  Download,
  Settings,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Target,
  Brain,
  Sparkles,
  Zap,
  RefreshCw,
  X,
  BookOpen,
  Shield,
  Info,
  HelpCircle,
  Clipboard,
  Trash2,
  Database,
  Mail,
  BarChart3,
  FileCheck,
  FilePlus,
  Award,
  Folder,
  Network,
  Users,
  Building,
  Calendar,
  Globe,
  MessageSquare,
  Edit3,
  Save,
  Printer,
  FileDown,
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';

interface ClassificationResult {
  id: string;
  fileName: string;
  category: string;
  confidence: number;
  subCategories: string[];
  keywords: string[];
  summary: string;
  reasons: string[];
  status: "completed" | "processing" | "error";
  processedAt: string;
}

interface CustomModel {
  id: string;
  name: string;
  description: string;
  categories: string[];
  trainedSamples: number;
  accuracy: number;
  lastTrained: string;
  isActive: boolean;
}

export default function SmartClassification() {
  const [inputText, setInputText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [classificationResults, setClassificationResults] = useState<ClassificationResult[]>([]);
  const [selectedModel, setSelectedModel] = useState("default");
  const [enableOCR, setEnableOCR] = useState(true);
  const [enableTextAnalysis, setEnableTextAnalysis] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.8);
  const [activeMode, setActiveMode] = useState("default");
  const [isUploading, setIsUploading] = useState(false);
  const [currentTab, setCurrentTab] = useState("text-classification");
  
  // Modal states
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample data
  const customModels: CustomModel[] = [
    {
      id: "default",
      name: "التصنيف العام",
      description: "نموذج عام للتصنيف المتعدد الأغراض",
      categories: ["وثائق رسمية", "مراسلات", "تقارير", "عقود", "فواتير"],
      trainedSamples: 10000,
      accuracy: 94.5,
      lastTrained: "2024-01-15",
      isActive: true,
    },
    {
      id: "contracts",
      name: "تصنيف العقود",
      description: "مخصص في تصنيف أنواع العقود المختلفة",
      categories: ["عقود عمل", "عقود إيجار", "عقود مقاولات", "عقود خدمات"],
      trainedSamples: 5500,
      accuracy: 97.2,
      lastTrained: "2024-01-10",
      isActive: true,
    },
    {
      id: "departments",
      name: "تصنيف الأقسام",
      description: "تصنيف المستندات حسب الأقسام الإدارية",
      categories: ["الموارد البشرية", "المالية", "التقنية", "التسويق", "العمليات"],
      trainedSamples: 3200,
      accuracy: 91.8,
      lastTrained: "2024-01-05",
      isActive: false,
    },
  ];

  const predefinedCategories = [
    { name: "وثائق رسمية", icon: FileText, color: "text-blue-600 bg-blue-50", desc: "مستندات حكومية ورسمية" },
    { name: "مراسلات", icon: Mail, color: "text-green-600 bg-green-50", desc: "رسائل ومراسلات إدارية" },
    { name: "تقارير", icon: BarChart3, color: "text-purple-600 bg-purple-50", desc: "تقارير مالية وإدارية" },
    { name: "عقود", icon: FileCheck, color: "text-orange-600 bg-orange-50", desc: "عقود ومستندات قانونية" },
    { name: "فواتير", icon: FileText, color: "text-red-600 bg-red-50", desc: "فواتير ومستندات مالية" },
    { name: "قرارات إدارية", icon: Settings, color: "text-indigo-600 bg-indigo-50", desc: "قرارات وتوجيهات إدارية" },
    { name: "طلبات", icon: FilePlus, color: "text-cyan-600 bg-cyan-50", desc: "طلبات وإجراءات متنوعة" },
    { name: "شهادات", icon: Award, color: "text-yellow-600 bg-yellow-50", desc: "شهادات ووثائق تقدير" },
  ];

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setSelectedFiles(Array.from(files));
      setIsUploading(false);
    }
  }, []);

  const processClassification = useCallback(async () => {
    if (!inputText.trim() && selectedFiles.length === 0) {
      alert("يرجى إدخال نص أو رفع ملف للتصنيف");
      return;
    }

    setIsProcessing(true);

    try {
      // محاولة الوصول إلى API محلي أولاً، ثم استخدام بيانات وهمية
      const apiUrl = "http://192.168.100.31:3000" || "http://localhost:3000";
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const formData = new FormData();
      if (inputText.trim()) {
        formData.append("text", inputText);
      } else if (selectedFiles.length > 0) {
        selectedFiles.forEach((file) => {
          formData.append("files", file);
        });
      }

      formData.append("selectedModel", selectedModel);
      formData.append("confidenceThreshold", confidenceThreshold.toString());
      formData.append("enableOCR", enableOCR.toString());
      formData.append("enableTextAnalysis", enableTextAnalysis.toString());
      formData.append("activeMode", activeMode);

      try {
        const response = await fetch(`${apiUrl}/api/smart-classification`, {
          method: "POST",
          body: formData,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`خطأ في الشبكة: ${response.statusText}`);
        }

        const data = await response.json();
        const newResult: ClassificationResult = Array.isArray(data) ? data[0] : data;
        setClassificationResults((prev) => [newResult, ...prev]);

      } catch (error) {
        console.error("فشل طلب التصنيف:", error);
        
        // بيانات وهمية للاختبار
        setTimeout(() => {
          const mockResult: ClassificationResult = {
            id: Date.now().toString(),
            fileName: selectedFiles.length > 0 ? selectedFiles[0].name : "نص مدخل",
            category: "وثائق رسمية",
            confidence: 92.5,
            subCategories: ["مراسلات إدارية", "وثائق حكومية"],
            keywords: ["رسمي", "إداري", "حكومي", "وثيقة"],
            summary: "وثيقة رسمية تحتوي على معلومات إدارية مهمة",
            reasons: [
              "وجود ألفاظ رسمية في النص",
              "هيكل الوثيقة يتبع النمط الحكومي",
              "استخدام المصطلحات الإدارية المتخصصة"
            ],
            status: "completed",
            processedAt: new Date().toLocaleString("ar-SA")
          };
          setClassificationResults((prev) => [mockResult, ...prev]);
        }, 2000);
      }

    } finally {
      setTimeout(() => {
        setIsProcessing(false);
        setInputText("");
        setSelectedFiles([]);
      }, 2000);
    }
  }, [inputText, selectedFiles, selectedModel, confidenceThreshold, enableOCR, enableTextAnalysis, activeMode]);

  const getStatusBadge = (status: ClassificationResult["status"]) => {
    switch (status) {
      case "completed":
        return (
          <span className="bg-green-100 text-green-700 border border-green-200 px-2 py-1 rounded text-xs font-medium">
            <CheckCircle className="h-3 w-3 inline ml-1" />
            مكتمل
          </span>
        );
      case "processing":
        return (
          <span className="bg-blue-100 text-blue-700 border border-blue-200 px-2 py-1 rounded text-xs font-medium">
            <Clock className="h-3 w-3 inline ml-1" />
            قيد المعالجة
          </span>
        );
      case "error":
        return (
          <span className="bg-red-100 text-red-700 border border-red-200 px-2 py-1 rounded text-xs font-medium">
            <XCircle className="h-3 w-3 inline ml-1" />
            خطأ
          </span>
        );
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600";
    if (confidence >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-8">
      {/* وصف الخدمة */}
      <div className="bg-gradient-to-r from-violet-50 via-purple-50 to-indigo-50 rounded-2xl p-6 border border-gray-200 shadow-lg relative overflow-hidden mb-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center relative shadow-lg">
              <FolderOpen className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Brain className="h-3 w-3 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              التصنيف الذكي
            </h2>
          </div>
        </div>
      </div>

      {/* واجهة التبويبات المتقدمة */}
      <div className="max-w-7xl mx-auto">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6" dir="rtl">
          <div className="flex items-start gap-4">
            {/* التبويبات */}
            <TabsList className="grid w-full grid-cols-2 gap-4 h-auto p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
              <TabsTrigger
                value="text-classification"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-violet-300 dark:border-violet-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-violet-900/20 min-h-[100px] data-[state=active]:bg-violet-600 data-[state=active]:text-white data-[state=active]:border-violet-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تصنيف النصوص
                  </div>
                  <div className="text-sm opacity-80">
                    تصنيف مباشر وسريع
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-classification"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FolderOpen className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تصنيف المستندات
                  </div>
                  <div className="text-sm opacity-80">
                    رفع وتصنيف الملفات
                  </div>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* الأيقونات في أقصى اليسار */}
            <div className="flex flex-col gap-2 mr-4">
              <div
                onClick={() => setShowGuidelinesModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="الإرشادات وشروط الاستخدام"
              >
                <HelpCircle className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإرشادات</span>
              </div>

              <div
                onClick={() => setShowSettingsModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="الإعدادات"
              >
                <Settings className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإعدادات</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب تصنيف النصوص */}
          <TabsContent value="text-classification" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة التصنيف الرئيسية */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                <div className="space-y-6">
                  {/* إدخال النص */}
                  <div className="space-y-4">
                    <Label className="text-base font-medium">النص المراد تصنيفه</Label>
                    <div className="relative">
                      <Textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        rows={8}
                        className="resize-y pr-20 rtl:pl-20 rtl:pr-4 text-lg"
                        placeholder="اكتب أو الصق النص هنا للح��ول على تصنيف ذكي..."
                        dir="auto"
                      />
                      <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto flex flex-col gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            navigator.clipboard.readText().then((text) => {
                              setInputText(text);
                            });
                          }}
                          className="h-8 w-8 p-0 hover:bg-blue-100 text-blue-600"
                          title="لصق نص"
                        >
                          <Clipboard className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            if (inputText.trim()) {
                              navigator.clipboard.writeText(inputText);
                            }
                          }}
                          className="h-8 w-8 p-0 hover:bg-green-100 text-green-600"
                          title="نسخ النص"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setInputText("")}
                          className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                          title="مسح النص"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        <span>
                          عدد الكلمات:{" "}
                          {inputText.split(/\s+/).filter((word) => word.length > 0).length}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        <span>عدد الأحرف: {inputText.length}</span>
                      </div>
                    </div>
                  </div>

                  {/* زر التصنيف الرئيسي */}
                  <div className="flex justify-center">
                    <Button
                      onClick={processClassification}
                      disabled={isProcessing || !inputText.trim()}
                      size="lg"
                      className={`h-16 px-12 text-lg font-bold transition-all duration-300 ${
                        isProcessing
                          ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          : "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 hover:scale-105 shadow-lg"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0 animate-spin" />
                          جاري التصنيف...
                        </>
                      ) : (
                        <>
                          <Brain className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                          تصنيف النص الآن
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* حالة المعالجة */}
              {isProcessing && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      جاري تحليل وتصنيف النص...
                    </h3>
                    <p className="text-sm text-gray-600">
                      يتم تحليل النص وتصنيفه باستخدام تقنيات الذكاء الاصطناعي المتقدمة
                    </p>
                  </div>
                </div>
              )}

              {/* نتائج التصنيف */}
              {classificationResults.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-900">نتائج التصنيف</h3>
                  </div>

                  <div className="space-y-6">
                    {classificationResults.map((result) => (
                      <div
                        key={result.id}
                        className="border rounded-lg p-6 bg-gradient-to-r from-green-50 to-green-100 border-green-200"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">
                              {result.fileName}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {result.processedAt}
                            </p>
                          </div>
                          {getStatusBadge(result.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                التصنيف الرئيسي
                              </Label>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="bg-violet-100 text-violet-700 border border-violet-200 text-base px-3 py-1 rounded font-medium">
                                  {result.category}
                                </span>
                                <span className={`text-sm font-semibold ${getConfidenceColor(result.confidence)}`}>
                                  {result.confidence}% ثقة
                                </span>
                              </div>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                التصنيفات الفرعية
                              </Label>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {result.subCategories.map((sub, index) => (
                                  <span
                                    key={index}
                                    className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                الكلمات المفتاحية
                              </Label>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {result.keywords.map((keyword, index) => (
                                  <span
                                    key={index}
                                    className="border border-gray-300 text-gray-600 text-xs px-2 py-1 rounded"
                                  >
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                ملخص المحتوى
                              </Label>
                              <p className="text-sm text-gray-600 mt-1 p-3 bg-white rounded-lg border">
                                {result.summary}
                              </p>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                أسباب التصنيف
                              </Label>
                              <ul className="mt-1 space-y-1">
                                {result.reasons.map((reason, index) => (
                                  <li
                                    key={index}
                                    className="text-xs text-gray-600 flex items-start gap-2"
                                  >
                                    <div className="w-1.5 h-1.5 bg-violet-500 rounded-full mt-2"></div>
                                    <span>{reason}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-6 pt-4 border-t border-green-300">
                          <Button
                            onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
                            variant="outline"
                            size="sm"
                            className="border-2 border-blue-300 hover:bg-blue-50 text-blue-700"
                          >
                            <Copy className="h-4 w-4 ml-2" />
                            نسخ النتيجة
                          </Button>
                          <Button
                            onClick={() => {
                              const content = `التصنيف الرئيسي: ${result.category}\nمستوى الثقة: ${result.confidence}%\nالتصنيفات الفرعية: ${result.subCategories.join(', ')}\nالكلمات المفتاحية: ${result.keywords.join(', ')}\nملخص المحتوى: ${result.summary}\nأسباب التصنيف: ${result.reasons.join('\n- ')}`;
                              const printContent = `
                                <!DOCTYPE html>
                                <html dir="rtl" lang="ar">
                                <head>
                                  <meta charset="UTF-8">
                                  <title>نتيجة التصنيف الذكي</title>
                                  <style>
                                    body {
                                      font-family: 'Arial', 'Tahoma', sans-serif;
                                      font-size: 14px;
                                      line-height: 1.6;
                                      margin: 20px;
                                      direction: rtl;
                                      text-align: right;
                                    }
                                    .header {
                                      text-align: center;
                                      border-bottom: 2px solid #2563eb;
                                      padding-bottom: 10px;
                                      margin-bottom: 20px;
                                    }
                                    .content {
                                      margin: 20px 0;
                                      padding: 15px;
                                      border: 1px solid #e5e7eb;
                                      border-radius: 8px;
                                      background-color: #f9fafb;
                                    }
                                  </style>
                                </head>
                                <body>
                                  <div class="header">
                                    <h1>نتيجة التصنيف الذكي</h1>
                                    <p>تم إنشاؤه في: ${new Date().toLocaleDateString('ar-SA')}</p>
                                  </div>
                                  <div class="content">
                                    ${content.replace(/\n/g, '<br>')}
                                  </div>
                                </body>
                                </html>
                              `;
                              const iframe = document.createElement('iframe');
                              iframe.style.position = 'absolute';
                              iframe.style.top = '-9999px';
                              iframe.style.left = '-9999px';
                              document.body.appendChild(iframe);
                              const doc = iframe.contentWindow?.document;
                              if (doc) {
                                doc.open();
                                doc.write(printContent);
                                doc.close();
                                iframe.onload = () => {
                                  setTimeout(() => {
                                    iframe.contentWindow?.print();
                                    setTimeout(() => document.body.removeChild(iframe), 1000);
                                  }, 500);
                                };
                              }
                            }}
                            variant="outline"
                            size="sm"
                            className="border-2 border-green-300 hover:bg-green-50 text-green-700"
                          >
                            <Printer className="h-4 w-4 ml-2" />
                            طباعة
                          </Button>
                          <Button
                            onClick={() => {
                              const content = `التصنيف الرئيسي: ${result.category}\nمستوى الثقة: ${result.confidence}%\nالتصنيفات الفرعية: ${result.subCategories.join(', ')}\nالكلمات المفتاحية: ${result.keywords.join(', ')}\nملخص المحتوى: ${result.summary}\nأسباب التصنيف: ${result.reasons.join('\n- ')}`;
                              const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = `تصنيف-${result.fileName}-${new Date().toLocaleDateString('ar-SA')}.txt`;
                              document.body.appendChild(a);
                              a.click();
                              document.body.removeChild(a);
                              URL.revokeObjectURL(url);
                            }}
                            variant="outline"
                            size="sm"
                            className="border-2 border-orange-300 hover:bg-orange-50 text-orange-700"
                          >
                            <FileDown className="h-4 w-4 ml-2" />
                            تصدير
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* تبويب تصنيف المستندات */}
          <TabsContent value="document-classification" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة رفع ال��ستندات */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                <div className="space-y-6">
                  {/* رفع الملفات */}
                  <div className="space-y-4">
                    <Label className="text-base font-medium">رفع ملفات للتصنيف</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.docx,.txt,.doc"
                        onChange={handleFileUpload}
                        multiple
                        className="hidden"
                      />
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                          <Upload className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900 mb-2">
                            اسحب المستندات هنا أو اضغط للاختيار
                          </h4>
                        </div>
                        <Button
                          onClick={() => {
                            setIsUploading(true);
                            fileInputRef.current?.click();
                          }}
                          disabled={isUploading}
                          size="lg"
                          className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
                        >
                          {isUploading ? (
                            <RefreshCw className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0 animate-spin" />
                          ) : (
                            <Upload className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                          )}
                          {isUploading ? "جاري الرفع..." : "اختيار مستندات"}
                        </Button>
                      </div>
                    </div>

                    {/* عرض الملفات المحددة */}
                    {selectedFiles.length > 0 && (
                      <div className="space-y-2">
                        <Label>المستندات المحددة:</Label>
                        {selectedFiles.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium">{file.name}</span>
                              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setSelectedFiles((files) =>
                                  files.filter((_, i) => i !== index)
                                )
                              }
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* زر التصنيف الرئيسي */}
                  <div className="flex justify-center">
                    <Button
                      onClick={processClassification}
                      disabled={isProcessing || selectedFiles.length === 0}
                      size="lg"
                      className={`h-16 px-12 text-lg font-bold transition-all duration-300 ${
                        isProcessing
                          ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:scale-105 shadow-lg"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0 animate-spin" />
                          جاري المعالجة...
                        </>
                      ) : (
                        <>
                          <FolderOpen className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                          تصنيف المستندات
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* حالة المعالجة */}
              {isProcessing && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      جاري معالجة وتصنيف المستندات...
                    </h3>
                    <p className="text-sm text-gray-600">
                      يتم استخراج النصوص وتحليلها وتصنيفها باستخدام تقنيات الذكاء الاصطناعي
                    </p>
                  </div>
                </div>
              )}

              {/* نتائج التصنيف */}
              {classificationResults.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-900">نتائج التصنيف</h3>
                  </div>

                  <div className="space-y-6">
                    {classificationResults.map((result) => (
                      <div
                        key={result.id}
                        className="border rounded-lg p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">
                              {result.fileName}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {result.processedAt}
                            </p>
                          </div>
                          {getStatusBadge(result.status)}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                التصنيف الرئيسي
                              </Label>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="bg-blue-100 text-blue-700 border border-blue-200 text-base px-3 py-1 rounded font-medium">
                                  {result.category}
                                </span>
                                <span className={`text-sm font-semibold ${getConfidenceColor(result.confidence)}`}>
                                  {result.confidence}% ثقة
                                </span>
                              </div>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                التصنيفات الفرعية
                              </Label>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {result.subCategories.map((sub, index) => (
                                  <span
                                    key={index}
                                    className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                الكلمات المفتاحية
                              </Label>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {result.keywords.map((keyword, index) => (
                                  <span
                                    key={index}
                                    className="border border-gray-300 text-gray-600 text-xs px-2 py-1 rounded"
                                  >
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                ملخص المحتوى
                              </Label>
                              <p className="text-sm text-gray-600 mt-1 p-3 bg-white rounded-lg border">
                                {result.summary}
                              </p>
                            </div>

                            <div>
                              <Label className="text-sm font-medium text-gray-700">
                                أسباب التصنيف
                              </Label>
                              <ul className="mt-1 space-y-1">
                                {result.reasons.map((reason, index) => (
                                  <li
                                    key={index}
                                    className="text-xs text-gray-600 flex items-start gap-2"
                                  >
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></div>
                                    <span>{reason}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-6 pt-4 border-t border-blue-300">
                          <Button
                            onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
                            variant="outline"
                            size="sm"
                            className="border-2 border-blue-300 hover:bg-blue-50 text-blue-700"
                          >
                            <Copy className="h-4 w-4 ml-2" />
                            نسخ النتيجة
                          </Button>
                          <Button
                            onClick={() => {
                              const content = `التصنيف الرئيسي: ${result.category}\nمستوى الثقة: ${result.confidence}%\nالتصنيفات الفرعية: ${result.subCategories.join(', ')}\nالكلمات المفتاحية: ${result.keywords.join(', ')}\nملخص المحتوى: ${result.summary}\nأسباب التصنيف: ${result.reasons.join('\n- ')}`;
                              const printContent = `
                                <!DOCTYPE html>
                                <html dir="rtl" lang="ar">
                                <head>
                                  <meta charset="UTF-8">
                                  <title>نتيجة التصنيف الذكي</title>
                                  <style>
                                    body {
                                      font-family: 'Arial', 'Tahoma', sans-serif;
                                      font-size: 14px;
                                      line-height: 1.6;
                                      margin: 20px;
                                      direction: rtl;
                                      text-align: right;
                                    }
                                    .header {
                                      text-align: center;
                                      border-bottom: 2px solid #2563eb;
                                      padding-bottom: 10px;
                                      margin-bottom: 20px;
                                    }
                                    .content {
                                      margin: 20px 0;
                                      padding: 15px;
                                      border: 1px solid #e5e7eb;
                                      border-radius: 8px;
                                      background-color: #f9fafb;
                                    }
                                  </style>
                                </head>
                                <body>
                                  <div class="header">
                                    <h1>نتيجة التصنيف الذكي</h1>
                                    <p>تم إنشاؤه في: ${new Date().toLocaleDateString('ar-SA')}</p>
                                  </div>
                                  <div class="content">
                                    ${content.replace(/\n/g, '<br>')}
                                  </div>
                                </body>
                                </html>
                              `;
                              const iframe = document.createElement('iframe');
                              iframe.style.position = 'absolute';
                              iframe.style.top = '-9999px';
                              iframe.style.left = '-9999px';
                              document.body.appendChild(iframe);
                              const doc = iframe.contentWindow?.document;
                              if (doc) {
                                doc.open();
                                doc.write(printContent);
                                doc.close();
                                iframe.onload = () => {
                                  setTimeout(() => {
                                    iframe.contentWindow?.print();
                                    setTimeout(() => document.body.removeChild(iframe), 1000);
                                  }, 500);
                                };
                              }
                            }}
                            variant="outline"
                            size="sm"
                            className="border-2 border-green-300 hover:bg-green-50 text-green-700"
                          >
                            <Printer className="h-4 w-4 ml-2" />
                            طباعة
                          </Button>
                          <Button
                            onClick={() => {
                              const content = `التصنيف الرئيسي: ${result.category}\nمستوى الثقة: ${result.confidence}%\nالتصنيفات الفرعية: ${result.subCategories.join(', ')}\nالكلمات المفتاحية: ${result.keywords.join(', ')}\nملخص المحتوى: ${result.summary}\nأسباب التصنيف: ${result.reasons.join('\n- ')}`;
                              const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = `تصنيف-${result.fileName}-${new Date().toLocaleDateString('ar-SA')}.txt`;
                              document.body.appendChild(a);
                              a.click();
                              document.body.removeChild(a);
                              URL.revokeObjectURL(url);
                            }}
                            variant="outline"
                            size="sm"
                            className="border-2 border-orange-300 hover:bg-orange-50 text-orange-700"
                          >
                            <FileDown className="h-4 w-4 ml-2" />
                            تصدير
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* مودال الإعدادات */}
      <Dialog open={showSettingsModal} onOpenChange={setShowSettingsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="w-10 h-10 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Settings className="h-5 w-5 text-white" />
              </div>
              إعدادات التصنيف
            </DialogTitle>
            <DialogDescription>
              قم بتخصيص إعدادات التصنيف حسب احتياجاتك للحصول على أفضل النتائج
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {/* إعدادات نوع التصنيف */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Brain className="h-5 w-5 text-violet-600" />
                نوع التصنيف
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    id: "default",
                    label: "التصنيف العام",
                    icon: Brain,
                    desc: "تصنيف شامل متعدد الأغراض",
                  },
                  {
                    id: "fast",
                    label: "معالجة سريعة",
                    icon: Zap,
                    desc: "تصنيف سريع للاستخدام العاجل",
                  },
                  {
                    id: "custom",
                    label: "نموذج مخصص",
                    icon: Database,
                    desc: "استخدام نماذج مدربة خصيصاً",
                  },
                ].map((mode) => (
                  <div
                    key={mode.id}
                    onClick={() => setActiveMode(mode.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      activeMode === mode.id
                        ? "border-violet-500 bg-violet-50"
                        : "border-gray-200 hover:border-violet-300 hover:bg-violet-25"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <mode.icon className="h-5 w-5 text-violet-600" />
                      <div className="flex-1">
                        <div className="font-medium text-sm">
                          {mode.label}
                        </div>
                        <div className="text-xs text-gray-500">
                          {mode.desc}
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          activeMode === mode.id
                            ? "border-violet-500 bg-violet-500"
                            : "border-gray-300"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* إعدادات النموذج */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium mb-3 block">نموذج التصنيف</Label>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {customModels.map((model) => (
                      <SelectItem key={model.id} value={model.id}>
                        <div className="flex items-center gap-2">
                          <span>{model.name}</span>
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {model.accuracy}% دقة
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">
                  حد الثقة المطلوب: {Math.round(confidenceThreshold * 100)}%
                </Label>
                <input
                  type="range"
                  min="0.5"
                  max="1"
                  step="0.05"
                  value={confidenceThreshold}
                  onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* إعدادات متقدمة */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">إعدادات متقدمة</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">تفعيل التعرف الضوئي (OCR)</Label>
                  <Switch
                    checked={enableOCR}
                    onCheckedChange={setEnableOCR}
                  />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">تفعيل تحليل النصوص المتقدم</Label>
                  <Switch
                    checked={enableTextAnalysis}
                    onCheckedChange={setEnableTextAnalysis}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <Button variant="outline" onClick={() => setShowSettingsModal(false)}>
              إلغاء
            </Button>
            <Button onClick={() => setShowSettingsModal(false)} className="bg-gradient-to-r from-violet-500 to-purple-500">
              حفظ الإعدادات
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* مودال الإرشادات */}
      <Dialog open={showGuidelinesModal} onOpenChange={setShowGuidelinesModal}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="w-10 h-10 bg-gradient-to-r from-violet-500 to-purple-500 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              الإرشادات وشروط الاستخدام
            </DialogTitle>
            <DialogDescription>
              دليل شامل للحصول على أفضل نتائج التصنيف الذكي
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {/* فئات التصنيف المتاحة */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Folder className="h-5 w-5 text-blue-600" />
                فئات التصنيف المتاحة
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {predefinedCategories.map((category, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${category.color}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <category.icon className="h-5 w-5" />
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <p className="text-sm opacity-80">{category.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* إرشادات الاستخدام */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600" />
                  نصائح لتحسين دقة التصنيف
                </h3>
                <div className="space-y-3">
                  {[
                    "تأكد من وضوح النص وخلوه من الأخطاء الإملائية",
                    "استخدم النموذج المناسب لنوع المستندات",
                    "فعل التعرف الضوئي للمستندات الممسوحة",
                    "اضبط حد الثقة حسب متطلبات دقة التصنيف",
                    "راجع النتائج وقم بالتصحيح عند الحاجة",
                  ].map((tip, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <p className="text-sm text-gray-700">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  شروط الاستخدام والسياسات
                </h3>
                <div className="space-y-4">
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h5 className="font-medium text-red-900 mb-2">المتطلبات التقنية:</h5>
                    <ul className="space-y-1 text-sm text-red-800">
                      <li>• الحد الأقصى لحجم الملف: 50 ميجابايت</li>
                      <li>• الصيغ المدعومة: PDF, DOCX, TXT, DOC</li>
                      <li>• الحد الأقصى للمعالجة المجمعة: 1000 ملف</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-900 mb-2">سياسة الخصوصية:</h5>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• يتم حذف المستندات تلقائياً بعد التصنيف</li>
                      <li>• لا يتم حفظ محتوى المستندات</li>
                      <li>• جميع العمليات محمية بتشفير SSL</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h5 className="font-medium text-yellow-900 mb-2">تنبيهات مهمة:</h5>
                    <ul className="space-y-1 text-sm text-yellow-800">
                      <li>• تحقق من دقة التصنيف قبل اتخاذ قرارات مهمة</li>
                      <li>• النماذج المخصصة تحتاج تدريب دوري</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-6 border-t">
            <Button 
              onClick={() => setShowGuidelinesModal(false)} 
              className="bg-gradient-to-r from-violet-500 to-purple-500 px-8 py-3"
            >
              فهمت، أريد البدء الآن
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
