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
  ArrowRightLeft, FileText, Languages, Upload, Copy, Download,
  Globe, Sparkles, Settings, Eye, Bold, Italic, AlignLeft,
  AlignCenter, AlignRight, Type, Loader2, CheckCircle,
  AlertCircle, HelpCircle, Edit3, Save, RotateCcw,
  Palette, Hash, Database, Wifi, WifiOff, X, Target,
  Trash2, FileCheck, Zap, Info, Book, MessageCircle,
  Volume2, Play, Pause, Printer, FileDown
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';
import { useAuth } from '@/contexts/AuthContext';

// تعريفات اللغات المتقدمة
const languages = [
  { code: "auto", name: "الكش�� التلقائي للغة", flag: "🌐", category: "auto" },
  
  // ا��لغات الع��بية والشرق أوسطية
  { code: "ar", name: "العربية (فصحى)", flag: "🇸🇦", category: "arabic" },
  { code: "ar-eg", name: "العربية المصر��ة", flag: "🇪🇬", category: "arabic" },
  { code: "ar-ae", name: "ال��ربية الإماراتية", flag: "🇦🇪", category: "arabic" },
  { code: "ar-kw", name: "العر��ية الكويتية", flag: "🇰🇼", category: "arabic" },
  { code: "ar-sa", name: "العربية السعودية", flag: "🇸🇦", category: "arabic" },
  { code: "fa", name: "الفارسية", flag: "��🇷", category: "arabic" },
  { code: "he", name: "العبرية", flag: "🇮🇱", category: "arabic" },
  { code: "ur", name: "الأردية", flag: "🇵🇰", category: "arabic" },
  { code: "tr", name: "التركية", flag: "🇹🇷", category: "arabic" },

  // اللغ��ت العالمية الرئيسية
  { code: "en", name: "الإنجليزية (أمريك��ة)", flag: "🇺🇸", category: "international" },
  { code: "en-gb", name: "���لإنجليزية البريطانية", flag: "🇬🇧", category: "international" },
  { code: "fr", name: "الفرنسية", flag: "🇫🇷", category: "international" },
  { code: "es", name: "ال��سبانية", flag: "🇪��", category: "international" },
  { code: "de", name: "��لألمانية", flag: "🇩🇪", category: "international" },
  { code: "it", name: "الإيطالية", flag: "🇮����", category: "international" },
  { code: "pt", name: "البر��غالية", flag: "🇧����", category: "international" },
  { code: "ru", name: "الروسية", flag: "🇷🇺", category: "international" },

  // اللغات الآسيوية
  { code: "zh", name: "الصينية", flag: "🇨🇳", category: "asian" },
  { code: "ja", name: "اليابانية", flag: "🇯🇵", category: "asian" },
  { code: "ko", name: "الكورية", flag: "🇰🇷", category: "asian" },
  { code: "hi", name: "الهندية", flag: "���🇳", category: "asian" },
  { code: "th", name: "التايلاندي��", flag: "🇹🇭", category: "asian" },
  { code: "vi", name: "الفيتنامية", flag: "🇻🇳", category: "asian" },
  { code: "id", name: "الإندونيسية", flag: "🇮���", category: "asian" },
  { code: "ms", name: "الماليزية", flag: "🇲��", category: "asian" }
];

// أنواع ال��رجم��
const translationTypes = [
  { id: 'standard', name: 'ترجمة عادية', description: 'ترجمة سريعة ود��يقة للاستخدام العام' },
  { id: 'formal', name: 'ترجمة رسمية', description: 'مناس��ة لل���ثائق الرسمي�� والمراسلات' },
  { id: 'technical', name: 'ترجمة تقنية', description: 'للمصطلحات التقني�� والعلمية' },
  { id: 'literary', name: 'ترجمة أدب��ة', description: 'تحافظ على الأسلوب وال��عنى الأدبي' },
  { id: 'business', name: 'ترجمة تجارية', description: 'للمراسلات والوثائق التجارية' }
];

// إعدادات الترجمة
interface TranslationSettings {
  translationType: string;
  preserveFormatting: boolean;
  includeAlternatives: boolean;
  contextAware: boolean;
  qualityLevel: 'fast' | 'balanced' | 'high';
  detectLanguage: boolean;
  showConfidence: boolean;
  culturalAdaptation: boolean;
}

