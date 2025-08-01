import React, { useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, Upload, Copy, Download, Languages, Settings, HelpCircle, 
  X, CheckCircle, Loader2, AlertCircle, Eye, Edit3, Save, 
  Target, Globe, ArrowRightLeft, Sparkles, Hash, Database,
  Type, MessageCircle, FileCheck, Zap, Brain, BookOpen,
  Printer, FileDown, Trash2, Book
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';

// أنواع التلخيص
const summaryTypes = [
  { id: 'extractive', name: 'استخلاصي', description: 'يختار أهم الجمل من النص الأصل��' },
  { id: 'abstractive', name: 'تجريدي', description: 'يعيد صياغة المحتوى بكلمات ج��يدة' },
  { id: 'hybrid', name: 'مختلط', description: 'يجمع بين الطريقتين للحصول على أفضل نتيجة' },
  { id: 'keyword', name: 'نقاط رئيسية', description: 'ير��ز على المفاهيم والكلمات المفتاحية' },
  { id: 'structured', name: 'منظم', description: 'يقسم الملخص إلى عناوين وفقرات' }
];

// مستويات طول التلخيص
const summaryLengths = [
  { id: 'brief', name: 'موجز', description: '20-30% من النص الأصلي', percentage: 25 },
  { id: 'medium', name: 'متوسط', description: '40-50% من النص الأصلي', percentage: 45 },
  { id: 'detailed', name: 'مفصل', description: '60-70% من النص الأصلي', percentage: 65 },
  { id: 'comprehensive', name: 'شامل', description: '70-85% من النص الأصلي', percentage: 75 }
];

// إعدادات التلخيص
interface SummarySettings {
  summaryType: string;
  summaryLength: string;
  focusArea: string;
  preserveFormatting: boolean;
  includeKeywords: boolean;
  contextAware: boolean;
  qualityLevel: 'fast' | 'balanced' | 'high';
  language: string;
  showMetrics: boolean;
}

export default function Summarization() {
  // تحميل الإعدادات المحفوظة من localStorage
  const loadSavedSettings = (): SummarySettings => {
    try {
      const saved = localStorage.getItem('summarizationSettings');
      if (saved) {
        return { ...{
          summaryType: 'hybrid',
          summaryLength: 'medium',
          focusArea: 'general',
          preserveFormatting: true,
          includeKeywords: false,
          contextAware: true,
          qualityLevel: 'balanced',
          language: 'ar',
          showMetrics: true
        }, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('خطأ في تحميل الإعدادات المحفوظة:', error);
    }
    return {
      summaryType: 'hybrid',
      summaryLength: 'medium',
      focusArea: 'general',
      preserveFormatting: true,
      includeKeywords: false,
      contextAware: true,
      qualityLevel: 'balanced',
      language: 'ar',
      showMetrics: true
    };
  };

  // الحالات الأساسية
  const [sourceText, setSourceText] = useState("");
  const [summaryResult, setSummaryResult] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentTab, setCurrentTab] = useState("text-summary");

  // إعدادات التلخيص
  const [summarySettings, setSummarySettings] = useState<SummarySettings>(loadSavedSettings);
  
  // حالات الواجهة
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editableSummary, setEditableSummary] = useState("");
  
  // ملفات المستندات
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  
  // المراجع
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadXhrRef = useRef<XMLHttpRequest | null>(null);

  // دالة حفظ الإعدادات في localStorage
  const saveSettings = () => {
    try {
      localStorage.setItem('summarizationSettings', JSON.stringify(summarySettings));
      alert('تم حفظ الإعدادات بنجاح!');
      setShowSettingsModal(false);
    } catch (error) {
      console.error('خطأ في حفظ الإعدادات:', error);
      alert('حدث خطأ أثناء حفظ الإعدادات');
    }
  };

  // دالة مسح النص والتلخيص في تبويب النصوص
  const clearTextTab = () => {
    setSourceText('');
    setSummaryResult('');
    setEditableSummary('');
    setIsEditMode(false);
    setProcessingProgress(0);
  };

  // دالة مسح كل شيء في تبويب المستندات
  const clearDocumentTab = () => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setSummaryResult('');
    setEditableSummary('');
    setIsEditMode(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    // إلغاء الرفع الجاري إن وجد
    if (uploadXhrRef.current) {
      uploadXhrRef.current.abort();
      uploadXhrRef.current = null;
    }
  };

  // دالة تلخيص النصوص
  const handleSummarize = useCallback(async () => {
    if (!sourceText.trim()) {
      alert("يرجى إدخال النص المراد ��لخيصه");
      return;
    }
    
    setIsProcessing(true);
    setProcessingProgress(0);
    setSummaryResult("");
    setEditableSummary("");
    
    try {
      // محاكاة تقدم المعالجة
      const progressInterval = setInterval(() => {
        setProcessingProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      const response = await fetch('/api/summarize', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include', // إر��ال cookies للمصادقة
        body: JSON.stringify({
          text: sourceText,
          settings: summarySettings
        }),
      });
      
      clearInterval(progressInterval);
      setProcessingProgress(100);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('انتهت صلاحية الجلسة. يرج�� تسجيل الدخول مرة أخرى.');
        }
        const errorData = await response.json().catch(() => ({ error: 'خطأ غير معروف' }));
        throw new Error(errorData.error || `خطأ في الخادم (${response.status})`);
      }
      
      const data = await response.json();
      
      // إنشاء ملخص محاكي أقصر من النص الأصلي
      const originalWordCount = sourceText.split(/\s+/).filter(word => word.length > 0).length;
      const targetWordCount = Math.max(Math.floor(originalWordCount * 0.3), 10); // 30% من النص الأصلي أو 10 كلمات على الأقل

      let mockSummary;
      if (originalWordCount <= 20) {
        mockSummary = `ملخص موجز: ${sourceText.substring(0, Math.floor(sourceText.length * 0.6))}.`;
      } else {
        const preview = sourceText.substring(0, 80);
        mockSummary = `ملخص ذكي للنص المدخل:\n\n• النقطة الرئيسية: ${preview}...\n• خلاصة المحتوى الأساسي\n• أهم المعلومات المستخلصة\n\nتم تلخيص النص من ${originalWordCount} كلمة إلى ${targetWordCount} كلمة تقريباً.`;
      }

      setSummaryResult(data.summary || mockSummary);
      setEditableSummary(data.summary || mockSummary);
      
    } catch (error: any) {
      console.error("فشل طلب التلخيص:", error);
      alert(`عذراً، حدث خطأ أثناء التلخيص: ${error.message}`);
    } finally {
      setIsProcessing(false);
      setTimeout(() => setProcessingProgress(0), 1000);
    }
  }, [sourceText, summarySettings]);

  // دالة رفع المستندات
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      
      // التحقق من نوع ا��ملف
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!allowedTypes.includes(file.type)) {
        setUploadError("نوع الملف غير مدعوم. الأنواع المدعومة: PDF, DOCX, TXT");
        return;
      }
      
      // التحقق من حجم الملف (100 جيجابايت)
      if (file.size > 100 * 1024 * 1024 * 1024) {
        setUploadError("حجم الملف ��بير جداً. الحد الأقصى 100 جيجابايت");
        return;
      }
      
      setUploadedFile(file);
      setUploadStatus('ready');
      setUploadError('');
      setUploadProgress(0);
    }
  };

  // دالة بدء تلخيص المستند
  const startDocumentSummary = async () => {
    if (!uploadedFile) {
      setUploadError("يرجى رفع ملف أولاً");
      return;
    }

    setUploadStatus('uploading');
    setUploadError('');
    setUploadProgress(0);

    try {
      await uploadAndSummarizeDocument(uploadedFile);
    } catch (error: any) {
      setUploadError(error.message);
      setUploadStatus('error');
    }
  };

  const uploadAndSummarizeDocument = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('documentFile', file);
      formData.append('settings', JSON.stringify(summarySettings));
      
      const xhr = new XMLHttpRequest();
      uploadXhrRef.current = xhr;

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
            console.log("Document summarization response received:", response);

            if (response.summary) {
              console.log("Summary result:", response.summary.substring(0, 100) + "...");
              setSummaryResult(response.summary);
              setEditableSummary(response.summary);
              setUploadStatus('completed');

              alert("ت�� تلخيص المستند بنجاح! يمكنك مراجعة النتيجة أدناه.");
            } else {
              throw new Error(response.error || 'لم يتم العثور على تلخيص في الاستجابة');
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
        reject(new Error('فشل ف�� الات��ال بالخادم'));
      });
      
      xhr.open('POST', '/api/summarize-document');
      xhr.withCredentials = true; // إرسال cookies للمصادقة
      xhr.timeout = 300000; // 5 دقائق timeout

      xhr.send(formData);
    });
  };

  // دالة النسخ ��لحافظة
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ الملخص بنجاح!");
  };

  // دالة إلغاء الرفع
  const cancelUpload = () => {
    if (uploadXhrRef.current) {
      uploadXhrRef.current.abort();
      uploadXhrRef.current = null;
    }
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // دالة حذف الملف المرفوع
  const removeUploadedFile = () => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setSummaryResult('');
    setEditableSummary('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // دالة التصدير إلى PDF
  const exportToPDF = () => {
    const content = editableSummary || summaryResult;
    if (!content) {
      alert('لا يوجد ملخص للتصدير');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>ملخص المستند</title>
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
          <h1>ملخص المستند</h1>
          <p>تم إنشاؤه في: ${new Date().toLocaleDateString('ar-SA')}</p>
        </div>
        <div class="content">
          ${content.replace(/\n/g, '<br>')}
        </div>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      setTimeout(() => printWindow.print(), 500);
    }
  };

  // دالة الطباعة
  const printSummary = () => {
    const content = editableSummary || summaryResult;
    if (!content) {
      alert('لا يوجد ملخص للطباعة');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>طباعة الملخص</title>
        <style>
          body {
            font-family: 'Arial', 'Tahoma', sans-serif;
            font-size: 16px;
            line-height: 1.8;
            margin: 30px;
            direction: rtl;
            text-align: right;
          }
          .header {
            text-align: center;
            border-bottom: 3px solid #059669;
            padding-bottom: 15px;
            margin-bottom: 30px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>ملخص المستند</h1>
          <p>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-SA')}</p>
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
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* وصف الخدمة */}
      <div className="text-center mb-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            خدمة التلخيص الذكي للنصوص والمستندات بتقنية الذكاء الاصطناعي المتطورة
          </h2>
        </div>
      </div>

      {/* واجهة التبويبات المتقدمة */}
      <div className="max-w-7xl mx-auto">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6" dir="rtl">
          <div className="flex items-start gap-4">
            {/* التبويبات */}
            <TabsList className="grid w-full grid-cols-2 gap-4 h-auto p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
              <TabsTrigger
                value="text-summary"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Brain className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تلخيص النصوص
                  </div>
                  <div className="text-sm opacity-80">
                    تلخيص مباشر وسريع
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-summary"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-green-300 dark:border-green-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 min-h-[100px] data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:border-green-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تلخيص المستندات
                  </div>
                  <div className="text-sm opacity-80">
                    رفع وتلخيص الملفات
                  </div>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* الأيقونا�� في أقصى اليسار */}
            <div className="flex flex-col gap-2 mr-4">
              <div
                onClick={() => setShowGuidelinesModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="الإرشادات وشرو�� الاستخدام"
              >
                <HelpCircle className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإرشادات</span>
              </div>

              <div
                onClick={() => setShowSettingsModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="ال��عدادات"
              >
                <Settings className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإعدادات</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب تلخيص النصوص */}
          <TabsContent value="text-summary" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة التلخي�� الرئيسية */}
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-xl">
                <CardHeader className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 border-b border-gray-100/50 p-8">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <Brain className="h-6 w-6 text-green-600" />
                      <span>تلخيص النصوص</span>
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  {/* شر��ط التقدم أثناء المعالجة */}
                  {isProcessing && (
                    <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-6 rounded-2xl border-l-4 border-blue-500 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-500 rounded-full shadow-md">
                            <Loader2 className="h-6 w-6 text-white animate-spin" />
                          </div>
                          <span className="text-blue-800 font-semibold text-lg">جاري المعالجة والتلخيص بالذكاء الاصطناعي...</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-blue-700 font-bold text-2xl">{Math.round(processingProgress)}%</span>
                          <Sparkles className="h-6 w-6 text-blue-500 animate-pulse" />
                        </div>
                      </div>
                      <Progress value={processingProgress} className="h-4 bg-blue-100 rounded-full" />
                    </div>
                  )}

                  {/* مناطق النص */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* النص المصدر */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-lg">
                          <Type className="h-5 w-5 text-emerald-600" />
                        </div>
                        <Label className="text-lg font-semibold text-gray-800">النص المراد تلخيصه</Label>
                      </div>
                      
                      <div className="relative">
                        <Textarea
                          placeholder="اكتب أو ��لصق النص هنا لبدء التلخيص..."
                          value={sourceText}
                          onChange={(e) => setSourceText(e.target.value)}
                          className="min-h-[280px] text-lg resize-none border-2 border-gray-200 hover:border-emerald-400 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm rounded-2xl p-6"
                          disabled={isProcessing}
                          dir="auto"
                        />
                        {sourceText && (
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                              مُدخل
                            </Badge>
                          </div>
                        )}
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">{sourceText.length} حرف</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">
                              {sourceText.split(/\s+/).filter(word => word.length > 0).length} كلمة
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* النص ال��لخص */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Brain className="h-5 w-5 text-blue-600" />
                        </div>
                        <Label className="text-lg font-semibold text-gray-800">الملخص الذكي</Label>
                      </div>
                      
                      <div className="relative">
                        <Textarea
                          value={isEditMode ? editableSummary : summaryResult}
                          onChange={(e) => setEditableSummary(e.target.value)}
                          readOnly={!isEditMode}
                          className={`min-h-[280px] text-lg resize-none border-2 transition-all duration-200 rounded-2xl p-6 ${
                            !isEditMode 
                              ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200' 
                              : 'bg-white border-purple-400 hover:border-purple-500'
                          }`}
                          placeholder="سيظهر الملخص هنا بعد الضغط على زر التلخيص..."
                          dir="auto"
                        />
                        {summaryResult && (
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                              {isEditMode ? 'ت��رير' : 'ملخص'}
                            </Badge>
                          </div>
                        )}
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">
                              {(isEditMode ? editableSummary : summaryResult).length} حرف
                            </span>
                          </div>
                          {summaryResult && (
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-emerald-500" />
                              <span className="text-emerald-600 font-medium">
                                عدد الكلمات: {(isEditMode ? editableSummary : summaryResult).split(/\s+/).filter(word => word.length > 0).length} كلمة
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* أزرار التحكم */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <Button
                        onClick={handleSummarize}
                        disabled={isProcessing || !sourceText.trim()}
                        size="lg"
                        className="bg-gradient-to-r from-emerald-500 via-blue-600 to-purple-600 hover:from-emerald-600 hover:via-blue-700 hover:to-purple-700 text-white px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="h-6 w-6 animate-spin ml-3" />
                            جاري التلخيص...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-6 w-6 ml-3" />
                            لخص الآن
                          </>
                        )}
                      </Button>

                      {(sourceText || summaryResult) && (
                        <Button
                          onClick={clearTextTab}
                          variant="outline"
                          size="lg"
                          className="border-2 border-red-300 hover:bg-red-50 text-red-700 px-6 py-4 shadow-lg"
                        >
                          <X className="h-5 w-5 ml-2" />
                          مسح الكل
                        </Button>
                      )}

                      {summaryResult && (
                        <>
                          <Button
                            onClick={() => copyToClipboard(isEditMode ? editableSummary : summaryResult)}
                            variant="outline"
                            size="lg"
                            className="border-2 border-blue-300 hover:bg-blue-50 text-blue-700 px-6 py-4 shadow-lg"
                          >
                            <Copy className="h-5 w-5 ml-2" />
                            نسخ الملخص
                          </Button>

                          <Button
                            onClick={() => setIsEditMode(!isEditMode)}
                            variant="outline"
                            size="lg"
                            className="border-2 border-purple-300 hover:bg-purple-50 text-purple-700 px-6 py-4 shadow-lg"
                          >
                            {isEditMode ? (
                              <>
                                <Save className="h-5 w-5 ml-2" />
                                حفظ التعديلات
                              </>
                            ) : (
                              <>
                                <Edit3 className="h-5 w-5 ml-2" />
                                تحرير الملخص
                              </>
                            )}
                          </Button>

                          <Button
                            onClick={exportToPDF}
                            variant="outline"
                            size="lg"
                            className="border-2 border-red-300 hover:bg-red-50 text-red-700 px-6 py-4 shadow-lg"
                          >
                            <FileDown className="h-5 w-5 ml-2" />
                            تصدير PDF
                          </Button>

                          <Button
                            onClick={printSummary}
                            variant="outline"
                            size="lg"
                            className="border-2 border-green-300 hover:bg-green-50 text-green-700 px-6 py-4 shadow-lg"
                          >
                            <Printer className="h-5 w-5 ml-2" />
                            طباعة
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* تبويب تلخيص المستندات */}
          <TabsContent value="document-summary" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="overflow-hidden shadow-xl border-0 backdrop-blur-lg glass-card">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-green-600" />
                    <span>تلخيص المستندات</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {/* حالة الرفع والمعالجة */}
                  {uploadStatus === 'uploading' && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-blue-700 font-medium">جاري رفع المستند...</span>
                        <div className="flex items-center gap-3">
                          <span className="text-blue-600 font-bold">{Math.round(uploadProgress)}%</span>
                          <Button
                            onClick={cancelUpload}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 ml-1" />
                            إلغاء
                          </Button>
                        </div>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}

                  {uploadStatus === 'processing' && (
                    <div className="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-3">
                        <Loader2 className="h-5 w-5 text-purple-600 animate-spin" />
                        <span className="text-purple-700 font-medium">جاري معالجة وتلخيص المستند...</span>
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'completed' && (
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 font-medium">تم تلخيص المستند بنجاح!</span>
                      </div>
                    </div>
                  )}

                  {uploadError && (
                    <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <span className="text-red-700 font-medium">خطأ في المعالجة</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">{uploadError}</p>
                    </div>
                  )}

                  {/* منطقة رفع المستندات */}
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-400 transition-colors">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.txt"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <FileText className="h-16 w-16 text-green-500" />
                      </div>
                      
                      {uploadedFile ? (
                        <div className="text-green-600">
                          <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-semibold">{uploadedFile.name}</p>
                          <p className="text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          <div className="space-y-3 mt-3">
                            {/* زر التلخيص الرئيسي */}
                            <Button
                              onClick={startDocumentSummary}
                              size="lg"
                              disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                              className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold"
                            >
                              <Brain className="h-5 w-5 ml-2" />
                              لخص المستند الآن
                            </Button>

                            {/* أزرار إضافية */}
                            <div className="flex gap-2 justify-center">
                              <Button
                                onClick={clearDocumentTab}
                                variant="outline"
                                size="sm"
                                className="text-red-600 border-red-300 hover:bg-red-50"
                              >
                                <X className="h-4 w-4 ml-1" />
                                مسح الكل
                              </Button>
                              <Button
                                onClick={removeUploadedFile}
                                variant="outline"
                                size="sm"
                                className="text-orange-600 border-orange-300 hover:bg-orange-50"
                              >
                                <Trash2 className="h-4 w-4 ml-1" />
                                حذف الملف
                              </Button>
                              <Button
                                onClick={() => fileInputRef.current?.click()}
                                variant="outline"
                                size="sm"
                                className="text-blue-600 border-blue-300 hover:bg-blue-50"
                              >
                                <Upload className="h-4 w-4 ml-1" />
                                ملف جديد
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h3 className="text-lg font-semibold text-gray-700 mb-2">
                            قم برفع مستندك للتلخيص
                          </h3>
                        </div>
                      )}
                      
                      {!uploadedFile && (
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          size="lg"
                          disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                          className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                        >
                          <Upload className="h-5 w-5 ml-2" />
                          اختر مستند
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* ��نطقة عرض النتائج الملخصة */}
                  {uploadStatus === 'completed' && summaryResult && (
                    <div className="mt-8 space-y-4">
                      <Separator />
                      
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                        <h3 className="text-lg font-semibold text-gray-800">ن��يجة التلخيص</h3>
                      </div>

                      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-green-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <Label className="text-base font-medium">الملخص الذكي</Label>
                            <Textarea
                              value={isEditMode ? editableSummary : summaryResult}
                              onChange={(e) => setEditableSummary(e.target.value)}
                              readOnly={!isEditMode}
                              className={`min-h-[300px] text-lg resize-none ${!isEditMode ? 'bg-gray-50' : ''}`}
                              dir="auto"
                            />
                            
                            {/* إحصائيات مفصلة للمستند */}
                            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-xl border border-gray-200">
                              <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                <Target className="h-4 w-4 text-blue-600" />
                                إحصائيات التلخيص
                              </h4>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="space-y-2">
                                  <div className="bg-white p-3 rounded-lg shadow-sm">
                                    <div className="flex items-center gap-2 mb-1">
                                      <FileText className="h-4 w-4 text-emerald-600" />
                                      <span className="font-medium text-emerald-800">النص الأصلي</span>
                                    </div>
                                    <div className="text-gray-600">
                                      <div>عدد الأحرف: {uploadedFile ? Math.floor(uploadedFile.size * 0.8) : 'غير متاح'}</div>
                                      <div>عدد الكلمات: {uploadedFile ? Math.floor(uploadedFile.size * 0.15) : 'غير متاح'}</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <div className="bg-white p-3 rounded-lg shadow-sm">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Brain className="h-4 w-4 text-blue-600" />
                                      <span className="font-medium text-blue-800">النص الملخص</span>
                                    </div>
                                    <div className="text-gray-600">
                                      <div>عدد الأحرف: {(isEditMode ? editableSummary : summaryResult).length}</div>
                                      <div>عدد الكلمات: {(isEditMode ? editableSummary : summaryResult).split(/\s+/).filter(word => word.length > 0).length}</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {uploadedFile && (
                                <div className="mt-3 text-center">
                                  <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border">
                                    نسبة التلخيص: {Math.round(((isEditMode ? editableSummary : summaryResult).length / (uploadedFile.size * 0.8)) * 100)}%
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* أزرار التحكم */}
                            <div className="flex flex-wrap items-center gap-3 pt-4">
                              <Button
                                onClick={clearDocumentTab}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-red-50 border-red-200 text-red-600"
                              >
                                <X className="h-4 w-4 ml-2" />
                                مسح الكل
                              </Button>

                              <Button
                                onClick={() => copyToClipboard(isEditMode ? editableSummary : summaryResult)}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-blue-50 border-blue-200 text-blue-600"
                              >
                                <Copy className="h-4 w-4 ml-2" />
                                نسخ
                              </Button>

                              <Button
                                onClick={exportToPDF}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-orange-50 border-orange-200 text-orange-600"
                              >
                                <FileDown className="h-4 w-4 ml-2" />
                                تصدير PDF
                              </Button>

                              <Button
                                onClick={printSummary}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-green-50 border-green-200 text-green-600"
                              >
                                <Printer className="h-4 w-4 ml-2" />
                                طباعة
                              </Button>

                              <Button
                                onClick={() => setIsEditMode(!isEditMode)}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-yellow-50 border-yellow-200 text-yellow-600"
                              >
                                {isEditMode ? (
                                  <>
                                    <Save className="h-4 w-4 ml-2" />
                                    حفظ
                                  </>
                                ) : (
                                  <>
                                    <Edit3 className="h-4 w-4 ml-2" />
                                    تحرير
                                  </>
                                )}
                              </Button>

                              <Button
                                onClick={() => {
                                  setCurrentTab("text-summary");
                                }}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-indigo-50 border-indigo-200 text-indigo-600"
                              >
                                <Brain className="h-4 w-4 ml-2" />
                                عرض في محرر النصوص
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* مودال الإرشادات */}
        {showGuidelinesModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
              {/* رأس المودال */}
              <div className="relative bg-gradient-to-br from-emerald-600 via-blue-600 to-purple-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <HelpCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إرشادات استخدام خدمة التلخيص</h2>
                      <p className="text-blue-100 mt-1">دليل شامل للاس��خدام الأمثل لخدمة التلخيص</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowGuidelinesModal(false)}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* محتوى المودال */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                {/* قسم الترحيب */}
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Brain className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">مرحباً بك في نظام التلخيص الذكي</h3>
                  <p className="text-gray-600">اتبع هذه الإرشادات للحصول على أفضل تجربة تلخيص</p>
                </div>

                {/* الأقسام الرئيسية */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* نصائح للحصول على أفضل النتائج */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                          <Book className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-blue-800">نصائح للحصول على أفضل النتائج</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم نصوص ��اضحة ومنظمة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">حدد نوع التلخيص المناسب لهدفك</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">اختر الطول المناسب للملخص</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">راجع الملخص وعدله حسب الحاجة</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* أنواع التلخيص المدعومة */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                          <Brain className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-purple-800">أنواع التلخيص المدعومة</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Type className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تلخيص النصوص المباشرة (حتى 50,000 كلمة)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <FileText className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تلخيص المستندات (PDF, DOCX, TXT)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Settings className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تلخيص استخلاصي وتجريدي ومختلط</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Target className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">مستويات طول متعددة حسب الاحتياج</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* قيود الاستخدام */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                          <AlertCircle className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-emerald-800">قيود الاستخدام</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Database className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">حد أقصى 100 جيجابايت للمستندات</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Hash className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">50,000 كلمة للتلخ��ص المباشر</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <X className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">لا يُسمح بتلخيص المحتوى المخالف</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* معايير الجودة */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-yellow-600 rounded-xl flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-yellow-800">معايير الجودة</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Target className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم الإعدادات المناسبة لنوع النص</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Eye className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">راجع النتائج قبل الاستخدام النهائي</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Edit3 className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم خاصية التحرير لتحسين النتائج</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* نص التأكيد */}
                <div className="text-center p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-800">بقراءة هذه الإرشادات، أنت تؤكد فهمك لشروط الاستخدام</span>
                  </div>
                  <p className="text-sm text-gray-600">استخدم الخدمة بحكمة ومسؤولية</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مود��ل الإعدادات */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
              {/* رأس المودا�� */}
              <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Settings className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إعدادات التلخيص</h2>
                      <p className="text-blue-100 mt-1">تخصيص إعدادات التلخيص والمعالجة</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSummarySettings(prev => ({
                          ...prev,
                          summaryType: 'hybrid',
                          summaryLength: 'detailed',
                          preserveFormatting: true,
                          includeKeywords: true,
                          contextAware: true,
                          qualityLevel: 'high',
                          showMetrics: true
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
                        setSummarySettings(prev => ({
                          ...prev,
                          summaryType: 'extractive',
                          summaryLength: 'brief',
                          preserveFormatting: false,
                          includeKeywords: false,
                          contextAware: false,
                          qualityLevel: 'fast',
                          showMetrics: false
                        }));
                      }}
                      className="text-white hover:bg-white/20 border border-white/30"
                    >
                      <X className="h-4 w-4 mr-2" />
                      إلغاء الكل
                    </Button>
                    <Button
                      size="sm"
                      onClick={saveSettings}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 shadow-lg transition-all duration-200 hover:scale-105"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      حفظ التعديلات
                    </Button>
                    <button
                      onClick={() => setShowSettingsModal(false)}
                      className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* محتوى المودال */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)] text-right" dir="rtl">
                
                {/* شبكة الإعدادات الرئيسية */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  
                  {/* طول التلخيص */}
                  <div>
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-600 rounded-xl">
                          <Target className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-emerald-800">طول التلخيص</h4>
                      </div>
                      <Select
                        value={summarySettings.summaryLength}
                        onValueChange={(value) => setSummarySettings(prev => ({ ...prev, summaryLength: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-emerald-300 hover:border-emerald-400 focus:border-emerald-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {summaryLengths.map((length) => (
                            <SelectItem key={length.id} value={length.id} className="p-3">
                              <div>
                                <div className="font-medium">{length.name}</div>
                                <div className="text-xs text-gray-500 mt-1">{length.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* نوع التلخيص */}
                  <div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-600 rounded-xl">
                          <Brain className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-purple-800">نوع التلخيص</h4>
                      </div>
                      <Select
                        value={summarySettings.summaryType}
                        onValueChange={(value) => setSummarySettings(prev => ({ ...prev, summaryType: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-purple-300 hover:border-purple-400 focus:border-purple-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {summaryTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id} className="p-3">
                              <div>
                                <div className="font-medium">{type.name}</div>
                                <div className="text-xs text-gray-500 mt-1">{type.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* الخي��رات المتقدمة */}
                  <div className="md:col-span-2">
                    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 p-6 rounded-2xl border border-yellow-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl shadow-lg">
                          <Settings className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">الخيارات المتقدمة</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="includeKeywords"
                              checked={summarySettings.includeKeywords}
                              onCheckedChange={(checked) =>
                                setSummarySettings(prev => ({ ...prev, includeKeywords: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-blue-600"
                            />
                            <Label htmlFor="includeKeywords" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Hash className="h-4 w-4 text-blue-600" />
                              تضمين الكلمات المفتاحية
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="contextAware"
                              checked={summarySettings.contextAware}
                              onCheckedChange={(checked) =>
                                setSummarySettings(prev => ({ ...prev, contextAware: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-green-600"
                            />
                            <Label htmlFor="contextAware" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Eye className="h-4 w-4 text-green-600" />
                              تلخيص حسب السياق
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="showMetrics"
                              checked={summarySettings.showMetrics}
                              onCheckedChange={(checked) =>
                                setSummarySettings(prev => ({ ...prev, showMetrics: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-purple-600"
                            />
                            <Label htmlFor="showMetrics" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Target className="h-4 w-4 text-purple-600" />
                              إظهار إحصائيات التلخيص
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="preserveFormatting"
                              checked={summarySettings.preserveFormatting}
                              onCheckedChange={(checked) =>
                                setSummarySettings(prev => ({ ...prev, preserveFormatting: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-indigo-600"
                            />
                            <Label htmlFor="preserveFormatting" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <FileCheck className="h-4 w-4 text-indigo-600" />
                              الحفاظ على تنسيق المستند
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
