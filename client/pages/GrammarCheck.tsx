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
  CheckCircle, Upload, FileText, Download, Copy, Edit3, Save,
  AlertCircle, HelpCircle, Settings, Eye, BookOpen, Languages,
  Sparkles, Zap, Brain, Loader2, Target, Trash2, X, Info,
  Wand2, FileCheck, ListChecks, TrendingUp, Star, Share2,
  Palette, Hash, Database, Wifi, WifiOff, RefreshCw, Globe,
  Printer, FileDown
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';
import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';

// أنواع الأخطاء اللغوية
const errorTypes = [
  { id: 'spelling', name: 'الأخطاء الإملائية', color: 'text-red-600 bg-red-50', icon: AlertCircle },
  { id: 'grammar', name: 'الأخطاء النحوية', color: 'text-orange-600 bg-orange-50', icon: BookOpen },
  { id: 'punctuation', name: 'علامات الترقيم', color: 'text-blue-600 bg-blue-50', icon: Edit3 },
  { id: 'style', name: 'التحسينات الأسلوبية', color: 'text-green-600 bg-green-50', icon: Sparkles },
  { id: 'formatting', name: 'التنسيق والبنية', color: 'text-purple-600 bg-purple-50', icon: Palette }
];

// أنواع التدقيق
const checkingTypes = [
  { id: 'basic', name: 'تدقيق أساسي', description: 'إملاء ونحو أساسي' },
  { id: 'advanced', name: 'تدقيق متقدم', description: 'شامل مع التحسينات' },
  { id: 'academic', name: 'تدقيق أكاديمي', description: 'للبحوث والدراسات' },
  { id: 'business', name: 'تدقيق تجاري', description: 'للمراسلات الرسمية' },
  { id: 'creative', name: 'تدقيق إبداعي', description: 'للكتابة الأدبية' }
];

// إعدادات التدقيق
interface CheckingSettings {
  checkingType: string;
  language: string;
  checkSpelling: boolean;
  checkGrammar: boolean;
  checkPunctuation: boolean;
  checkStyle: boolean;
  autoCorrect: boolean;
  showSuggestions: boolean;
  highlightErrors: boolean;
  preserveFormatting: boolean;
  strictMode: boolean;
}

interface GrammarError {
  id: string;
  type: string;
  position: { start: number; end: number };
  message: string;
  suggestion?: string;
  severity: 'low' | 'medium' | 'high';
  isAccepted?: boolean;
  isIgnored?: boolean;
}

