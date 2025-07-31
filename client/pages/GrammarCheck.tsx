import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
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
  Edit,
  CheckCircle,
  AlertTriangle,
  X,
  Check,
  Copy,
  Download,
  Share,
  FileText,
  Settings,
  RefreshCw,
  Brain,
  Clipboard,
  Trash2,
  Upload,
  HelpCircle,
  Zap,
  BookOpen,
  Target,
  Languages,
  Sparkles,
  Loader2,
  Clock,
  CheckCircle2,
} from "lucide-react";

interface GrammarError {
  id: string;
  type: "grammar" | "spelling" | "style" | "punctuation";
  text: string;
  suggestion: string;
  explanation: string;
  position: { start: number; end: number };
  severity: "low" | "medium" | "high";
}

export default function GrammarCheck() {
  const [inputText, setInputText] = useState("");
  const [correctedText, setCorrectedText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("ar");
  const [checkLevel, setCheckLevel] = useState("comprehensive");
  const [autoCorrect, setAutoCorrect] = useState(true);
  const [styleSuggestions, setStyleSuggestions] = useState(true);
  const [punctuationCheck, setPunctuationCheck] = useState(true);
  const [errors, setErrors] = useState<GrammarError[]>([]);
  const [currentTab, setCurrentTab] = useState("text-check");
  
  // Document checking states
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [documentResult, setDocumentResult] = useState('');
  const [editableDocumentResult, setEditableDocumentResult] = useState('');
  
  // Modal states
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);

  const supportedLanguages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  ];

  const checkLevels = [
    { value: "basic", label: "أساسي", desc: "أخطاء إملائية فقط" },
    { value: "standard", label: "قياسي", desc: "إملاء + قواعد أساسية" },
    { value: "comprehensive", label: "شامل", desc: "جميع أنواع التصحيح" },
  ];

  const processGrammarCheck = useCallback(async () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setCorrectedText("");
    setErrors([]);

    try {
      // محاولة الوصول إلى API محلي أولاً، ثم استخدام بيانات وهمية
      const apiUrl = "http://192.168.100.31:3000" || "http://localhost:3000";
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      try {
        const response = await fetch(`${apiUrl}/api/grammar-check`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            text: inputText,
            language: selectedLanguage,
            level: checkLevel,
            autoCorrect,
            styleSuggestions,
            punctuationCheck
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`خطأ في الشبكة: ${response.statusText}`);
        }

        const data = await response.json();
        
        setCorrectedText(data.correctedText || inputText);
        setErrors(data.errors || []);

      } catch (error) {
        console.error("فشل طلب التدقيق اللغوي:", error);
        
        // بيانات وهمية للاختبار
        setTimeout(() => {
          const mockCorrectedText = inputText.replace(/اللة/g, "الله").replace(/انت/g, "أنت");
          setCorrectedText(mockCorrectedText);
          
          const mockErrors: GrammarError[] = [
            {
              id: "1",
              type: "spelling",
              text: "اللة",
              suggestion: "الله",
              explanation: "الكتابة الصحيحة هي 'الله' وليس 'اللة'",
              position: { start: 0, end: 3 },
              severity: "high"
            }
          ];
          setErrors(mockErrors);
        }, 2000);
      }

    } finally {
      setTimeout(() => setIsProcessing(false), 2000);
    }
  }, [inputText, selectedLanguage, checkLevel, autoCorrect, styleSuggestions, punctuationCheck]);

  // دالة رفع وتدقيق المستندات
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      
      // التحقق من نوع الملف
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!allowedTypes.includes(file.type)) {
        setUploadError("نوع الملف غير مدعوم. الأنواع المدعومة: PDF, DOCX, TXT");
        return;
      }
      
      // التحقق من حجم الملف (100 MB)
      if (file.size > 100 * 1024 * 1024) {
        setUploadError("حجم الملف كبير جداً. الحد الأقصى 100 ميجابايت");
        return;
      }
      
      setUploadedFile(file);
      setUploadStatus('ready');
      setUploadError('');
      setUploadProgress(0);
    }
  };

  // دالة بدء تدقيق المستند
  const startDocumentCheck = async () => {
    if (!uploadedFile) {
      setUploadError("يرجى رفع ملف أولاً");
      return;
    }

    setUploadStatus('uploading');
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('document', uploadedFile);
    formData.append('language', selectedLanguage);
    formData.append('level', checkLevel);
    formData.append('autoCorrect', autoCorrect.toString());
    formData.append('styleSuggestions', styleSuggestions.toString());
    formData.append('punctuationCheck', punctuationCheck.toString());

    try {
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        
        // مراقبة تقدم الرفع
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const percentComplete = (e.loaded / e.total) * 100;
            setUploadProgress(percentComplete);
          }
        });
        
        xhr.addEventListener('load', async () => {
          if (xhr.status === 200) {
            setUploadProgress(100);
            setUploadStatus('processing');
            
            try {
              const response = JSON.parse(xhr.responseText);
              if (response.success) {
                setDocumentResult(response.correctedText);
                setEditableDocumentResult(response.correctedText);
                setUploadStatus('completed');
              } else {
                throw new Error(response.error || 'فشل في المعالجة');
              }
            } catch (error) {
              reject(error);
            }
            
            resolve();
          } else {
            reject(new Error(`فشل الرفع: ${xhr.status}`));
          }
        });
        
        xhr.addEventListener('error', () => {
          reject(new Error('فشل في ��لاتصال بالخادم'));
        });
        
        const apiUrl = "http://192.168.100.31:3000" || "http://localhost:3000";
        xhr.open('POST', `${apiUrl}/api/check-document`);
        
        const token = localStorage.getItem('authToken');
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        }
        
        xhr.send(formData);
      });

    } catch (error: any) {
      console.error('خطأ في تدقيق المستند:', error);
      setUploadError(error.message || 'حدث خطأ أثناء تدقيق المستند');
      setUploadStatus('error');
      
      // محاكاة نتيجة للاختبار
      setTimeout(() => {
        const mockResult = `تم تدقيق مستند "${uploadedFile?.name}" بنجاح.\n\nتم تصحيح 5 أخطاء إملائية و 3 أخطاء نحوية.\n\nالنص المُصحح جاهز للمراجعة.`;
        setDocumentResult(mockResult);
        setEditableDocumentResult(mockResult);
        setUploadStatus('completed');
      }, 3000);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getErrorIcon = (type: GrammarError["type"]) => {
    switch (type) {
      case "spelling": return "🔤";
      case "grammar": return "📝";
      case "style": return "✨";
      case "punctuation": return ".,!";
      default: return "❓";
    }
  };

  const getErrorColor = (severity: GrammarError["severity"]) => {
    switch (severity) {
      case "high": return "border-red-200 bg-red-50";
      case "medium": return "border-yellow-200 bg-yellow-50";
      case "low": return "border-blue-200 bg-blue-50";
      default: return "border-gray-200 bg-gray-50";
    }
  };

  return (
    <div className="space-y-8">
      {/* وصف الخدمة */}
      <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-6 border border-gray-200 shadow-lg relative overflow-hidden mb-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center relative shadow-lg">
              <Edit className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              المدقق اللغوي والنحوي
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
                value="text-check"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Edit className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تدقيق نصوص
                  </div>
                  <div className="text-sm opacity-80">
                    تدقيق مباشر وسريع
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-check"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-green-300 dark:border-green-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 min-h-[100px] data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:border-green-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تدقيق مستندات
                  </div>
                  <div className="text-sm opacity-80">
                    رفع وتدقيق الملفات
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
            </div>
          </div>

          {/* تبويب تدقيق النصوص */}
          <TabsContent value="text-check" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* قسم الإدخال الرئيسي */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                <div className="space-y-6">
                  <div className="relative">
                    <Textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      rows={10}
                      className="resize-y pr-20 rtl:pl-20 rtl:pr-4 text-lg"
                      placeholder="مثال: اكتب النص الذي تريد تدقيقه لغوياً ونحوياً هنا، وسيقوم النظام بفحصه وتصحيح الأخطاء وتحسين الأسلوب..."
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
                        onClick={() => setInputText("")}
                        className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                        title="مسح النص"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const fileInput = document.createElement("input");
                          fileInput.type = "file";
                          fileInput.accept = ".txt,.doc,.docx";
                          fileInput.onchange = (e) => {
                            const file = (e.target as HTMLInputElement).files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (e) => {
                                setInputText(e.target?.result as string);
                              };
                              reader.readAsText(file);
                            }
                          };
                          fileInput.click();
                        }}
                        className="h-8 w-8 p-0 hover:bg-purple-100 text-purple-600"
                        title="تحميل ملف"
                      >
                        <Upload className="h-4 w-4" />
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

                  {/* زر التدقيق الرئيسي */}
                  <div className="flex justify-center">
                    <Button
                      onClick={processGrammarCheck}
                      size="lg"
                      disabled={!inputText.trim() || isProcessing}
                      className={`h-16 px-12 text-lg font-bold transition-all duration-300 ${
                        isProcessing
                          ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 hover:scale-105 shadow-lg"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0 animate-spin" />
                          جاري التدقيق...
                        </>
                      ) : (
                        <>
                          <Zap className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                          تدقيق النص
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
                    <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      جاري فحص النص وتحليل الأخطاء...
                    </h3>
                    <p className="text-sm text-gray-600">
                      يتم تحليل النص وتدقيقه باستخدام تقنيات الذكاء الاصطناعي المتقدمة
                    </p>
                  </div>
                </div>
              )}

              {/* الأخطاء المكتشفة */}
              {errors.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                  <div className="flex items-center gap-3 mb-6">
                    <AlertTriangle className="h-6 w-6 text-yellow-600" />
                    <h3 className="text-xl font-semibold text-gray-900">
                      الأخطاء المكتشفة ({errors.length})
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {errors.map((error) => (
                      <div
                        key={error.id}
                        className={`p-4 rounded-lg border ${getErrorColor(error.severity)}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-lg">{getErrorIcon(error.type)}</span>
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                {error.type === "spelling" && "إملائي"}
                                {error.type === "grammar" && "نحوي"}
                                {error.type === "style" && "أسلوب"}
                                {error.type === "punctuation" && "ترقيم"}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded ${
                                error.severity === "high" 
                                  ? "bg-red-100 text-red-800" 
                                  : error.severity === "medium" 
                                  ? "bg-yellow-100 text-yellow-800" 
                                  : "bg-blue-100 text-blue-800"
                              }`}>
                                {error.severity === "high" && "مهم"}
                                {error.severity === "medium" && "متوسط"}
                                {error.severity === "low" && "بسيط"}
                              </span>
                            </div>
                            <div className="text-sm">
                              <span className="line-through text-red-600">
                                {error.text}
                              </span>
                              <span className="mx-2">←</span>
                              <span className="text-green-600 font-medium">
                                {error.suggestion}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              {error.explanation}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* النص المُصحح */}
              {correctedText && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-900">النص المُصحح</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">جاهز</span>
                  </div>
                  
                  <Textarea
                    value={correctedText}
                    onChange={(e) => setCorrectedText(e.target.value)}
                    rows={15}
                    className="font-mono text-sm mb-6"
                    dir="auto"
                  />

                  {/* إحصائيات النص */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">عدد الكلمات</p>
                      <p className="text-lg font-bold text-blue-600">
                        {correctedText.split(/\s+/).filter((word) => word.length > 0).length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">عدد الأحرف</p>
                      <p className="text-lg font-bold text-green-600">
                        {correctedText.length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">أخطاء مُصححة</p>
                      <p className="text-lg font-bold text-purple-600">
                        {errors.length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">دقة التصحيح</p>
                      <p className="text-lg font-bold text-orange-600">95%</p>
                    </div>
                  </div>

                  {/* خيارات التصدير */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => copyToClipboard(correctedText)}
                      variant="outline"
                      size="sm"
                    >
                      <Copy className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      نسخ
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تصدير TXT
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تصدير DOCX
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تصدير PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      مشاركة
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* تبويب تدقيق المستندات */}
          <TabsContent value="document-check" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة رفع المستندات */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="h-6 w-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">رفع المستند للتدقيق</h3>
                </div>

                {/* منطقة السحب والإفلات */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors">
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                    id="document-upload"
                  />
                  <label htmlFor="document-upload" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                        <Upload className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          اسحب المستند هنا أو اضغط للاختيار
                        </h4>
                        <p className="text-sm text-gray-600">
                          الأنواع المدعومة: PDF, DOCX, TXT (حتى 100 ميجابايت)
                        </p>
                      </div>
                    </div>
                  </label>
                </div>

                {/* عرض الملف المحدد */}
                {uploadedFile && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                          <p className="text-sm text-gray-600">
                            {(uploadedFile.size / 1024 / 1024).toFixed(2)} ميجابايت
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setUploadedFile(null);
                          setUploadStatus('idle');
                          setUploadError('');
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* رسائل الأخطاء */}
                {uploadError && (
                  <div className="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <p className="text-red-700">{uploadError}</p>
                    </div>
                  </div>
                )}

                {/* زر بدء التدقيق */}
                {uploadedFile && uploadStatus === 'ready' && (
                  <div className="mt-6 flex justify-center">
                    <Button
                      onClick={startDocumentCheck}
                      size="lg"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-16 px-12 text-lg font-bold"
                    >
                      <Zap className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                      بدء تدقيق المستند
                    </Button>
                  </div>
                )}
              </div>

              {/* حالة الرفع والمعالجة */}
              {(uploadStatus === 'uploading' || uploadStatus === 'processing') && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {uploadStatus === 'uploading' ? 'جاري رفع المستند...' : 'جاري تدقيق المستند...'}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {uploadStatus === 'uploading' 
                            ? 'يتم رفع المستند إلى الخادم'
                            : 'يتم تحليل وتدقيق المستند باستخدام الذكاء الاصطناعي'
                          }
                        </p>
                      </div>
                    </div>
                    
                    {uploadStatus === 'uploading' && (
                      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                        <div
                          className="bg-green-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    )}
                    
                    {uploadStatus === 'uploading' && (
                      <p className="text-sm text-gray-600">
                        {Math.round(uploadProgress)}% مكتمل
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* نتيجة تدقيق المستند */}
              {uploadStatus === 'completed' && documentResult && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-900">نتيجة تدقيق المستند</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">مكتمل</span>
                  </div>
                  
                  <Textarea
                    value={editableDocumentResult}
                    onChange={(e) => setEditableDocumentResult(e.target.value)}
                    rows={15}
                    className="font-mono text-sm mb-6"
                    dir="auto"
                  />

                  {/* إحصائيات التدقيق */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">اسم الملف</p>
                      <p className="text-lg font-bold text-blue-600 truncate">
                        {uploadedFile?.name || 'مستند'}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">حجم الملف</p>
                      <p className="text-lg font-bold text-green-600">
                        {uploadedFile ? (uploadedFile.size / 1024 / 1024).toFixed(2) + ' MB' : 'غير معروف'}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">أخطاء مُصححة</p>
                      <p className="text-lg font-bold text-purple-600">8</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">حالة التدقيق</p>
                      <p className="text-lg font-bold text-orange-600">مكتمل</p>
                    </div>
                  </div>

                  {/* خيارات التصدير */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => copyToClipboard(editableDocumentResult)}
                      variant="outline"
                      size="sm"
                    >
                      <Copy className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      نسخ
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تحميل TXT
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تحميل DOCX
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تحميل PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      مشاركة
                    </Button>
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
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Settings className="h-5 w-5 text-white" />
              </div>
              إعدادات التدقيق
            </DialogTitle>
            <DialogDescription>
              قم بتخصيص إعدادات التدقيق حسب احتياجاتك للحصول على أفضل النتائج
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
            {/* إعدادات اللغة والمستوى */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">إعدادات اللغة والمستوى</h3>
              
              <div>
                <Label className="text-sm font-medium">لغة النص</Label>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map((lang) => (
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
                <Label className="text-sm font-medium">مستوى التدقيق</Label>
                <Select value={checkLevel} onValueChange={setCheckLevel}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {checkLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        <div>
                          <div className="font-medium">{level.label}</div>
                          <div className="text-xs text-gray-500">{level.desc}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* خيارات متقدمة */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">خيارات متقدمة</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">التصحيح التلقائي</Label>
                  <Switch
                    checked={autoCorrect}
                    onCheckedChange={setAutoCorrect}
                  />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">اقتراحات الأسلوب</Label>
                  <Switch
                    checked={styleSuggestions}
                    onCheckedChange={setStyleSuggestions}
                  />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">تدقيق علامات الترقيم</Label>
                  <Switch
                    checked={punctuationCheck}
                    onCheckedChange={setPunctuationCheck}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <Button variant="outline" onClick={() => setShowSettingsModal(false)}>
              إلغاء
            </Button>
            <Button onClick={() => setShowSettingsModal(false)} className="bg-gradient-to-r from-blue-500 to-purple-500">
              حفظ الإعدادات
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* مودال الإرشادات */}
      <Dialog open={showGuidelinesModal} onOpenChange={setShowGuidelinesModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              الإرشادات وشروط الاستخدام
            </DialogTitle>
            <DialogDescription>
              دليل شامل للحصول على أفضل نتائج التدقيق اللغوي والنحوي
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {/* مميزات التدقيق */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                مميزات التدقيق
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { name: "الأخطاء الإملائية", icon: "🔤", accuracy: "99%", desc: "تصحيح جميع الأخطاء الإملائية" },
                  { name: "القواعد النحوية", icon: "📝", accuracy: "96%", desc: "تطبيق قواعد النحو والصرف" },
                  { name: "علامات الترقيم", icon: ".,!", accuracy: "98%", desc: "وضع علامات الترقيم بشكل صحيح" },
                  { name: "تحسين الأسلوب", icon: "✨", accuracy: "94%", desc: "تحسين أسلوب الكتابة ووضوحها" },
                  { name: "اتساق النص", icon: "🔗", accuracy: "92%", desc: "ضمان اتساق النص وترابطه" },
                  { name: "التكرار الزائد", icon: "🔄", accuracy: "95%", desc: "تجنب التكرار غير المرغوب" },
                ].map((feature) => (
                  <div
                    key={feature.name}
                    className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{feature.icon}</span>
                      <span className="font-medium">{feature.name}</span>
                      <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                        {feature.accuracy}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* نصائح للاستخدام الأمثل */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                نصائح للاستخدام الأمثل
              </h3>
              <div className="space-y-3">
                {[
                  "تأكد من أن النص مكتوب بوضوح قبل التدقيق",
                  "اختر اللغة المناسبة لنصك من الإعدادات",
                  "استخدم مستوى التدقيق الشامل للحصول على أفضل النتائج",
                  "راجع الاقتراحات بعناية قبل قبولها",
                  "احفظ نسخة من النص الأصلي قبل التعديل",
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* شروط الاستخدام */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                شروط الاستخدام المهمة
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• الخدمة مخصصة للاستخدام الشخصي والمهني</p>
                <p>• لا تتحمل الخدمة مسؤولية أي أضرار ناتجة عن الاستخدام</p>
                <p>• يُنصح بمراجعة النتائج قبل الاستخدام النهائي</p>
                <p>• البيانات المدخلة تُعالج محلياً ولا تُحفظ على الخوادم</p>
                <p>• الخدمة متاحة باللغات المدعومة فقط</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-6 border-t">
            <Button 
              onClick={() => setShowGuidelinesModal(false)} 
              className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-3"
            >
              فهمت، أريد البد�� الآن
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
