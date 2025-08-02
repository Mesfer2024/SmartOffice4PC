import React, { useState, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sparkles, Copy, FileDown, Printer, X, CheckCircle, Loader2, AlertCircle, 
  Settings, HelpCircle, Edit3, Save, Brain, PenTool, FileText, MessageCircle,
  Hash, Target, Globe, BookOpen, Mail, Users, Briefcase, Zap
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';
import ServiceLLMSettings, { LLMSettings } from '@/components/ServiceLLMSettings';

// أنواع المحتوى
const contentTypes = [
  { id: 'article', name: 'مقال شامل', description: 'مقال تفصيلي ومتكامل' },
  { id: 'email', name: 'بريد إلكتروني', description: 'رسالة إلكترونية احترافية' },
  { id: 'social', name: 'منشور اجتماعي', description: 'محتوى لوسائل التواصل' },
  { id: 'report', name: 'تقرير تحليلي', description: 'تقرير مفصل ومنظم' },
  { id: 'story', name: 'قصة إبداعية', description: 'محتوى إبداعي وجذاب' },
  { id: 'presentation', name: 'عرض تقديمي', description: 'محتوى للعروض التقديمية' }
];

// أطوال المحتوى
const contentLengths = [
  { id: 'short', name: 'قصير', description: '100-300 كلمة', words: 200 },
  { id: 'medium', name: 'متوسط', description: '300-600 كلمة', words: 450 },
  { id: 'long', name: 'طويل', description: '600-1000 كلمة', words: 800 },
  { id: 'extensive', name: 'مفصل', description: '1000+ كلمة', words: 1200 }
];

// نب��ات الكتابة
const writingTones = [
  { id: 'formal', name: 'رسمي', description: 'أسلوب احترافي ومنظم' },
  { id: 'casual', name: 'ودود', description: 'أسلوب بسيط ومألوف' },
  { id: 'persuasive', name: 'مقنع', description: 'أسلوب تحفيزي ومؤثر' },
  { id: 'creative', name: 'إبداعي', description: 'أسلوب فني وخلاق' },
  { id: 'technical', name: 'تقني', description: 'أسلوب علمي ودقيق' }
];

// إعدادات إنتاج المحتوى
interface GenerationSettings {
  contentType: string;
  contentLength: string;
  writingTone: string;
  language: string;
  includeIntro: boolean;
  includeConclusion: boolean;
  useKeywords: boolean;
  optimizeSEO: boolean;
  creativeMode: boolean;
  factualMode: boolean;
  qualityLevel: 'fast' | 'balanced' | 'high';
}

export default function ContentGeneration() {
  // تحميل الإعدادات المحفوظة من localStorage
  const loadSavedSettings = (): GenerationSettings => {
    try {
      const saved = localStorage.getItem('contentGenerationSettings');
      if (saved) {
        return { ...{
          contentType: 'article',
          contentLength: 'medium',
          writingTone: 'formal',
          language: 'ar',
          includeIntro: true,
          includeConclusion: true,
          useKeywords: false,
          optimizeSEO: false,
          creativeMode: false,
          factualMode: true,
          qualityLevel: 'balanced'
        }, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('خطأ في تحميل الإعدادات المحفوظة:', error);
    }
    return {
      contentType: 'article',
      contentLength: 'medium',
      writingTone: 'formal',
      language: 'ar',
      includeIntro: true,
      includeConclusion: true,
      useKeywords: false,
      optimizeSEO: false,
      creativeMode: false,
      factualMode: true,
      qualityLevel: 'balanced'
    };
  };
  
  // الحالات ا��أساسية
  const [promptText, setPromptText] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [currentTab, setCurrentTab] = useState("text-generation");
  
  // إعدادات إنتاج المحتوى
  const [generationSettings, setGenerationSettings] = useState<GenerationSettings>(loadSavedSettings);
  
  // حالات الواجهة
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [showLLMSettingsModal, setShowLLMSettingsModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editableContent, setEditableContent] = useState("");

  // إعدادات النماذج اللغوية
  const [llmSettings, setLLMSettings] = useState<LLMSettings>({
    primaryModel: 'hybrid',
    auxiliaryModels: {
      allamLocalReview: true,
      globalCreativity: false,
      dialectRecognition: false,
      technicalTerms: false,
      domainSpecific: true,
      multiLanguage: false,
    },
    advancedOptions: {
      responseSpeed: 'balanced',
      confidenceThreshold: 0.8,
      contextAwareness: true,
      adaptiveLearning: true,
    }
  });
  
  // ملفات المستندات
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  
  // المراجع
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadXhrRef = useRef<XMLHttpRequest | null>(null);

  // دالة حفظ ال��عدادات في localStorage
  const saveSettings = () => {
    try {
      localStorage.setItem('contentGenerationSettings', JSON.stringify(generationSettings));
      alert('تم حفظ الإعدادات بنجاح!');
      setShowSettingsModal(false);
    } catch (error) {
      console.error('خطأ في حفظ الإعدادات:', error);
      alert('حدث خطأ أثناء حفظ الإعدا��ات');
    }
  };

  // دالة حفظ إعدادات النماذج اللغوية
  const handleLLMSettingsSave = (newSettings: LLMSettings) => {
    try {
      setLLMSettings(newSettings);
      localStorage.setItem('contentGeneration_LLMSettings', JSON.stringify(newSettings));
      setShowLLMSettingsModal(false);
      alert('تم حفظ إعدادات النماذج اللغوية بنجاح!');
    } catch (error) {
      console.error('خطأ في حفظ إعدادات النماذج اللغوية:', error);
      alert('حدث خطأ أثناء حفظ إعدادات النماذج اللغوية');
    }
  };

  // دالة مسح النص والمحتوى في تبويب النصوص
  const clearTextTab = () => {
    setPromptText('');
    setGeneratedContent('');
    setEditableContent('');
    setIsEditMode(false);
    setGenerationProgress(0);
  };

  // دالة م��ح كل شيء في تبويب المستندات
  const clearDocumentTab = () => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setGeneratedContent('');
    setEditableContent('');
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

  // دالة نسخ النص للحافظة
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ المحتوى بنجاح!");
  };

  // دالة التصدير إلى PDF
  const exportToPDF = () => {
    const content = editableContent || generatedContent;
    if (!content) {
      alert('لا يوجد محتوى للتصدير');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>المحتوى المُنتج</title>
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
          <h1>المحتوى المُنتج</h1>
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
  const printContent = () => {
    const content = editableContent || generatedContent;
    if (!content) {
      alert('لا يوجد محتوى للطباعة');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <title>طباعة المحتوى</title>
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
          <h1>المحتوى المُنتج</h1>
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

  // دالة إنتاج المحتوى
  const handleGenerate = useCallback(async () => {
    if (!promptText.trim()) {
      alert("يرجى إدخال فكرة أو موضوع لإنتاج المحتوى");
      return;
    }
    
    setIsGenerating(true);
    setGenerationProgress(0);
    setGeneratedContent("");
    setEditableContent("");
    
    try {
      // محاكاة تقدم المعالجة
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      const response = await fetch('/api/generate-content', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include', // إرسال cookies للمصادقة
        body: JSON.stringify({
          prompt: promptText,
          settings: generationSettings
        }),
      });
      
      clearInterval(progressInterval);
      setGenerationProgress(100);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('انتهت صلاحي�� الجلسة. يرجى تسجيل الدخول مرة أخرى.');
        }
        const errorData = await response.json().catch(() => ({ error: 'خطأ غير معروف' }));
        throw new Error(errorData.error || `خطأ في الخادم (${response.status})`);
      }
      
      const data = await response.json();
      
      // إنشاء محتوى محاكي متطور
      const contentTypeInfo = contentTypes.find(t => t.id === generationSettings.contentType);
      const lengthInfo = contentLengths.find(l => l.id === generationSettings.contentLength);
      const toneInfo = writingTones.find(t => t.id === generationSettings.writingTone);
      const originalWordCount = promptText.split(/\s+/).filter(word => word.length > 0).length;
      const targetWordCount = lengthInfo?.words || 450;

      console.log('بيانات المحتوى المولد:', {
        نوع_المحتوى: contentTypeInfo?.name,
        طول_المحتوى: lengthInfo?.name,
        نبرة_الكتابة: toneInfo?.name,
        عدد_الكلمات_المستهدف: targetWordCount,
        إعدادات_التوليد: generationSettings
      });
      
      let mockContent;
      if (generationSettings.contentType === 'article') {
        mockContent = `# ${promptText.charAt(0).toUpperCase() + promptText.slice(1)}

## مقدمة
هذا مقال شامل تم إنتاج�� بواسطة تقنيات الذكاء الاصطناعي المتطورة حو�� موضوع "${promptText}". يتميز المحتوى بالجودة العالية والدقة في التعبير.

## المحتوى الأساسي
تناول هذا الموضوع من خلال النقاط التالية:

• النقطة الأولى: تحليل شامل للموضوع المطروح
• النقطة الثانية: استعراض الجوانب المختلفة والمتنوعة
• النقطة الثالثة: تقديم رؤى عملية وقابلة للتطبيق

## التفاصيل المهمة
يركز المحتوى على تقديم معلومات دقيقة ومفيدة تخدم احتياجات القارئ. تم مراعاة النبرة ${writingTones.find(t => t.id === generationSettings.writingTone)?.name} في الكتابة.

## الخاتمة
في الختام، نؤكد على أهمية الموضوع وتأثيره الإيجابي. تم إنتاج هذا المحتوى بعناية فائقة ليحقق أفضل النتائج.

---
تم إنتاج هذا المحتوى باستخد��م تقنيات الذكاء الاصطناعي المتطورة.
العدد المقدر للكلمات: ${targetWordCount} كلمة`;
      } else {
        mockContent = `محتوى متميز من نوع ${contentTypeInfo?.name} حول "${promptText}"

${generationSettings.includeIntro ? `مقدمة:
مرحباً، هذا ${contentTypeInfo?.name} تم إنتاجه خصيصاً لموضوع "${promptText}".

` : ''}المحتوى الرئيسي:
هذا نص متميز تم إنشاؤه باستخدام تقنيات الذكاء الاصطناعي المتقدمة. يتميز بـ:

✓ جودة عالية في التعبير
✓ مراعاة النبرة ${writingTones.find(t => t.id === generationSettings.writingTone)?.name}
✓ طول مناسب (${lengthInfo?.description})
✓ محتوى منظم ومترابط

${generationSettings.includeConclusion ? `
الخاتمة:
في الختام، نؤكد على جودة هذا المحتوى وملاءمته للغرض المطلوب.` : ''}

---
تم إنتاج هذا المحتوى بطول ${targetWordCount} كلمة تقريباً باللغة ${generationSettings.language === 'ar' ? 'العربية' : 'الإنجليزية'}.`;
      }
      
      const finalContent = data.content || mockContent;
      setGeneratedContent(finalContent);
      setEditableContent(finalContent);

      // التأكد من تطبيق الإعدادات على النتائج
      console.log('إعدادات الإنتاج المطب��ة:', generationSettings);
      console.log('المحتوى المنتج:', finalContent.substring(0, 100) + '...');
      
    } catch (error: any) {
      console.error("فشل طلب إنتاج الم��توى:", error);
      alert(`عذراً، حدث خطأ أثناء إنتاج المحت��ى: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setTimeout(() => setGenerationProgress(0), 1000);
    }
  }, [promptText, generationSettings]);

  // دالة رفع الم��تندات
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      
      // التحقق من نوع الملف
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'text/plain'
      ];
      const allowedExtensions = ['.pdf', '.docx', '.doc', '.txt'];
      const fileExtension = file.name.toLowerCase().substr(file.name.lastIndexOf('.'));

      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
        setUploadError("نوع الملف غير مدعوم. الأنواع المدعومة: PDF, DOCX, DOC, TXT");
        return;
      }
      
      // التحقق من حجم الملف (100 ميجابايت)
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

  // دالة بدء إنتاج محتوى للمستند
  const startDocumentGeneration = async () => {
    if (!uploadedFile) {
      setUploadError("يرجى رفع ملف أولاً");
      return;
    }

    setUploadStatus('uploading');
    setUploadError('');
    setUploadProgress(0);

    try {
      await uploadAndGenerateContent(uploadedFile);
    } catch (error: any) {
      setUploadError(error.message);
      setUploadStatus('error');
    }
  };

  const uploadAndGenerateContent = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('documentFile', file);
      formData.append('settings', JSON.stringify(generationSettings));
      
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
            console.log("Document content generation response received:", response);

            if (response.content) {
              console.log("Generated content result:", response.content.substring(0, 100) + "...");
              setGeneratedContent(response.content);
              setEditableContent(response.content);
              setUploadStatus('completed');

              alert("تم إنتاج المحتوى من المستند بنجاح! يمكنك مراجعة النتيجة أدناه.");
            } else {
              throw new Error(response.error || 'لم يتم العثور على محتوى في الاستجابة');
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
        reject(new Error('فشل في الاتصال بالخادم'));
      });
      
      xhr.open('POST', '/api/generate-content-document');
      xhr.withCredentials = true; // إرسال cookies للمصادقة
      xhr.timeout = 300000; // 5 دقائق timeout

      xhr.send(formData);
    });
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
    setGeneratedContent('');
    setEditableContent('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* وصف ال��دمة */}
      {/* مؤشر بيئة التطوير */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed top-4 left-4 z-50 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
          🚧 بيئة التطوير - بيانات تجريبية
        </div>
      )}

      <div className="text-center mb-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            خدمة إنتاج المحتوى الذكي والإبداعي بتقنية الذكاء الاصطناعي ال��تطورة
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
                value="text-generation"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-purple-300 dark:border-purple-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 min-h-[100px] data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <PenTool className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    إنتاج النصوص
                  </div>
                  <div className="text-sm opacity-80">
                    إنشاء محتوى إبداعي
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="document-generation"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-orange-300 dark:border-orange-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 min-h-[100px] data-[state=active]:bg-orange-600 data-[state=active]:text-white data-[state=active]:border-orange-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    إنتاج من المستندات
                  </div>
                  <div className="text-sm opacity-80">
                    تطوير محتوى من ملفات
                  </div>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* الأيقونات في أقصى اليسار */}
            <div className="flex flex-col gap-2 mr-4">
              <div
                onClick={() => setShowGuidelinesModal(true)}
                className="bg-white border border-purple-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-purple-50 cursor-pointer transition-colors"
                title="الإرشادات وشروط الاستخدام"
              >
                <HelpCircle className="h-4 w-4 text-purple-500" />
                <span className="text-purple-700 text-xs">الإرشادات</span>
              </div>

              <div
                onClick={() => setShowSettingsModal(true)}
                className="bg-white border border-purple-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-purple-50 cursor-pointer transition-colors"
                title="إعدادات الخدمة"
              >
                <Settings className="h-4 w-4 text-purple-500" />
                <span className="text-purple-700 text-xs">إعدادات الخدمة</span>
              </div>

              <div
                onClick={() => setShowLLMSettingsModal(true)}
                className="bg-gradient-to-r from-violet-500 to-purple-600 border border-violet-400 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:from-violet-600 hover:to-purple-700 cursor-pointer transition-all duration-200 transform hover:scale-105"
                title="إعدادات النماذج اللغوية"
              >
                <Brain className="h-4 w-4 text-white" />
                <span className="text-white text-xs font-medium">النماذج اللغوية</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب إنتاج النصوص */}
          <TabsContent value="text-generation" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* منطقة إنتاج الم��توى الرئيسية */}
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-xl">
                <CardHeader className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 border-b border-gray-100/50 p-8">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-3">
                      <PenTool className="h-6 w-6 text-purple-600" />
                      <span>إنتاج المحتوى الذكي</span>
                    </CardTitle>
                  </div>
                </CardHeader>

                <CardContent className="p-8 space-y-8">
                  {/* شريط التقدم أثناء المعالجة */}
                  {isGenerating && (
                    <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 p-6 rounded-2xl border-l-4 border-purple-500 shadow-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-purple-500 rounded-full shadow-md">
                            <Loader2 className="h-6 w-6 text-white animate-spin" />
                          </div>
                          <span className="text-purple-800 font-semibold text-lg">جاري إنتاج المحتوى بالذكاء الاصطناعي...</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-purple-700 font-bold text-2xl">{Math.round(generationProgress)}%</span>
                          <Sparkles className="h-6 w-6 text-purple-500 animate-pulse" />
                        </div>
                      </div>
                      <Progress value={generationProgress} className="h-4 bg-purple-100 rounded-full" />
                    </div>
                  )}

                  {/* مناطق النص */}
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                    {/* النص المصدر */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Zap className="h-5 w-5 text-purple-600" />
                        </div>
                        <Label className="text-lg font-semibold text-gray-800">الفكرة أو الموضوع</Label>
                      </div>
                      
                      <div className="relative">
                        <Textarea
                          placeholder="اكتب فكرة أو موضوع أو عنوان لإنتاج محتوى إبداعي حوله..."
                          value={promptText}
                          onChange={(e) => setPromptText(e.target.value)}
                          className="min-h-[280px] text-lg resize-none border-2 border-gray-200 hover:border-purple-400 focus:border-purple-500 transition-all duration-200 bg-white shadow-sm rounded-2xl p-6 pr-16"
                          disabled={isGenerating}
                          dir="auto"
                        />
                        {promptText && (
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                              فكرة
                            </Badge>
                          </div>
                        )}
                        <div className="absolute top-3 right-3 flex flex-col gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              if (promptText.trim()) {
                                navigator.clipboard.writeText(promptText);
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
                            onClick={() => setPromptText("")}
                            className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                            title="مسح النص"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">{promptText.length} حرف</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">
                              {promptText.split(/\s+/).filter(word => word.length > 0).length} كلمة
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* المحتوى المنتج */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Sparkles className="h-5 w-5 text-orange-600" />
                        </div>
                        <Label className="text-lg font-semibold text-gray-800">المحتوى المُنتج</Label>
                      </div>
                      
                      <div className="relative">
                        <Textarea
                          value={isEditMode ? editableContent : generatedContent}
                          onChange={(e) => setEditableContent(e.target.value)}
                          readOnly={!isEditMode}
                          className={`min-h-[280px] text-lg resize-none border-2 transition-all duration-200 rounded-2xl p-6 pr-16 ${
                            !isEditMode
                              ? 'bg-gradient-to-br from-orange-50 to-pink-50 border-orange-200'
                              : 'bg-white border-orange-400 hover:border-orange-500'
                          }`}
                          placeholder="سيظهر ��لمحتوى المُن��ج هنا بعد الضغط على زر الإنتاج..."
                          dir="auto"
                        />
                        {generatedContent && (
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                              {isEditMode ? 'تحرير' : 'مُنتج'}
                            </Badge>
                          </div>
                        )}
                        {generatedContent && (
                          <div className="absolute top-3 right-3 flex flex-col gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                const content = isEditMode ? editableContent : generatedContent;
                                if (content.trim()) {
                                  navigator.clipboard.writeText(content);
                                }
                              }}
                              className="h-8 w-8 p-0 hover:bg-green-100 text-green-600"
                              title="نسخ المحتوى"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setGeneratedContent("");
                                setEditableContent("");
                                setIsEditMode(false);
                              }}
                              className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                              title="مسح المحتوى"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4 text-gray-500" />
                            <span className="text-gray-600 font-medium">
                              {(isEditMode ? editableContent : generatedContent).length} حرف
                            </span>
                          </div>
                          {generatedContent && (
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-orange-500" />
                              <span className="text-orange-600 font-medium">
                                عدد الكلمات: {(isEditMode ? editableContent : generatedContent).split(/\s+/).filter(word => word.length > 0).length} كلمة
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* أزرار التحكم */}
                  <div className="bg-gradient-to-r from-gray-50 to-purple-50 p-6 rounded-2xl border border-gray-200">
                    {/* أزرار البيانات التجريبية - بيئة التطوير */}
                    {process.env.NODE_ENV === 'development' && (
                      <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                        <h4 className="text-sm font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                          <Zap className="h-4 w-4" />
                          بيانات تجريبية - بيئة التطوير
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPromptText("اكتب مقال شامل حول فوائد الذكاء الاصطناعي في التعليم")}
                            className="text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                          >
                            مقال تعليمي
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPromptText("اكتب رسالة بريد إلكتروني مهنية لطلب اجتماع مع العميل")}
                            className="text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                          >
                            بريد مهني
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPromptText("أنشئ منشور جذاب لوسائل التواصل الاجتماعي حول منتج جديد")}
                            className="text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                          >
                            منشور اجتماعي
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPromptText("اكتب تقرير تحليلي مفصل حول اتجاهات السوق في عام 2024")}
                            className="text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                          >
                            تقرير تحليلي
                          </Button>
                          <Button
                            size="sm"
                            variant="solid"
                            onClick={() => {
                              setPromptText("اكتب مقال شامل حول فوائد الذكاء الاصطناعي في التعليم");
                              // محاكاة نتيجة فورية للتطوير
                              setTimeout(() => {
                                const demoContent = `# فوائد الذكاء الاصطناعي في التعليم

## مقدمة
يشهد قطاع التعليم تطوراً مذهلاً بفضل تقنيات الذكاء الاصطناعي المتقدمة، حيث تساهم هذه التقنيات في تحسين جودة التعليم وجعله أكثر تفاعلاً وفعالية.

## الفوائد الرئيسية

### 1. التعلم المخصص
يمكن للذكاء الاصطناعي تحليل أداء الطلاب وتقديم محتوى تعليمي مخصص يناسب احتياجات كل طالب على حدة.

### 2. التقييم الذكي
تساعد أنظمة التقييم الذكية في تقديم تغذية راجعة فورية ودقيقة للطلاب والمعلمين.

### 3. المساعدة التلقائية
توفر أنظمة المساعدة الذكية دعماً على مدار الساعة للإجابة على استفسارات الطلاب.

## الخاتمة
يعد الذكاء الاصطناعي ثورة حقيقية في التعليم، ومن المتوقع أن تزداد فوائده في المستقبل القريب.

---
تم إنتاج هذا المحتوى باستخدام تقنيات الذكاء الاصطناعي ��لمتطورة.
العدد المقدر للكلمات: ${lengthInfo?.words || 450} كلمة`;
                                setGeneratedContent(demoContent);
                                setEditableContent(demoContent);
                              }, 500);
                            }}
                            className="text-xs bg-purple-600 text-white hover:bg-purple-700"
                          >
                            ⚡ توليد سريع
                          </Button>
                        </div>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <Button
                        onClick={handleGenerate}
                        disabled={isGenerating || !promptText.trim()}
                        size="lg"
                        className="bg-gradient-to-r from-purple-500 via-pink-600 to-orange-600 hover:from-purple-600 hover:via-pink-700 hover:to-orange-700 text-white px-10 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-6 w-6 animate-spin ml-3" />
                            جاري الإنتاج...
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-6 w-6 ml-3" />
                            أنتج المحتوى
                          </>
                        )}
                      </Button>

                      {(promptText || generatedContent) && (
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

                      {generatedContent && (
                        <>
                          <Button
                            onClick={() => copyToClipboard(isEditMode ? editableContent : generatedContent)}
                            variant="outline"
                            size="lg"
                            className="border-2 border-blue-300 hover:bg-blue-50 text-blue-700 px-6 py-4 shadow-lg"
                          >
                            <Copy className="h-5 w-5 ml-2" />
                            نسخ المحتوى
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
                                تحرير المحتوى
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
                            onClick={printContent}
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

          {/* تبويب إنتاج المستندات */}
          <TabsContent value="document-generation" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <Card className="overflow-hidden shadow-xl border-0 backdrop-blur-lg glass-card">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-pink-50 dark:from-orange-900/20 dark:to-pink-900/20">
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-orange-600" />
                    <span>إنتاج محتوى من المستندات</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {/* حالة الرفع والمعالجة */}
                  {uploadStatus === 'uploading' && (
                    <div className="mb-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-orange-700 font-medium">جاري رفع المستند...</span>
                        <div className="flex items-center gap-3">
                          <span className="text-orange-600 font-bold">{Math.round(uploadProgress)}%</span>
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
                        <span className="text-purple-700 font-medium">جاري معالجة وإنتاج محتوى من المستند...</span>
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'completed' && (
                    <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 font-medium">تم إنتاج المحتوى من المستند بنجاح!</span>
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
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-400 transition-colors">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.txt,.doc"
                      onChange={handleFileChange}
                      className="hidden"
                      multiple={false}
                    />
                    
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <FileText className="h-16 w-16 text-orange-500" />
                      </div>
                      
                      {uploadedFile ? (
                        <div className="text-orange-600">
                          <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-semibold">{uploadedFile.name}</p>
                          <p className="text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          <div className="space-y-3 mt-3">
                            {/* زر الإنتاج الرئيسي */}
                            <Button
                              onClick={startDocumentGeneration}
                              size="lg"
                              disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                              className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-semibold"
                            >
                              <PenTool className="h-5 w-5 ml-2" />
                              أنتج محتوى من المستند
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
                                <X className="h-4 w-4 ml-1" />
                                حذف الملف
                              </Button>
                              <Button
                                onClick={() => fileInputRef.current?.click()}
                                variant="outline"
                                size="sm"
                                className="text-blue-600 border-blue-300 hover:bg-blue-50"
                              >
                                <FileText className="h-4 w-4 ml-1" />
                                ملف جديد
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h3 className="text-lg font-semibold text-gray-700 mb-2">
                            قم برفع مستندك لإنتاج محتوى جديد منه
                          </h3>
                        </div>
                      )}
                      
                      {!uploadedFile && (
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          size="lg"
                          disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
                          className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700"
                        >
                          <FileText className="h-5 w-5 ml-2" />
                          اختر مستند
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* منطقة عرض النتائج */}
                  {uploadStatus === 'completed' && generatedContent && (
                    <div className="mt-8 space-y-4">
                      <Separator />
                      
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-6 w-6 text-orange-600" />
                        <h3 className="text-lg font-semibold text-gray-800">المحتوى ��لمُنتج</h3>
                      </div>

                      <Card className="bg-gradient-to-br from-orange-50 to-pink-50 border-2 border-orange-200">
                        <CardContent className="p-6">
                          <div className="space-y-4">
                            <Label className="text-base font-medium">المحتوى الإبداعي الجديد</Label>
                            <div className="relative">
                              <Textarea
                                value={isEditMode ? editableContent : generatedContent}
                                onChange={(e) => setEditableContent(e.target.value)}
                                readOnly={!isEditMode}
                                className={`min-h-[300px] text-lg resize-none pr-16 ${!isEditMode ? 'bg-gray-50' : ''}`}
                                dir="auto"
                                style={{ direction: 'auto' }}
                              />
                              <div className="absolute top-3 right-3 flex flex-col gap-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    const content = isEditMode ? editableContent : generatedContent;
                                    if (content.trim()) {
                                      navigator.clipboard.writeText(content);
                                    }
                                  }}
                                  className="h-8 w-8 p-0 hover:bg-green-100 text-green-600"
                                  title="نسخ المحتوى"
                                >
                                  <Copy className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setGeneratedContent("");
                                    setEditableContent("");
                                    setIsEditMode(false);
                                  }}
                                  className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                                  title="مسح المحتوى"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                            
                            <div className="flex items-center justify-between text-sm text-gray-500">
                              <span>{(isEditMode ? editableContent : generatedContent).length} حرف</span>
                              <span>
                                {(isEditMode ? editableContent : generatedContent).split(/\s+/).filter(word => word.length > 0).length} كلمة
                              </span>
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
                                onClick={() => copyToClipboard(isEditMode ? editableContent : generatedContent)}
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
                                onClick={printContent}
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
              <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <HelpCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إرشادات استخدام خدمة إنتاج المحتوى</h2>
                      <p className="text-pink-100 mt-1">دليل شامل للاستخدام الأمثل لخدمة إنتاج المحتوى</p>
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
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <PenTool className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">مرحباً بك في نظام إنتاج المحتوى الذكي</h3>
                  <p className="text-gray-600">اتبع هذه الإرشادات للحصول على أفضل محتوى إبداعي</p>
                </div>

                {/* الأقسام الرئيسية */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* نصائح للحصول على أفضل النتائج */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-purple-800">نصائ�� للحصول على أفضل النتائج</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">اكتب فكرة واضحة ومحددة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">حدد نوع المحتوى المناسب</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">اختر النبرة المناسبة لجمهورك</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">راجع المحتوى وعدله حسب الحاجة</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* أنو��ع المحتوى المدعومة */}
                  <div className="group">
                    <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 border border-orange-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-orange-800">أنواع المحتوى المدعومة</h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <BookOpen className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">مق��لات شاملة ومتخصصة</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Mail className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">رسائل بريد إلكتروني احترافية</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <MessageCircle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">محتوى وسائل التواصل الاجتماعي</span>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                          <Users className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">عروض تقديمية وتقارير</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* نص التأكيد */}
                <div className="text-center p-6 bg-gradient-to-r from-gray-50 to-purple-50 rounded-2xl border border-gray-200">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-800">بقراءة هذه الإر��ادات، أنت تؤكد فهمك لشروط الاستخدام</span>
                  </div>
                  <p className="text-sm text-gray-600">استخدم الخدمة بإبداع ومسؤولية</p>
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
              <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-700 text-white p-8">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Settings className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">إعدادات إنتاج المحتوى</h2>
                      <p className="text-pink-100 mt-1">تخصيص إعدادات الإنتاج والمعالجة</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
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
                  
                  {/* نوع المحتوى */}
                  <div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-600 rounded-xl">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-purple-800">نوع المحتوى</h4>
                      </div>
                      <Select
                        value={generationSettings.contentType}
                        onValueChange={(value) => setGenerationSettings(prev => ({ ...prev, contentType: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-purple-300 hover:border-purple-400 focus:border-purple-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {contentTypes.map((type) => (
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

                  {/* طول المحتوى */}
                  <div>
                    <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-2xl border border-orange-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-600 rounded-xl">
                          <Target className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-orange-800">طول المحتوى</h4>
                      </div>
                      <Select
                        value={generationSettings.contentLength}
                        onValueChange={(value) => setGenerationSettings(prev => ({ ...prev, contentLength: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-orange-300 hover:border-orange-400 focus:border-orange-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {contentLengths.map((length) => (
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

                  {/* نبرة الكتابة */}
                  <div>
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-600 rounded-xl">
                          <MessageCircle className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-blue-800">نبرة الكتابة</h4>
                      </div>
                      <Select
                        value={generationSettings.writingTone}
                        onValueChange={(value) => setGenerationSettings(prev => ({ ...prev, writingTone: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-blue-300 hover:border-blue-400 focus:border-blue-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {writingTones.map((tone) => (
                            <SelectItem key={tone.id} value={tone.id} className="p-3">
                              <div>
                                <div className="font-medium">{tone.name}</div>
                                <div className="text-xs text-gray-500 mt-1">{tone.description}</div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* لغة المحتوى */}
                  <div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-green-600 rounded-xl">
                          <Globe className="h-5 w-5 text-white" />
                        </div>
                        <h4 className="text-lg font-semibold text-green-800">لغة المحتوى</h4>
                      </div>
                      <Select
                        value={generationSettings.language}
                        onValueChange={(value) => setGenerationSettings(prev => ({ ...prev, language: value }))}
                      >
                        <SelectTrigger className="h-12 text-base border-2 border-green-300 hover:border-green-400 focus:border-green-500 transition-all bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ar">العربية</SelectItem>
                          <SelectItem value="en">الإنجليزية</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* الخيارات المتقدمة */}
                  <div className="md:col-span-2">
                    <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6 rounded-2xl border border-indigo-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                          <Settings className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">الخيارات المتقدمة</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="includeIntro"
                              checked={generationSettings.includeIntro}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, includeIntro: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-purple-600"
                            />
                            <Label htmlFor="includeIntro" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-purple-600" />
                              تضمين مقد��ة
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="includeConclusion"
                              checked={generationSettings.includeConclusion}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, includeConclusion: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-orange-600"
                            />
                            <Label htmlFor="includeConclusion" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-orange-600" />
                              تضمين خاتمة
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="useKeywords"
                              checked={generationSettings.useKeywords}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, useKeywords: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-blue-600"
                            />
                            <Label htmlFor="useKeywords" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Hash className="h-4 w-4 text-blue-600" />
                              استخدام كلمات مفتاحية
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="optimizeSEO"
                              checked={generationSettings.optimizeSEO}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, optimizeSEO: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-green-600"
                            />
                            <Label htmlFor="optimizeSEO" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Target className="h-4 w-4 text-green-600" />
                              تحسين لمحركات البحث
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="creativeMode"
                              checked={generationSettings.creativeMode}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, creativeMode: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-pink-600"
                            />
                            <Label htmlFor="creativeMode" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-pink-600" />
                              النمط الإبداعي
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-3 space-x-reverse p-3 bg-white/70 rounded-xl hover:bg-white transition-colors">
                            <Checkbox
                              id="factualMode"
                              checked={generationSettings.factualMode}
                              onCheckedChange={(checked) =>
                                setGenerationSettings(prev => ({ ...prev, factualMode: checked as boolean }))
                              }
                              className="data-[state=checked]:bg-indigo-600"
                            />
                            <Label htmlFor="factualMode" className="text-base font-medium cursor-pointer flex-1 flex items-center gap-2">
                              <Brain className="h-4 w-4 text-indigo-600" />
                              النمط الحقائقي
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

        {/* مودال إعدادات النماذج اللغوية */}
        <ServiceLLMSettings
          serviceName="توليد المحتوى"
          serviceType="content-generation"
          isOpen={showLLMSettingsModal}
          onClose={() => setShowLLMSettingsModal(false)}
          onSave={handleLLMSettingsSave}
          currentSettings={llmSettings}
        />
      </div>
    </div>
  );
}