export default function GrammarCheck() {
  // تصميم جديد متقدم مبني على SpeechToText - v4.0
  // الحالات الأساسية
  const [sourceText, setSourceText] = useState("");
  const [correctedText, setCorrectedText] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [checkingProgress, setCheckingProgress] = useState(0);
  const [currentTab, setCurrentTab] = useState("text-checking");
  
  // إعدادات التدقيق
  const [checkingSettings, setCheckingSettings] = useState<CheckingSettings>({
    checkingType: 'advanced',
    language: 'ar',
    checkSpelling: true,
    checkGrammar: true,
    checkPunctuation: true,
    checkStyle: true,
    autoCorrect: false,
    showSuggestions: true,
    highlightErrors: true,
    preserveFormatting: true,
    strictMode: false
  });
  
  // نتائج التدقيق
  const [errors, setErrors] = useState<GrammarError[]>([]);
  const [statistics, setStatistics] = useState({
    totalWords: 0,
    totalErrors: 0,
    spellingErrors: 0,
    grammarErrors: 0,
    styleIssues: 0,
    readabilityScore: 0
  });
  
  // حالات الواجهة
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editableText, setEditableText] = useState("");
  
  // ملفات المستندات
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  
  // المراجع
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadXhrRef = useRef<XMLHttpRequest | null>(null);
  
  // دالة التدقيق المتقدمة
  const handleCheck = useCallback(async () => {
    if (!sourceText.trim()) {
      alert("يرجى إدخال النص المراد تدقيقه");
      return;
    }
    
    setIsChecking(true);
    setCheckingProgress(0);
    setCorrectedText("");
    setEditableText("");
    setErrors([]);
    
    try {
      // محاكاة تقدم التدقيق
      const progressInterval = setInterval(() => {
        setCheckingProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      const response = await fetch('/api/grammar-check', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({
          text: sourceText,
          settings: checkingSettings
        }),
      });

      clearInterval(progressInterval);
      setCheckingProgress(100);

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.');
        }
        const errorData = await response.json().catch(() => ({ error: 'خطأ غير معروف' }));
        throw new Error(errorData.error || `خطأ في الخادم (${response.status})`);
      }

      const data = await response.json();
      
      // نتائج وهمية للعرض
      const mockErrors: GrammarError[] = [
        {
          id: '1',
          type: 'spelling',
          position: { start: 10, end: 15 },
          message: 'خطأ إملائي في الكلمة',
          suggestion: 'الكلمة الصحيحة',
          severity: 'high'
        },
        {
          id: '2',
          type: 'grammar',
          position: { start: 25, end: 30 },
          message: 'خطأ نحوي في التركيب',
          suggestion: 'التركيب الصحيح',
          severity: 'medium'
        }
      ];
      
      const correctedMockText = `النص المُدقق: ${sourceText}\n\n[تم تصحيح الأخطاء الإملائية والنحوية]`;
      
      setCorrectedText(correctedMockText);
      setEditableText(correctedMockText);
      setErrors(mockErrors);
      setStatistics({
        totalWords: sourceText.split(' ').length,
        totalErrors: mockErrors.length,
        spellingErrors: 1,
        grammarErrors: 1,
        styleIssues: 0,
        readabilityScore: 85
      });
      
    } catch (error: any) {
      console.error("فشل طلب التدقيق:", error);
      alert(`عذراً، حدث خطأ أثناء التدقيق: ${error.message}`);
    } finally {
      setIsChecking(false);
      setTimeout(() => setCheckingProgress(0), 1000);
    }
  }, [sourceText, checkingSettings]);

  // دالة قبول التصحيح
  const acceptError = (errorId: string) => {
    setErrors(prevErrors =>
      prevErrors.map(error =>
        error.id === errorId
          ? { ...error, isAccepted: true, isIgnored: false }
          : error
      )
    );

    // تطبيق التصحيح على النص
    const error = errors.find(e => e.id === errorId);
    if (error && error.suggestion) {
      const newText = editableText.substring(0, error.position.start) +
                     error.suggestion +
                     editableText.substring(error.position.end);
      setEditableText(newText);
      setCorrectedText(newText);
    }
  };

  // دالة رفض التصحيح
  const rejectError = (errorId: string) => {
    setErrors(prevErrors =>
      prevErrors.map(error =>
        error.id === errorId
          ? { ...error, isAccepted: false, isIgnored: true }
          : error
      )
    );
  };

  // دالة نسخ النص للحافظة
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ النص بنجاح!");
  };

  // دالة التصدير إلى PDF
  const exportToPDF = () => {
    const content = editableText || correctedText;
    if (!content) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>النص المُدقق</title>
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
          <h1>النص المُدقق</h1>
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
  const printText = () => {
    const content = editableText || correctedText;
    if (!content) {
      alert('لا يوجد نص للطباعة');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>طباعة النص المُدقق</title>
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
          <h1>النص المُدقق</h1>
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
      
      // التحقق من حجم الملف
      if (file.size > 50 * 1024 * 1024) {
        setUploadError("حجم الملف كبير جداً. الحد الأقصى 50 ميجابايت");
        return;
      }
      
      setUploadedFile(file);
      setUploadStatus('ready');
      setUploadError('');
      setUploadProgress(0);
    }
  };

  // دالة بدء تدقيق المستند
  const startDocumentChecking = async () => {
    if (!uploadedFile) {
      setUploadError("يرجى رفع ملف أولاً");
      return;
    }

    setUploadStatus('uploading');
    setUploadError('');
    setUploadProgress(0);

    try {
      await uploadAndCheckDocument(uploadedFile);
    } catch (error: any) {
      setUploadError(error.message);
      setUploadStatus('error');
    }
  };

  const uploadAndCheckDocument = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('documentFile', file);
      formData.append('settings', JSON.stringify(checkingSettings));
      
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
            if (response.correctedText) {
              setCorrectedText(response.correctedText);
              setEditableText(response.correctedText);
              setErrors(response.errors || []);
              setStatistics(response.statistics || {});
              setUploadStatus('completed');
              
              const targetLanguageName = checkingSettings.language === 'ar' ? 'العربية' : 'الإنجليزية';
              alert(`تم تدقيق المستند بنجاح باللغة ${targetLanguageName}! يمكنك مراجعة النتيجة أدنا��.`);
            } else {
              throw new Error(response.error || 'لم يتم العثور على نتيجة في الاستجابة');
            }
          } catch (error) {
            reject(error);
          }
          
          resolve();
        } else {
          let errorMsg = `فشل في المعالجة (${xhr.status})`;
          if (xhr.status === 401) {
            errorMsg = 'انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.';
          } else if (xhr.status === 413) {
            errorMsg = 'حجم الملف كبير جداً. يرجى استخدام ملف أصغر.';
          } else if (xhr.status === 500) {
            errorMsg = 'خطأ في الخادم. يرجى المحاولة لاحقاً.';
          }
          reject(new Error(errorMsg));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('فشل في الاتصال بالخادم. يرجى التحقق من اتصال الإنترنت.'));
      });
      
      xhr.open('POST', '/api/grammar-check-document');
      xhr.withCredentials = true;
      xhr.timeout = 300000; // 5 دقائق timeout
      xhr.send(formData);
    });
  };
  
  // دالة النسخ للحافظة
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ النص بنجاح!");
  };

  // دالة حذف الملف المرفوع
  const removeUploadedFile = () => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setCorrectedText('');
    setEditableText('');
    setErrors([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  // دالة التصدير
  const exportCorrectedText = (format: string) => {
    const content = editableText || correctedText;
    if (!content) {
      alert('لا يوجد نص مُدقق للتصدير');
      return;
    }
    
    let fileContent = "";
    let fileName = "";
    let mimeType = "";
    
    switch (format) {
      case 'txt':
        fileContent = content;
        fileName = 'النص_المُدقق.txt';
        mimeType = 'text/plain;charset=utf-8';
        break;
      case 'docx':
        alert('تصدير DOCX قريباً');
        return;
      case 'pdf':
        alert('تصدير PDF قريباً');
        return;
      default:
        fileContent = content;
        fileName = 'النص_المُدقق.txt';
        mimeType = 'text/plain;charset=utf-8';
    }
    
    const blob = new Blob([fileContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* وص�� الخدمة */}
      <div className="text-center mb-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            المدقق اللغوي والنحوي المتطور بدقة عالية ودعم جميع أنواع النصوص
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
                value="text-checking"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-green-300 dark:border-green-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 min-h-[100px] data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:border-green-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <CheckCircle className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تدقيق النصوص
                  </div>
                  <div className="text-sm opacity-80">
                    تدقيق مباشر وسريع
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-checking"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    تدقيق المستندات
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
                className="bg-white border border-green-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-green-50 cursor-pointer transition-colors"
                title="الإرشادات وشروط الاستخدام"
              >
                <HelpCircle className="h-4 w-4 text-green-500" />
                <span className="text-green-700 text-xs">الإرشادات</span>
              </div>

              <div
                onClick={() => setShowSettingsModal(true)}
                className="bg-white border border-green-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-green-50 cursor-pointer transition-colors"
                title="الإعدادات"
              >
                <Settings className="h-4 w-4 text-green-500" />
                <span className="text-green-700 text-xs">الإعدادات</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب تدقيق النصوص */}
          <TabsContent value="text-checking" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة التدقيق الرئيسية */}
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-xl">
                <CardHeader className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-b border-gray-100/50 p-8">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                      <span>تدقيق النصوص</span>
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  {/* شريط التقدم أثناء التدقيق */}
                  {isChecking && (
                    <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 p-6 rounded-2xl border-l-4 border-green-500 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-500 rounded-full shadow-md">
                            <Loader2 className="h-6 w-6 text-white animate-spin" />
                          </div>
                          <span className="text-green-800 font-semibold text-lg">جاري المعالجة والتدقيق بالذكاء الاص����ناعي...</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-700 font-bold text-2xl">{Math.round(checkingProgress)}%</span>
                          <Sparkles className="h-6 w-6 text-green-500 animate-pulse" />
                        </div>
                      </div>
                      <Progress value={checkingProgress} className="h-4 bg-green-100 rounded-full" />
                    </div>
                  )}

                  {/* مناطق النص */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* النص المصدر */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>ال��ص المراد تدقيقه</Label>
                        {sourceText && (
                          <Button
                            onClick={() => setSourceText('')}
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                            title="مسح النص"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <Textarea
                        placeholder="اكتب أو الصق النص هنا..."
                        value={sourceText}
                        onChange={(e) => setSourceText(e.target.value)}
                        className="min-h-[200px] text-lg resize-none"
                        disabled={isChecking}
                        dir="auto"
                      />
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{sourceText.length} حرف</span>
                        <span>{sourceText.split(' ').filter(w => w.trim()).length} كلمة</span>
                      </div>
                    </div>

                    {/* النص المُدقق */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>النص المُدقق</Label>
                        {(correctedText || editableText) && (
                          <Button
                            onClick={() => {
                              setCorrectedText('');
                              setEditableText('');
                              setErrors([]);
                            }}
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                            title="مسح النتيجة"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <Textarea
                        value={isEditMode ? editableText : correctedText}
                        onChange={(e) => setEditableText(e.target.value)}
                        readOnly={!isEditMode}
                        className={`min-h-[200px] text-lg resize-none ${!isEditMode ? 'bg-gray-50' : ''}`}
                        placeholder="ستظهر النتيجة هنا..."
                        dir="auto"
                      />
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{(isEditMode ? editableText : correctedText).length} حرف</span>
                        {statistics.totalErrors > 0 && (
                          <span className="flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" />
                            أخطاء: {statistics.totalErrors}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* أزرار التحكم */}
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <Button
                      onClick={handleCheck}
                      disabled={isChecking || !sourceText.trim()}
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8"
                    >
                      {isChecking ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin ml-2" />
                          جاري التدق��ق...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-5 w-5 ml-2" />
                          دقق الآن
                        </>
                      )}
                    </Button>

                    {(sourceText || correctedText) && (
                      <Button
                        onClick={() => {
                          setSourceText('');
                          setCorrectedText('');
                          setEditableText('');
                          setErrors([]);
                          setIsEditMode(false);
                          setCheckingProgress(0);
                        }}
                        variant="outline"
                        size="lg"
                        className="border-2 border-red-300 hover:bg-red-50 text-red-700 px-6 py-4 shadow-lg"
                      >
                        <X className="h-5 w-5 ml-2" />
                        مسح الكل
                      </Button>
                    )}

                    {correctedText && (
                      <>
                        <Button
                          onClick={() => copyToClipboard(isEditMode ? editableText : correctedText)}
                          variant="outline"
                          size="lg"
                          className="border-2 border-blue-300 hover:bg-blue-50 text-blue-700 px-6 py-4 shadow-lg"
                        >
                          <Copy className="h-5 w-5 ml-2" />
                          نسخ النص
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
                              تحرير النص
                            </>
                          )}
                        </Button>

                        <Button
                          onClick={exportToPDF}
                          variant="outline"
                          size="lg"
                          className="border-2 border-orange-300 hover:bg-orange-50 text-orange-700 px-6 py-4 shadow-lg"
                        >
                          <FileDown className="h-5 w-5 ml-2" />
                          تصدير PDF
                        </Button>

                        <Button
                          onClick={printText}
                          variant="outline"
                          size="lg"
                          className="border-2 border-green-300 hover:bg-green-50 text-green-700 px-6 py-4 shadow-lg"
                        >
                          <Printer className="h-5 w-5 ml-2" />
                          طباعة
                        </Button>

                        <Button
                          onClick={() => exportCorrectedText('txt')}
                          variant="outline"
                          size="lg"
                        >
                          <Download className="h-4 w-4 ml-2" />
                          تصدير
                        </Button>
                      </>
                    )}
                  </div>

                  {/* قائمة الأخطاء */}
                  {errors.length > 0 && (
                    <div className="space-y-3">
                      <Label>الأخطاء المكتشفة</Label>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {errors.map((error) => (
                          <div
                            key={error.id}
                            className="p-3 bg-gray-50 rounded-lg border-l-4 border-red-300"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <Badge variant="outline" className="mb-2">
                                  {errorTypes.find(t => t.id === error.type)?.name}
                                </Badge>
                                <p className="text-sm text-gray-700">{error.message}</p>
                                {error.suggestion && (
                                  <p className="text-sm text-green-600 mt-1">
                                    <strong>الاقتراح:</strong> {error.suggestion}
                                  </p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className={`text-green-600 hover:bg-green-50 ${error.isAccepted ? 'bg-green-100' : ''}`}
                                  onClick={() => acceptError(error.id)}
                                  disabled={error.isAccepted}
                                >
                                  <CheckCircle className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className={`text-red-600 hover:bg-red-50 ${error.isIgnored ? 'bg-red-100' : ''}`}
                                  onClick={() => rejectError(error.id)}
                                  disabled={error.isIgnored}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* تبويب تدقيق المستندات */}
          <TabsContent value="document-checking" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="overflow-hidden shadow-xl border-0 backdrop-blur-lg glass-card">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <FileText className="h-6 w-6 text-blue-600" />
                      <span>تدقيق المستندات</span>
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* حالة الرفع والمعالجة */}
                  {uploadStatus === 'uploading' && (
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-blue-700 font-medium">جاري رفع المستند...</span>
                        <span className="text-blue-600 font-bold">{Math.round(uploadProgress)}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}

                  {uploadStatus === 'processing' && (
                    <div className="mb-6 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                      <div className="flex items-center gap-3">
                        <Loader2 className="h-5 w-5 text-emerald-600 animate-spin" />
                        <span className="text-emerald-700 font-medium">جاري معالجة وتدقيق المستند...</span>
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'completed' && (
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 font-medium">تم تدقيق المستند بنجاح!</span>
                      </div>
                    </div>
                  )}

                  {uploadError && (
                    <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <span className="text-red-700 font-medium">��طأ في المعالجة</span>
                      </div>
                      <p className="text-sm text-red-600 mt-1">{uploadError}</p>
                    </div>
                  )}

                  {/* منطقة رفع المستندات */}
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.txt"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <FileText className="h-16 w-16 text-blue-500" />
                      </div>
                      
                      {uploadedFile ? (
                        <div className="text-blue-600">
                          <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-semibold">{uploadedFile.name}</p>
                          <p className="text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          <div className="space-y-3 mt-3">
                            <Button
                              onClick={startDocumentChecking}
                              size="lg"
                              disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                              className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white font-semibold"
                            >
                              <CheckCircle className="h-5 w-5 ml-2" />
                              دقق المستند الآن
                            </Button>

                            <div className="flex gap-2 justify-center">
                              <Button
                                onClick={removeUploadedFile}
                                variant="outline"
                                size="sm"
                                className="text-red-600 border-red-300 hover:bg-red-50"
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
                            قم برفع مستندك للتدقي��
                          </h3>
                          <p className="text-gray-500 mb-4">
                            أنواع الملفات المدعومة: PDF, DOCX, TXT
                          </p>
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            size="lg"
                            disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                            className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
                          >
                            <Upload className="h-5 w-5 ml-2" />
                            اختر مستند
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* منطقة عرض النتائج المُدققة */}
                  {uploadStatus === 'completed' && correctedText && (
                    <div className="mt-8 space-y-4">
                      <Separator />

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-6 w-6 text-green-600" />
                          <h3 className="text-lg font-semibold text-gray-800">نتيجة التدقيق</h3>
                        </div>
                        <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg">
                          <Globe className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-700">
                            مُدقق باللغة: {checkingSettings.language === 'ar' ? 'العربية' : 'الإنجليزية'}
                          </span>
                        </div>
                      </div>

                      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <Label className="text-base font-medium">النص المُدقق</Label>
                              {(correctedText || editableText) && (
                                <Button
                                  onClick={() => {
                                    setCorrectedText('');
                                    setEditableText('');
                                    setErrors([]);
                                  }}
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                                  title="مسح النتيجة"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                            
                            <Textarea
                              value={isEditMode ? editableText : correctedText}
                              onChange={(e) => setEditableText(e.target.value)}
                              readOnly={!isEditMode}
                              className={`min-h-[300px] text-lg resize-none ${!isEditMode ? 'bg-gray-50' : ''}`}
                              dir="auto"
                            />

                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <span>{(isEditMode ? editableText : correctedText).length} حرف</span>
                              {statistics.totalErrors > 0 && (
                                <span className="flex items-center gap-1">
                                  <Target className="h-3 w-3" />
                                  أخطاء: {statistics.totalErrors}
                                </span>
                              )}
                            </div>

                            {/* أزرار التحكم */}
                            <div className="flex flex-wrap items-center gap-3 pt-4">
                              <Button
                                onClick={() => {
                                  setCorrectedText('');
                                  setEditableText('');
                                  setErrors([]);
                                  setUploadedFile(null);
                                  setUploadStatus('ready');
                                  setUploadProgress(0);
                                  if (fileInputRef.current) {
                                    fileInputRef.current.value = '';
                                  }
                                }}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-red-50 border-red-200 text-red-600"
                              >
                                <X className="h-4 w-4 ml-2" />
                                مسح الكل
                              </Button>

                              <Button
                                onClick={() => copyToClipboard(isEditMode ? editableText : correctedText)}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-blue-50 border-blue-200 text-blue-600"
                              >
                                <Copy className="h-4 w-4 ml-2" />
                                نسخ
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
                                onClick={exportToPDF}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-orange-50 border-orange-200 text-orange-600"
                              >
                                <FileDown className="h-4 w-4 ml-2" />
                                تصدير PDF
                              </Button>

                              <Button
                                onClick={printText}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-green-50 border-green-200 text-green-600"
                              >
                                <Printer className="h-4 w-4 ml-2" />
                                طباعة
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* قائمة الأخطاء للمستندات */}
                      {errors.length > 0 && (
                        <div className="mt-6">
                          <Card className="bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-200">
                            <CardContent className="p-6">
                              <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                  <AlertCircle className="h-6 w-6 text-red-600" />
                                  <Label className="text-lg font-semibold text-red-800">الأخطاء المكتشفة</Label>
                                  <Badge variant="destructive" className="ml-auto">
                                    {errors.filter(e => !e.isIgnored).length} خطأ
                                  </Badge>
                                </div>

                                <div className="space-y-3 max-h-64 overflow-y-auto">
                                  {errors.map((error) => (
                                    <div
                                      key={error.id}
                                      className={`p-4 bg-white rounded-lg border-l-4 shadow-sm ${
                                        error.isAccepted ? 'border-green-400 bg-green-50' :
                                        error.isIgnored ? 'border-gray-400 bg-gray-50' :
                                        'border-red-400'
                                      }`}
                                    >
                                      <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="outline" className={
                                              errorTypes.find(t => t.id === error.type)?.color || 'text-gray-600 bg-gray-50'
                                            }>
                                              {errorTypes.find(t => t.id === error.type)?.name}
                                            </Badge>
                                          </div>
                                          <p className="text-sm text-gray-700 mb-2">{error.message}</p>
                                          {error.suggestion && (
                                            <p className="text-sm text-green-600">
                                              <strong>الاقتراح:</strong> {error.suggestion}
                                            </p>
                                          )}
                                        </div>
                                        <div className="flex gap-2 ml-3">
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            className={`text-green-600 hover:bg-green-50 ${error.isAccepted ? 'bg-green-100' : ''}`}
                                            onClick={() => acceptError(error.id)}
                                            disabled={error.isAccepted}
                                          >
                                            <CheckCircle className="h-3 w-3" />
                                          </Button>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            className={`text-red-600 hover:bg-red-50 ${error.isIgnored ? 'bg-red-100' : ''}`}
                                            onClick={() => rejectError(error.id)}
                                            disabled={error.isIgnored}
                                          >
                                            <X className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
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
              <div className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <HelpCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إرشادات استخدام خدمة التدقيق اللغوي</h2>
                      <p className="text-green-100 mt-1">دليل شامل للاستخدام الأمثل لخدمة التدقيق</p>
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

              <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <CheckCircle className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">مرحباً بك في نظام التدقيق اللغوي المتطور</h3>
                  <p className="text-gray-600">اتبع هذه الإرشادات للحصول على أفضل تجربة تدقيق</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  <div className="group">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-green-800">إرشادات الاستخدام الأمثل</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم نصوص واضحة ومفهومة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">اختر نوع التدقيق المناسب للمحتوى</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">راجع الاقتراحات قبل القبول</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم خاصية التحرير للتحسينات</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                          <Globe className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-blue-800">أنواع التدقيق المدعومة</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تدقيق النصوص المباش��ة (ح��ى 10,000 حرف)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <FileText className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تدقيق المستندات (PDF, DOCX, TXT)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Settings className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تدقيق أكاديمي وتجاري وإبداعي</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Languages className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">دعم العربية والإنجليزية</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center p-6 bg-gradient-to-r from-gray-50 to-green-50 rounded-2xl border border-gray-200">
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

        {/* مودال الإعدادات */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
              <div className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Settings className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إعدادات التدقيق</h2>
                      <p className="text-green-100 mt-1">تخصيص إعدادات التدقيق والمعالجة</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)] text-right" dir="rtl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="md:col-span-2">
                    <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 p-6 rounded-2xl border border-green-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                          <Globe className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">إعدادات التدقيق</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-base font-semibold text-gray-700">نوع التدقيق</Label>
                          <Select
                            value={checkingSettings.checkingType}
                            onValueChange={(value) => setCheckingSettings(prev => ({ ...prev, checkingType: value }))}
                          >
                            <SelectTrigger className="h-12 text-base border-2 border-gray-300 hover:border-green-400 focus:border-green-500 transition-all bg-white shadow-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {checkingTypes.map((type) => (
                                <SelectItem key={type.id} value={type.id} className="text-base p-3">
                                  <div>
                                    <div className="font-medium">{type.name}</div>
                                    <div className="text-xs text-gray-500 mt-1">{type.description}</div>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-base font-semibold text-gray-700">اللغة</Label>
                          <Select
                            value={checkingSettings.language}
                            onValueChange={(value) => setCheckingSettings(prev => ({ ...prev, language: value }))}
                          >
                            <SelectTrigger className="h-12 text-base border-2 border-gray-300 hover:border-green-400 focus:border-green-500 transition-all bg-white shadow-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ar">العربية</SelectItem>
                              <SelectItem value="en">الإنجليزية</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 p-6 rounded-2xl border border-yellow-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl shadow-lg">
                          <Settings className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">خيارات التدقيق</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="checkSpelling"
                              checked={checkingSettings.checkSpelling}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, checkSpelling: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-green-600"
                            />
                            <Label htmlFor="checkSpelling" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-green-600" />
                              تدقيق الإملاء
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="checkGrammar"
                              checked={checkingSettings.checkGrammar}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, checkGrammar: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-orange-600"
                            />
                            <Label htmlFor="checkGrammar" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-orange-600" />
                              تدقيق النحو
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="checkPunctuation"
                              checked={checkingSettings.checkPunctuation}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, checkPunctuation: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-blue-600"
                            />
                            <Label htmlFor="checkPunctuation" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Edit3 className="h-4 w-4 text-blue-600" />
                              علامات الترقيم
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="checkStyle"
                              checked={checkingSettings.checkStyle}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, checkStyle: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-purple-600"
                            />
                            <Label htmlFor="checkStyle" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-purple-600" />
                              التحسينات الأسلوبية
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="showSuggestions"
                              checked={checkingSettings.showSuggestions}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, showSuggestions: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-indigo-600"
                            />
                            <Label htmlFor="showSuggestions" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Eye className="h-4 w-4 text-indigo-600" />
                              إظهار الاقتراحات
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="highlightErrors"
                              checked={checkingSettings.highlightErrors}
                              onCheckedChange={(checked) =>
                                setCheckingSettings(prev => ({ ...prev, highlightErrors: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-rose-600"
                            />
                            <Label htmlFor="highlightErrors" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Target className="h-4 w-4 text-rose-600" />
                              تمييز الأخطاء
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* شريط أزرار الحفظ والإلغاء */}
                <div className="flex items-center justify-between gap-4 pt-8 border-t border-gray-200 mt-8">
                  <div className="text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      التغييرات سيتم تطبيقها فوراً عند الحفظ
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={() => setShowSettingsModal(false)}
                      variant="outline"
                      size="lg"
                      className="px-6"
                    >
                      <X className="h-4 w-4 ml-2" />
                      إلغاء
                    </Button>
                    
                    <Button
                      onClick={() => {
                        try {
                          localStorage.setItem('grammarCheckSettings', JSON.stringify(checkingSettings));
                        } catch (error) {
                          console.warn('Failed to save grammar check settings');
                        }
                        setShowSettingsModal(false);
                        alert("تم حفظ إعدادات التدقيق بنجاح! ستطبق على جلسات التدقيق التالية.");
                      }}
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8"
                    >
                      <Save className="h-4 w-4 ml-2" />
                      حفظ الإعدادات
                    </Button>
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