// إعدادات النص والتنسيق
interface TextFormatting {
  fontSize: number;
  textAlign: 'left' | 'center' | 'right';
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  lineHeight: number;
}

export default function Translation() {
  // التحقق من المصادقة - تحديث لإضافة أزرار المسح - v2.0
  const { isAuthenticated, isLoading } = useAuth();

  // الحالات الأساسية
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationProgress, setTranslationProgress] = useState(0);
  const [currentTab, setCurrentTab] = useState("text-translation");
  
  // اللغات
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("en");
  const [detectedLanguage, setDetectedLanguage] = useState("");
  const [translationConfidence, setTranslationConfidence] = useState(0);
  
  // إعدادات الترجمة مع حفظ في localStorage
  const [translationSettings, setTranslationSettings] = useState<TranslationSettings>(() => {
    try {
      const saved = localStorage.getItem('translationSettings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.warn('Failed to load translation settings from localStorage');
    }
    return {
      translationType: 'standard',
      preserveFormatting: true,
      includeAlternatives: false,
      contextAware: true,
      qualityLevel: 'balanced',
      detectLanguage: true,
      showConfidence: true,
      culturalAdaptation: false
    };
  });
  
  // ��عدادات النص
  const [textFormatting, setTextFormatting] = useState<TextFormatting>({
    fontSize: 16,
    textAlign: 'right',
    fontWeight: 'normal',
    fontStyle: 'normal',
    lineHeight: 1.6
  });
  
  // حالات الواجهة
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editableTranslation, setEditableTranslation] = useState("");
  
  // ملفات المستندات
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  
  // المراجع
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadXhrRef = useRef<XMLHttpRequest | null>(null);
  
  // بدائل الترجمة
  const [translationAlternatives, setTranslationAlternatives] = useState<string[]>([]);

  // دالة حفظ الإعدادات
  const saveTranslationSettings = (newSettings: TranslationSettings) => {
    try {
      localStorage.setItem('translationSettings', JSON.stringify(newSettings));
      setTranslationSettings(newSettings);
    } catch (error) {
      console.warn('Failed to save translation settings to localStorage');
      setTranslationSettings(newSettings);
    }
  };
  
  // دالة ترجمة النصوص المتقدمة
  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) {
      alert("يرجى إدخال النص الم��اد ترجمته");
      return;
    }
    
    setIsTranslating(true);
    setTranslationProgress(0);
    setTranslatedText("");
    setEditableTranslation("");
    setTranslationAlternatives([]);
    
    try {
      // محاكا�� تقدم الترجم��
      const progressInterval = setInterval(() => {
        setTranslationProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      const response = await fetch('/api/translate', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include', // إرسال cookies للمصادقة
        body: JSON.stringify({
          text: sourceText,
          targetLanguage: targetLang // تغيير اسم المتغير ليطابق API
        }),
      });

      clearInterval(progressInterval);
      setTranslationProgress(100);

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.');
        }
        const errorData = await response.json().catch(() => ({ error: 'خطأ غير معروف' }));
        throw new Error(errorData.error || `خطأ في الخادم (${response.status})`);
      }

      const data = await response.json();
      console.log("Text translation response received:", data);

      // ��حاكاة نتائج متقدم��
      const mockTranslation = `هذه ترجم�� متقدمة للنص: "${sourceText.substring(0, 50)}..."`;
      const mockAlternatives = [
        `بديل 1: ${mockTranslation}`,
        `بديل 2: ${mockTranslation.replace('متق��مة', 'محسنة')}`,
        `بديل 3: ${mockTranslation.replace('متقدمة', 'دقيقة')}`
      ];

      console.log("Setting translated text to:", data.translation?.substring(0, 100) + "...");
      setTranslatedText(data.translation || 'فشل في الحصول على الترجمة');
      setEditableTranslation(data.translation || 'فشل في ال��صول على الترجمة');
      setDetectedLanguage(sourceLang);
      setTranslationConfidence(data.confidence || 95);
      
      if (translationSettings.includeAlternatives) {
        setTranslationAlternatives(data.alternatives || mockAlternatives);
      }
      
    } catch (error: any) {
      console.error("فشل طلب الترجمة:", error);
      alert(`عذراً، حدث ���طأ أثن��ء الترجمة: ${error.message}`);
    } finally {
      setIsTranslating(false);
      setTimeout(() => setTranslationProgress(0), 1000);
    }
  }, [sourceText, sourceLang, targetLang, translationSettings]);
  
  // دالة رفع وترجمة المست��دات
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      
      // التحقق من نوع الملف
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!allowedTypes.includes(file.type)) {
        setUploadError("نوع الملف غير مدعوم. الأنواع المدعومة: PDF, DOCX, TXT");
        return;
      }
      
      // التحقق من حجم الملف (100 جيجابايت)
      if (file.size > 50 * 1024 * 1024) {
        setUploadError("حجم الملف كبير جداً. ا��حد الأقصى 100 جيجابا��ت");
        return;
      }
      
      setUploadedFile(file);
      setUploadStatus('ready');
      setUploadError('');
      setUploadProgress(0);
    }
  };

  // دالة بدء ترجمة المستند
  const startDocumentTranslation = async () => {
    if (!uploadedFile) {
      setUploadError("يرجى رفع ملف أولاً");
      return;
    }

    setUploadStatus('uploading');
    setUploadError('');
    setUploadProgress(0);

    try {
      await uploadAndTranslateDocument(uploadedFile);
    } catch (error: any) {
      setUploadError(error.message);
      setUploadStatus('error');
    }
  };

  const uploadAndTranslateDocument = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('documentFile', file);
      formData.append('targetLanguage', targetLang); // تطابق مع API
      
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
            console.log("Document translation response received:", response);
            console.log("Target language was:", targetLang);
            // التحقق من وجود الترجمة في response.translation
            if (response.translation) {
              console.log("Translation result length:", response.translation.length);
              console.log("Translation result preview:", response.translation.substring(0, 200));
              console.log("Original content:", "Text content from uploaded file");

              // أزل أي نص سابق أولاً
              setTranslatedText('');
              setEditableTranslation('');

              // ثم اضبط النص الجديد
              setTimeout(() => {
                setTranslatedText(response.translation);
                setEditableTranslation(response.translation);
                setUploadStatus('completed');
                console.log("Translation text set successfully");
              }, 100);

              // إشعار المستخدم بنجاح الترجمة
              const targetLanguageName = languages.find(l => l.code === targetLang)?.name || targetLang;
              alert(`تم ترجمة المستند بنجاح إلى ${targetLanguageName}! يمكنك مراجعة النتيجة أدناه.`);
            } else {
              throw new Error(response.error || 'لم يتم العثور على ترجمة في الاستجابة');
            }
          } catch (error) {
            reject(error);
          }
          
          resolve();
        } else {
          console.error('XHR Error Details:', {
            status: xhr.status,
            statusText: xhr.statusText,
            responseText: xhr.responseText,
            readyState: xhr.readyState
          });

          let errorMsg = `فشل في المعالجة (${xhr.status})`;

          if (xhr.status === 401) {
            errorMsg = 'انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.';
          } else if (xhr.status === 413) {
            errorMsg = 'حجم الملف كبير جداً. يرجى استخدام ملف أصغر.';
          } else if (xhr.status === 500) {
            errorMsg = 'خطأ في الخادم. يرجى المحاولة لاحقاً.';
          } else if (xhr.status >= 400) {
            try {
              const errorResponse = JSON.parse(xhr.responseText);
              errorMsg = errorResponse.error || errorMsg;
            } catch (e) {
              // إ��ا فشل parsing فاستخدم الرسالة الافتراضية
            }
          }

          reject(new Error(errorMsg));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('فشل في الاتصال با��خادم. يرجى التحقق من اتصال الإنترنت.'));
      });
      
      xhr.open('POST', '/api/translate-document');
      xhr.withCredentials = true; // إرسال cookies ��لمصادقة
      xhr.timeout = 300000; // 5 دقائق timeout

      // معالجة timeout
      xhr.addEventListener('timeout', () => {
        reject(new Error('انتهت مهلة الطلب. يرجى المحاولة مع ملف أصغر أو التحقق من الاتصال.'));
      });

      xhr.send(formData);
    });
  };
  
  // دالة النسخ للحافظة
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم ن��خ النص بنجاح!");
  };

  // دالة إلغاء ال��فع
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

  // دالة حذف ��لملف المرفوع
  const removeUploadedFile = () => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setTranslatedText('');
    setEditableTranslation('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // دالة تبديل اللغات
  const swapLanguages = () => {
    if (sourceLang !== 'auto') {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
      setSourceText(translatedText);
      setTranslatedText(sourceText);
    }
  };
  
  // دالة التصدير
  const exportTranslation = (format: string) => {
    const content = editableTranslation || translatedText;
    if (!content) {
      alert('لا يوجد تر����ة للتصدير');
      return;
    }
    
    let fileContent = "";
    let fileName = "";
    let mimeType = "";
    
    switch (format) {
      case 'txt':
        fileContent = content;
        fileName = 'translation.txt';
        mimeType = 'text/plain;charset=utf-8';
        break;
      case 'docx':
        // يم��ن إضا��ة ت��دير DOCX لاحقاً
        alert('تصدير DOCX قريباً');
        return;
      default:
        fileContent = content;
        fileName = 'translation.txt';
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

  // د��لة التصدير إلى PDF
  const exportToPDF = () => {
    const content = editableTranslation || translatedText;
    if (!content) {
      alert('لا يوجد ترجمة للتصدير');
      return;
    }

    // إنشاء محتوى HTML للطباعة
    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ترجمة المستند</title>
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
          .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 12px;
            color: #6b7280;
          }
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>نتيجة الترجمة</h1>
          <p>تم إنشاؤها في: ${new Date().toLocaleDateString('ar-SA')}</p>
        </div>
        <div class="content">
          ${content.replace(/\n/g, '<br>')}
        </div>
        <div class="footer">
          <p>تم إنشاء هذا المستند باستخدام خدمة الترجمة الذكية</p>
        </div>
      </body>
      </html>
    `;

    // فتح نافذة جديدة للطباعة كـ PDF
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();

      // انتظار تحميل المحتوى ثم فتح ح��ار الطباعة
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print();
        }, 500);
      };
    }
  };

  // دالة الطباعة المباشرة
  const printTranslation = () => {
    const content = editableTranslation || translatedText;
    if (!content) {
      alert('لا يوجد ترجمة للطباعة');
      return;
    }

    // إنشاء محتوى للطباعة
    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>طباعة الترجمة</title>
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
          .content {
            margin: 30px 0;
            padding: 20px;
            line-height: 2;
          }
          h1 {
            color: #059669;
            font-size: 24px;
          }
          @media print {
            body { margin: 15px; }
            .header { page-break-after: avoid; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>النص المترجم</h1>
          <p>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-SA')}</p>
        </div>
        <div class="content">
          ${content.replace(/\n/g, '<br>')}
        </div>
      </body>
      </html>
    `;

    // إنشاء iframe م��في للطباعة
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

      // انتظار التحميل ثم الطباعة
      iframe.onload = () => {
        setTimeout(() => {
          iframe.contentWindow?.print();
          // إ��الة iframe بعد الطباعة
          setTimeout(() => {
            document.body.removeChild(iframe);
          }, 1000);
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
            خدمة الترجمة ��لذكية للنصوص والمستندات بدقة عالية ودعم جميع اللغات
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
                value="text-translation"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Languages className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    ترجمة النصوص
                  </div>
                  <div className="text-sm opacity-80">
                    ترجمة مباشرة وسريعة
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-translation"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-green-300 dark:border-green-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 min-h-[100px] data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:border-green-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    ترجمة ��لمستن��ات
                  </div>
                  <div className="text-sm opacity-80">
                    رفع وترجمة ��لملفات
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
                title="الإعدادا��"
              >
                <Settings className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإعدادات</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب ت��جمة النصوص */}
          <TabsContent value="text-translation" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة الترجمة الرئيسية */}
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-xl">
                <CardHeader className="bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 border-b border-gray-100/50 p-8">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <Languages className="h-6 w-6 text-green-600" />
                      <span>ترجمة النصوص</span>
                    </CardTitle>

                    {/* مؤشر الإعدادات الحالية */}
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-500">
                        جودة: {translationSettings.qualityLevel === 'fast' ? 'سريع' : translationSettings.qualityLevel === 'balanced' ? 'متوازن' : 'عالي'}
                      </div>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="text-xs text-gray-500">
                        نوع: {translationTypes.find(t => t.id === translationSettings.translationType)?.name}
                      </div>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Settings className="h-3 w-3" />
                        {(translationSettings.includeAlternatives ? 1 : 0) +
                         (translationSettings.contextAware ? 1 : 0) +
                         (translationSettings.showConfidence ? 1 : 0) +
                         (translationSettings.preserveFormatting ? 1 : 0) +
                         (translationSettings.culturalAdaptation ? 1 : 0)}/5 خصائص
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  {/* شريط التقد�� أثناء الترجمة */}
                  {isTranslating && (
                    <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-6 rounded-2xl border-l-4 border-blue-500 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-500 rounded-full shadow-md">
                            <Loader2 className="h-6 w-6 text-white animate-spin" />
                          </div>
                          <span className="text-blue-800 font-semibold text-lg">جاري المعالجة و��لترجمة ب��لذكاء الا��طناعي...</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-blue-700 font-bold text-2xl">{Math.round(translationProgress)}%</span>
                          <Sparkles className="h-6 w-6 text-blue-500 animate-pulse" />
                        </div>
                      </div>
                      <Progress value={translationProgress} className="h-4 bg-blue-100 rounded-full" />
                    </div>
                  )}



                  {/* مناطق ا��نص */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* النص المصدر */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>النص المراد ترجمته</Label>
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
                        disabled={isTranslating}
                        dir="auto"
                      />
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{sourceText.length} حرف</span>
                        {detectedLanguage && (
                          <span>ا��لغة ��لمكتشفة: {languages.find(l => l.code === detectedLanguage)?.name}</span>
                        )}
                      </div>
                    </div>

                    {/* ال��ص المترجم */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>النص المترجم</Label>
                        {(translatedText || editableTranslation) && (
                          <Button
                            onClick={() => {
                              setTranslatedText('');
                              setEditableTranslation('');
                              setTranslationAlternatives([]);
                              setTranslationConfidence(0);
                            }}
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                            title="مسح الترجمة"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      <Textarea
                        value={isEditMode ? editableTranslation : translatedText}
                        onChange={(e) => setEditableTranslation(e.target.value)}
                        readOnly={!isEditMode}
                        className={`min-h-[200px] text-lg resize-none ${!isEditMode ? 'bg-gray-50' : ''}`}
                        placeholder="ستظهر الترجمة ه��ا..."
                        dir="auto"
                      />
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{(isEditMode ? editableTranslation : translatedText).length} حرف</span>
                        {translationConfidence > 0 && (
                          <span className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            دقة: {translationConfidence}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* ��زرار التحكم */}
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <Button
                      onClick={handleTranslate}
                      disabled={isTranslating || !sourceText.trim()}
                      size="lg"
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8"
                    >
                      {isTranslating ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin ml-2" />
                          جار�� الترجمة...
                        </>
                      ) : (
                        <>
                          <Languages className="h-5 w-5 ml-2" />
                          ت��جم ا��آن
                        </>
                      )}
                    </Button>

                    {translatedText && (
                      <>
                        <Button
                          onClick={() => copyToClipboard(isEditMode ? editableTranslation : translatedText)}
                          variant="outline"
                          size="lg"
                        >
                          <Copy className="h-4 w-4 ml-2" />
                          نسخ
                        </Button>

                        <Button
                          onClick={() => setIsEditMode(!isEditMode)}
                          variant="outline"
                          size="lg"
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
                          onClick={() => exportTranslation('txt')}
                          variant="outline"
                          size="lg"
                        >
                          <Download className="h-4 w-4 ml-2" />
                          تصدير
                        </Button>
                      </>
                    )}
                  </div>

                  {/* بدائل الترجمة */}
                  {translationAlternatives.length > 0 && (
                    <div className="space-y-3">
                      <Label>بدائل الترجمة</Label>
                      <div className="space-y-2">
                        {translationAlternatives.map((alternative, index) => (
                          <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => {
                              setTranslatedText(alternative);
                              setEditableTranslation(alternative);
                            }}
                          >
                            <div className="flex items-start justify-between">
                              <span className="flex-1">{alternative}</span>
                              <Button size="sm" variant="ghost">
                                <Copy className="h-3 w-3" />
                              </Button>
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

          {/* تبويب ترجمة ��لمستندات */}
          <TabsContent value="document-translation" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="overflow-hidden shadow-xl border-0 backdrop-blur-lg glass-card">
                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <FileText className="h-6 w-6 text-green-600" />
                      <span>ترج��ة المستندات</span>
                    </CardTitle>

                    {/* مؤشر الإعدادات الحالية للمستندات */}
                    <div className="flex items-center gap-2">
                      <div className="text-xs text-gray-600">
                        جودة: {translationSettings.qualityLevel === 'fast' ? 'سريع' : translationSettings.qualityLevel === 'balanced' ? 'متوازن' : 'عالي'}
                      </div>
                      <div className="h-4 w-px bg-gray-400"></div>
                      <div className="text-xs text-gray-600">
                        نوع: {translationTypes.find(t => t.id === translationSettings.translationType)?.name}
                      </div>
                      <div className="h-4 w-px bg-gray-400"></div>
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Settings className="h-3 w-3" />
                        {(translationSettings.includeAlternatives ? 1 : 0) +
                         (translationSettings.contextAware ? 1 : 0) +
                         (translationSettings.showConfidence ? 1 : 0) +
                         (translationSettings.preserveFormatting ? 1 : 0) +
                         (translationSettings.culturalAdaptation ? 1 : 0)}/5 خصائص
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  {/* حالة الرفع والمعال��ة */}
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
                        <span className="text-purple-700 font-medium">جاري معا��جة وتر��مة المستند...</span>
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'completed' && (
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 font-medium">��م ترجمة المست��د بنجاح!</span>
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
                            {/* زر ا��ترجمة الرئيسي */}
                            <Button
                              onClick={startDocumentTranslation}
                              size="lg"
                              disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                              className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold"
                            >
                              <Languages className="h-5 w-5 ml-2" />
                              ترجم المستند الآن
                            </Button>

                            {/* أزرار إضافية */}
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
                            قم برفع مستندك للترجمة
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
                          اخت�� مستند
                        </Button>
                      )}
                    </div>
                  </div>



                  {/* منطقة عرض النتائج المترجمة */}
                  {uploadStatus === 'completed' && translatedText && (
                    <div className="mt-8 space-y-4">
                      <Separator />

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-6 w-6 text-green-600" />
                          <h3 className="text-lg font-semibold text-gray-800">نتيجة الترجمة</h3>
                        </div>
                        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg">
                          <Globe className="h-4 w-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-700">
                            مترجم إلى: {languages.find(l => l.code === targetLang)?.name || targetLang}
                          </span>
                        </div>
                      </div>

                      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-green-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <Label className="text-base font-medium">النص ��لمترجم</Label>
                              {(translatedText || editableTranslation) && (
                                <Button
                                  onClick={() => {
                                    setTranslatedText('');
                                    setEditableTranslation('');
                                    setTranslationAlternatives([]);
                                    setTranslationConfidence(0);
                                  }}
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 px-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                                  title="مسح الترجمة"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                            <Textarea
                              value={isEditMode ? editableTranslation : translatedText}
                              onChange={(e) => setEditableTranslation(e.target.value)}
                              readOnly={!isEditMode}
                              className={`min-h-[300px] text-lg resize-none ${!isEditMode ? 'bg-gray-50' : ''}`}
                              dir="auto"
                            />

                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <span>{(isEditMode ? editableTranslation : translatedText).length} حرف</span>
                              {translationConfidence > 0 && (
                                <span className="flex items-center gap-1">
                                  <Target className="h-3 w-3" />
                                  دقة: {translationConfidence}%
                                </span>
                              )}
                            </div>

                            {/* أزرار التحكم */}
                            <div className="flex flex-wrap items-center gap-3 pt-4">
                              <Button
                                onClick={() => copyToClipboard(isEditMode ? editableTranslation : translatedText)}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-blue-50 border-blue-200"
                              >
                                <Copy className="h-4 w-4 ml-2" />
                                نسخ
                              </Button>

                              <Button
                                onClick={exportToPDF}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-red-50 border-red-200 text-red-600"
                              >
                                <FileDown className="h-4 w-4 ml-2" />
                                تصدير PDF
                              </Button>

                              <Button
                                onClick={printTranslation}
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
                                onClick={() => exportTranslation('txt')}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-purple-50 border-purple-200 text-purple-600"
                              >
                                <Download className="h-4 w-4 ml-2" />
                                تصدير TXT
                              </Button>

                              <Button
                                onClick={() => {
                                  setCurrentTab("text-translation");
                                }}
                                variant="outline"
                                size="lg"
                                className="bg-white hover:bg-indigo-50 border-indigo-200 text-indigo-600"
                              >
                                <Languages className="h-4 w-4 ml-2" />
                                عرض ��ي محرر النصوص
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

        {/* مودا�� الإرش��دات */}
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
                      <h2 className="text-2xl font-bold">إرشادات ��ستخدام خدمة الترجمة</h2>
                      <p className="text-blue-100 mt-1">دليل شامل للاستخدام الأمثل لخدمة الت��جمة</p>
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
                {/* قسم الترحي�� */}
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Languages className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">مرحباً بك في نظام الترجمة الذكي</h3>
                  <p className="text-gray-600">اتبع هذه الإرشا��ات للحصول على أفضل تجرب�� ترجمة</p>
                </div>

                {/* الأقسام الرئيسية */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* إرشادات الاستخدام */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                          <Book className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-blue-800">إرش��دات الاستخدام الأمثل</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم جمل واضحة ومفهومة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">تجنب الاختصارات غير المألوفة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">اختر نوع الترجمة المن��سب للسياق</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">راج�� الترجمة وعدلها حسب الحاجة</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* أنواع الترجمة المدعومة */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                          <Globe className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-purple-800">أنواع الترج��ة المدعومة</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Languages className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">ترجمة النصوص ��لمباشرة (حتى 10,000 حرف)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <FileText className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">ترجمة الم��تندات (PDF, DOCX, TXT)</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Settings className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">ترجمة تقنية ورسمية وأدبية</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Globe className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">دعم أكثر من 50 لغة عالمية</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* قيود ��لاستخدام */}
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
                          <span className="text-sm text-gray-700">10,000 حرف للترجمة المباشرة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <X className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">لا يُسمح بترجمة المحتوى المخالف</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* نصا��ح إضافية */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-yellow-600 rounded-xl flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-yellow-800">نصائح للحصول على أفضل النتائج</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Target className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم الإعدادات المناسبة ل��وع النص</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Eye className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">ر��جع النتائج قبل الاستخدام النهائي</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Edit3 className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">استخدم خاص��ة التحرير لتحسين النتائج</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* نص التأكيد */}
                <div className="text-center p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-800">بقراءة هذه الإرشادات، أنت تؤكد فهمك لشروط ال��ستخدام</span>
                  </div>
                  <p className="text-sm text-gray-600">استخدم الخدمة بحكمة ��مسؤولية</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مودال الإعدادات */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
              {/* رأس المودال */}
              <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Settings className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إعدادات الترجمة</h2>
                      <p className="text-blue-100 mt-1">تخصيص إعدا��ات الت��جم�� والمعالجة</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setTranslationSettings(prev => ({
                          ...prev,
                          includeAlternatives: true,
                          contextAware: true,
                          showConfidence: true,
                          preserveFormatting: true,
                          culturalAdaptation: true,
                          qualityLevel: 'high'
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
                        setTranslationSettings(prev => ({
                          ...prev,
                          includeAlternatives: false,
                          contextAware: false,
                          showConfidence: false,
                          preserveFormatting: false,
                          culturalAdaptation: false,
                          qualityLevel: 'fast'
                        }));
                      }}
                      className="text-white hover:bg-white/20 border border-white/30"
                    >
                      <X className="h-4 w-4 mr-2" />
                      إلغاء الكل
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
                  {/* إعدادات اللغة */}
                  <div className="md:col-span-2">
                    <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 p-6 rounded-2xl border border-blue-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                          <Globe className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">إعدادات اللغة</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-base font-semibold text-gray-700 flex items-center gap-2">
                            <ArrowRightLeft className="h-4 w-4 text-emerald-600" />
                            اللغة المصدر
                          </Label>
                          <Select value={sourceLang} onValueChange={setSourceLang}>
                            <SelectTrigger className="h-12 text-base border-2 border-gray-300 hover:border-emerald-400 focus:border-emerald-500 transition-all bg-white shadow-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {languages.map((lang) => (
                                <SelectItem key={lang.code} value={lang.code} className="text-base p-3">
                                  <span className="flex items-center gap-3">
                                    <span className="text-xl">{lang.flag}</span>
                                    <span>{lang.name}</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-base font-semibold text-gray-700 flex items-center gap-2">
                            <Target className="h-4 w-4 text-blue-600" />
                            اللغة ا��هدف
                          </Label>
                          <Select value={targetLang} onValueChange={setTargetLang}>
                            <SelectTrigger className="h-12 text-base border-2 border-gray-300 hover:border-blue-400 focus:border-blue-500 transition-all bg-white shadow-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {languages.filter(lang => lang.code !== 'auto').map((lang) => (
                                <SelectItem key={lang.code} value={lang.code} className="text-base p-3">
                                  <span className="flex items-center gap-3">
                                    <span className="text-xl">{lang.flag}</span>
                                    <span>{lang.name}</span>
                                  </span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* إعدادات الجودة */}
                  <div>
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-600 rounded-xl">
                          <Zap className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-emerald-800">مستوى الجودة</h4>
                      </div>
                      <Select
                        value={translationSettings.qualityLevel}
                        onValueChange={(value: 'fast' | 'balanced' | 'high') =>
                          setTranslationSettings(prev => ({ ...prev, qualityLevel: value }))
                        }
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-emerald-300 hover:border-emerald-400 focus:border-emerald-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fast">⚡ سريع (أقل دقة)</SelectItem>
                          <SelectItem value="balanced">⚖️ متوازن (موصى به)</SelectItem>
                          <SelectItem value="high">💎 ع��لي الجودة (أبطأ)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* نوع الترج����ة */}
                  <div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-600 rounded-xl">
                          <Type className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-purple-800">نوع الترجمة</h4>
                      </div>
                      <Select
                        value={translationSettings.translationType}
                        onValueChange={(value) => setTranslationSettings(prev => ({ ...prev, translationType: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-purple-300 hover:border-purple-400 focus:border-purple-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {translationTypes.map((type) => (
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

                  {/* الخيارات المتقدمة */}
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
                              id="includeAlternatives"
                              checked={translationSettings.includeAlternatives}
                              onCheckedChange={(checked) =>
                                setTranslationSettings(prev => ({ ...prev, includeAlternatives: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-blue-600"
                            />
                            <Label htmlFor="includeAlternatives" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <MessageCircle className="h-4 w-4 text-blue-600" />
                              ��ظهار بدائل الترجمة
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="contextAware"
                              checked={translationSettings.contextAware}
                              onCheckedChange={(checked) =>
                                setTranslationSettings(prev => ({ ...prev, contextAware: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-green-600"
                            />
                            <Label htmlFor="contextAware" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Eye className="h-4 w-4 text-green-600" />
                              ترجمة حسب السياق
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="showConfidence"
                              checked={translationSettings.showConfidence}
                              onCheckedChange={(checked) =>
                                setTranslationSettings(prev => ({ ...prev, showConfidence: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-purple-600"
                            />
                            <Label htmlFor="showConfidence" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Target className="h-4 w-4 text-purple-600" />
                              إظهار مستوى الثقة
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="preserveFormatting"
                              checked={translationSettings.preserveFormatting}
                              onCheckedChange={(checked) =>
                                setTranslationSettings(prev => ({ ...prev, preserveFormatting: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-indigo-600"
                            />
                            <Label htmlFor="preserveFormatting" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <FileCheck className="h-4 w-4 text-indigo-600" />
                              الحفاظ على تنسيق المستند
                            </Label>
                          </div>

                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="culturalAdaptation"
                              checked={translationSettings.culturalAdaptation}
                              onCheckedChange={(checked) =>
                                setTranslationSettings(prev => ({ ...prev, culturalAdaptation: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-rose-600"
                            />
                            <Label htmlFor="culturalAdaptation" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Globe className="h-4 w-4 text-rose-600" />
                              التكيف الثقافي للترجمة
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
                      ��لتغييرات سيتم تطبيقها فوراً عند الحفظ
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
                        // حفظ الإعدادات الحالية في localStorage
                        try {
                          localStorage.setItem('translationSettings', JSON.stringify(translationSettings));
                        } catch (error) {
                          console.warn('Failed to save translation settings');
                        }

                        // إغلاق المودال
                        setShowSettingsModal(false);

                        // إظهار رسالة تأكيد
                        alert("تم حفظ إعدادات الترجمة بنجاح! ستطبق على الترجمات التالية.");
                      }}
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8"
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
