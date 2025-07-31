import React, { useState, useCallback } from "react";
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
import { Slider } from "@/components/ui/slider";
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
  Sparkles,
  Wand2,
  FileText,
  Copy,
  Download,
  Share,
  Languages,
  Edit,
  Star,
  MessageCircle,
  BarChart3,
  Clock,
  Target,
  BookOpen,
  Zap,
  Settings,
  RefreshCw,
  Brain,
  Mail,
  Newspaper,
  MessageSquare,
  Code,
  ShoppingBag,
  Briefcase,
  CheckCircle,
  Info,
  Clipboard,
  Trash2,
  TrendingUp,
  HelpCircle,
  AlertTriangle,
} from "lucide-react";
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';

interface ContentTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: React.ElementType;
  prompt: string;
  fields: {
    name: string;
    label: string;
    type: "text" | "textarea" | "select";
    options?: string[];
    required: boolean;
  }[];
}

export default function ContentGeneration() {
  const [prompt, setPrompt] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("ar");
  const [contentType, setContentType] = useState("article");
  const [contentLength, setContentLength] = useState([500]);
  const [creativityLevel, setCreativityLevel] = useState([70]);
  const [includeHeadings, setIncludeHeadings] = useState(true);
  const [includeBulletPoints, setIncludeBulletPoints] = useState(false);
  const [formalTone, setFormalTone] = useState(true);
  const [currentTab, setCurrentTab] = useState("content-description");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [templateFields, setTemplateFields] = useState<Record<string, string>>({});
  
  // Modal states
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);

  const supportedLanguages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  ];

  const contentTypes = [
    { id: "article", name: "مقال", icon: FileText },
    { id: "blog", name: "تدوينة", icon: Edit },
    { id: "social", name: "منشور اجتماعي", icon: MessageSquare },
    { id: "email", name: "بريد إلكتروني", icon: Mail },
    { id: "ad", name: "إعلان", icon: Zap },
    { id: "story", name: "قصة", icon: BookOpen },
    { id: "script", name: "نص برمجي", icon: Code },
    { id: "proposal", name: "اقتراح", icon: Briefcase },
  ];

  const contentTemplates: ContentTemplate[] = [
    {
      id: "article",
      name: "مقال صحفي",
      description: "كتابة مقال صحفي شامل ومفصل",
      category: "صحافة",
      icon: Newspaper,
      prompt: "اكتب مقالاً صحفي��ً عن ______ يتضمن المعلومات الأساسية والتحليل والآراء",
      fields: [
        { name: "topic", label: "موضوع المقال", type: "text", required: true },
        {
          name: "angle",
          label: "زاوية التناول",
          type: "select",
          options: ["إخباري", "تحليلي", "رأي", "تقرير"],
          required: true,
        },
        {
          name: "audience",
          label: "الجمهور المستهدف",
          type: "text",
          required: false,
        },
      ],
    },
    {
      id: "blog_post",
      name: "تدوينة شخصية",
      description: "كتابة تدوينة شخصية أو مهنية",
      category: "تدوين",
      icon: Edit,
      prompt: "اكتب تدوينة عن ______ بأسلوب ودود للجمهور العام",
      fields: [
        {
          name: "topic",
          label: "موضوع التدوينة",
          type: "text",
          required: true,
        },
        {
          name: "tone",
          label: "نبرة الكتابة",
          type: "select",
          options: ["شخصي", "مهني", "ودود", "رسمي", "مرح"],
          required: true,
        },
        {
          name: "audience",
          label: "الجمهور المستهدف",
          type: "text",
          required: false,
        },
      ],
    },
    {
      id: "social_media",
      name: "منشور وسائل التواصل",
      description: "إنشاء محتوى لوسائل التواصل الاجتماعي",
      category: "تسويق",
      icon: MessageSquare,
      prompt: "اكتب منشوراً لوسائل التواصل الاجتماعي عن ______ مناسب للمنصات الاجتماعية",
      fields: [
        {
          name: "topic",
          label: "موضوع المنشور",
          type: "text",
          required: true,
        },
        {
          name: "platform",
          label: "المنصة",
          type: "select",
          options: ["فيسبوك", "تويتر", "إنستغرام", "لينكدإن", "يوتيوب"],
          required: true,
        },
        { name: "cta", label: "دعوة للعمل", type: "text", required: false },
      ],
    },
    {
      id: "email_marketing",
      name: "بريد إلكتروني تسويقي",
      description: "كتابة رسالة بريد إلكتروني تسويقية",
      category: "تسوي��",
      icon: Mail,
      prompt: "اكتب بريداً إلكترونياً تسويقياً عن ______ للجمهور المستهدف بهدف البيع",
      fields: [
        {
          name: "product",
          label: "المنتج أو الخدمة",
          type: "text",
          required: true,
        },
        {
          name: "audience",
          label: "الجمهور المستهدف",
          type: "text",
          required: true,
        },
        {
          name: "goal",
          label: "الهدف من البريد",
          type: "select",
          options: ["البيع", "التوعية", "الدعوة لحدث", "إ��ادة التفاعل"],
          required: true,
        },
      ],
    },
    {
      id: "product_description",
      name: "وصف منتج",
      description: "كتابة وصف جذاب للمنتجات",
      category: "تجارة إلكترونية",
      icon: ShoppingBag,
      prompt: "اكتب وصفاً جذاباً للمنتج ______ يبرز المميزات ويستهدف العملاء المحتملين",
      fields: [
        { name: "product", label: "اسم المنتج", type: "text", required: true },
        {
          name: "features",
          label: "المميزات الرئيسية",
          type: "textarea",
          required: true,
        },
        {
          name: "audience",
          label: "الفئة المستهدفة",
          type: "text",
          required: false,
        },
      ],
    },
    {
      id: "business_proposal",
      name: "اقتراح عمل",
      description: "كتابة اقتراح عمل أو مشروع",
      category: "أعمال",
      icon: Briefcase,
      prompt: "اكتب اقتراح عمل لـ ______ يتضمن الأهداف والميزانية المتوقعة",
      fields: [
        {
          name: "project",
          label: "اسم المشروع",
          type: "text",
          required: true,
        },
        {
          name: "objectives",
          label: "الأهداف",
          type: "textarea",
          required: true,
        },
        { name: "budget", label: "الميزانية", type: "text", required: false },
      ],
    },
  ];

  const generateContent = useCallback(async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    setGeneratedContent("");

    try {
      // محاولة الوصول إلى API محلي أولاً، ثم استخدام بيانات وهمية
      const apiUrl = "http://192.168.100.31:3000" || "http://localhost:3000";
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      try {
        const response = await fetch(`${apiUrl}/api/generate-content`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ 
            topic: prompt, 
            contentType: contentType,
            language: selectedLanguage,
            length: contentLength[0],
            creativity: creativityLevel[0],
            includeHeadings,
            includeBulletPoints,
            formalTone
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`خطأ في الشبكة: ${response.statusText}`);
        }

        const data = await response.json();
        setGeneratedContent(data.generatedContent || generateMockContent());

      } catch (error) {
        console.error("فشل طلب توليد المحتوى:", error);
        
        // بيانات وهمية للاختبار
        setTimeout(() => {
          setGeneratedContent(generateMockContent());
        }, 2000);
      }

    } finally {
      setTimeout(() => setIsProcessing(false), 2000);
    }
  }, [prompt, contentType, selectedLanguage, contentLength, creativityLevel, includeHeadings, includeBulletPoints, formalTone]);

  const generateMockContent = () => {
    const baseContent = `# العنوان الرئيسي

## مق��مة
هذا محتوى تجريبي تم إنشاؤه بواسطة الذكاء الاصطناعي بناءً على الطلب المحدد. يتميز المحتوى بالوضوح والترتيب المنطقي.

## النقاط الرئيسية
• النقطة الأولى: معلومات مهمة ومفيدة
• النقطة الثانية: تفاصيل إضافية وشر�� موسع
• النقطة الثالثة: استنتاجات وتوصيات

## التفاصيل
${
  formalTone
    ? "يُعتبر هذا الموضوع من الأمور المهمة التي تستحق الدراسة والتحليل المعمق."
    : "هذا الموضوع مهم جداً ويستحق إننا نتكلم عنه بالتفصيل."
}

${
  includeBulletPoints
    ? `### نقاط إضافية:
- نقطة فرعية أولى
- نقطة فرعية ثانية
- نقطة فرعية ثالثة`
    : ""
}

## الخلاصة
في الختام، يمكن القول أن هذا المحتوى يقدم نظرة شاملة حول الموضوع المطلوب.

---
*تم إنشاء هذا المحتوى بواسطة المكتب الذكي - ${new Date().toLocaleDateString("ar-SA")}*`;

    return baseContent;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const useTemplate = (templateId: string) => {
    const template = contentTemplates.find((t) => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setPrompt(template.prompt);
      setTemplateFields({});
    }
  };

  const regenerateContent = () => {
    if (generatedContent) {
      generateContent();
    }
  };

  return (
    <div className="space-y-8">
      {/* وصف الخدمة */}
      <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-blue-50 rounded-2xl p-6 border border-gray-200 shadow-lg relative overflow-hidden mb-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center relative shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Brain className="h-3 w-3 text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              إنتاج المحتوى
            </h2>
          </div>
        </div>
      </div>

      {/* واجهة التبويبات المتقدمة */}
      <div className="max-w-7xl mx-auto">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6" dir="rtl">
          <div className="flex items-start gap-4">
            {/* التبويب��ت */}
            <TabsList className="grid w-full grid-cols-1 gap-4 h-auto p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
              <TabsTrigger
                value="content-description"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-pink-300 dark:border-pink-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20 min-h-[100px] data-[state=active]:bg-pink-600 data-[state=active]:text-white data-[state=active]:border-pink-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Sparkles className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    وصف المحتوى المطلوب
                  </div>
                  <div className="text-sm opacity-80">
                    إنشاء محتوى ذكي وإبداعي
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

          {/* تبويب وصف المحتوى المطلوب */}
          <TabsContent value="content-description" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* قسم الإدخال الرئيسي */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 mb-6">
                <div className="space-y-6">
                  <div className="relative">
                    <Textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={10}
                      className="resize-y pr-20 rtl:pl-20 rtl:pr-4 text-lg"
                      placeholder="مثال: اكتب مقالاً عن فوائد الذكاء الاصطناعي في التعليم، يتضمن أمثلة عملية واستنتاجات..."
                      dir="auto"
                    />
                    <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto flex flex-col gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          navigator.clipboard.readText().then((text) => {
                            setPrompt(text);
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
                        onClick={() => setPrompt("")}
                        className="h-8 w-8 p-0 hover:bg-red-100 text-red-600"
                        title="مسح النص"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setShowSettingsModal(true)}
                        className="h-8 w-8 p-0 hover:bg-purple-100 text-purple-600"
                        title="عرض القوالب"
                      >
                        <Wand2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      <span>
                        عدد الكلمات:{" "}
                        {prompt.split(/\s+/).filter((word) => word.length > 0).length}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      <span>عدد الأحرف: {prompt.length}</span>
                    </div>
                  </div>

                  {/* زر الإنتاج الرئيسي */}
                  <div className="flex justify-center">
                    <Button
                      onClick={generateContent}
                      size="lg"
                      disabled={!prompt.trim() || isProcessing}
                      className={`h-16 px-12 text-lg font-bold transition-all duration-300 ${
                        isProcessing
                          ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          : "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 hover:scale-105 shadow-lg"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0 animate-spin" />
                          جاري الإنشاء...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-6 w-6 ml-3 rtl:mr-3 rtl:ml-0" />
                          إنشاء المحتوى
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
                    <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      جاري إنشاء المحتوى...
                    </h3>
                    <p className="text-sm text-gray-600">
                      يتم إنتاج المحتوى باستخدام تقنيات الذكاء الاصطناعي المتقدمة
                    </p>
                  </div>
                </div>
              )}

              {/* المحتوى المُنتج */}
              {generatedContent && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-900">المحتوى المُنتج</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">جديد</span>
                    <div className="mr-auto">
                      <Button
                        onClick={regenerateContent}
                        variant="outline"
                        size="sm"
                      >
                        <RefreshCw className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                        إعادة إنتاج
                      </Button>
                    </div>
                  </div>
                  
                  <Textarea
                    value={generatedContent}
                    onChange={(e) => setGeneratedContent(e.target.value)}
                    rows={15}
                    className="font-mono text-sm mb-6"
                    dir="auto"
                  />

                  {/* إحصائيات المحتوى */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg mb-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">عدد الكلمات</p>
                      <p className="text-lg font-bold text-blue-600">
                        {generatedContent.split(/\s+/).filter((word) => word.length > 0).length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">عدد الأحرف</p>
                      <p className="text-lg font-bold text-green-600">
                        {generatedContent.length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">وقت الإنشاء</p>
                      <p className="text-lg font-bold text-purple-600">1.2 ثانية</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">مستوى الإبداع</p>
                      <p className="text-lg font-bold text-orange-600">{creativityLevel[0]}%</p>
                    </div>
                  </div>

                  {/* خيارات التصدير */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => copyToClipboard(generatedContent)}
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
        </Tabs>
      </div>

      {/* مودال الإعدادات */}
      <Dialog open={showSettingsModal} onOpenChange={setShowSettingsModal}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Settings className="h-5 w-5 text-white" />
              </div>
              إعدادات المحتوى
            </DialogTitle>
            <DialogDescription>
              قم بتخصيص إعدادات إنتاج المحتوى حسب احتياجاتك للحصول على أفضل النتائج
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {/* قوالب سريعة */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-purple-600" />
                قوالب سريعة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {contentTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => {
                      useTemplate(template.id);
                      setShowSettingsModal(false);
                    }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <template.icon className="h-5 w-5 text-purple-600" />
                      <div className="font-medium text-sm">{template.name}</div>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">
                      {template.description}
                    </div>
                    <div className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded inline-block">
                      {template.category}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* إعدادات المحتوى */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-600" />
                إعدادات المحتوى
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* إعدادات نوع المحتوى */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">نوع المحتوى</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {contentTypes.slice(0, 4).map((type) => (
                      <div
                        key={type.id}
                        onClick={() => setContentType(type.id)}
                        className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                          contentType === type.id
                            ? "border-pink-500 bg-pink-100 shadow-md"
                            : "border-gray-200 hover:border-pink-300 hover:bg-pink-25"
                        }`}
                      >
                        <div className="text-center">
                          <type.icon className="h-5 w-5 mx-auto mb-1 text-pink-600" />
                          <div className="text-xs font-medium">{type.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* إعدادات طول المحتوى */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">طول المحتوى</Label>
                  <div className="space-y-2">
                    {[
                      { words: 150, label: "قصير", desc: "100-200 كلمة" },
                      { words: 500, label: "متوسط", desc: "300-700 كلمة" },
                      { words: 1000, label: "طويل", desc: "800-1200 كلمة" },
                    ].map((option) => (
                      <div
                        key={option.words}
                        onClick={() => setContentLength([option.words])}
                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                          contentLength[0] === option.words
                            ? "border-purple-500 bg-purple-100"
                            : "border-gray-200 hover:border-purple-300"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium text-sm">{option.label}</div>
                            <div className="text-xs text-gray-500">{option.desc}</div>
                          </div>
                          <div
                            className={`w-4 h-4 rounded-full border-2 ${
                              contentLength[0] === option.words
                                ? "border-purple-500 bg-purple-500"
                                : "border-gray-300"
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* إعدادات اللغة والإبداع */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-base font-medium mb-3 block">اللغة</Label>
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger>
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
                  <Label className="text-base font-medium mb-3 block">
                    مستوى الإبداع: {creativityLevel[0]}%
                  </Label>
                  <div>
                    <Slider
                      value={creativityLevel}
                      onValueChange={setCreativityLevel}
                      max={100}
                      min={10}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                      <span>محافظ</span>
                      <span>إبداعي</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* إعدادات إضافية */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">عناوين فرعية</Label>
                  <Switch
                    checked={includeHeadings}
                    onCheckedChange={setIncludeHeadings}
                  />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">نقاط مرقمة</Label>
                  <Switch
                    checked={includeBulletPoints}
                    onCheckedChange={setIncludeBulletPoints}
                  />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <Label className="text-sm">أسلوب رسمي</Label>
                  <Switch
                    checked={formalTone}
                    onCheckedChange={setFormalTone}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <Button variant="outline" onClick={() => setShowSettingsModal(false)}>
              إلغاء
            </Button>
            <Button onClick={() => setShowSettingsModal(false)} className="bg-gradient-to-r from-pink-500 to-purple-500">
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
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              الإرشادات وشروط الاستخدام
            </DialogTitle>
            <DialogDescription>
              دليل شامل للحصول على أفضل نتائج إنتاج المحتوى
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            {/* نصائح للحصول على أفضل النتائج */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                نصائح للحصول على أفضل النتائج
              </h3>
              <div className="space-y-3">
                {[
                  "كن واضحاً ومحدداً في وصف المحتوى المطلوب",
                  "اذكر الجمهور المستهدف ونوع المحتوى المطلوب",
                  "استخدم الكلمات المفتاحية المهمة في الوصف",
                  "حدد الطول المناسب للمحتوى حسب الغرض",
                  "اختر مستوى الإبداع المناسب لنوع المحتوى",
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

            {/* أنواع المحتوى المدعومة */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" />
                أنواع المحتوى المدعومة
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {contentTypes.map((type) => (
                  <div
                    key={type.id}
                    className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <type.icon className="h-5 w-5 text-purple-600" />
                      <span className="font-medium">{type.name}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {type.id === "article" && "مقالات إعلامية وتحليلية شاملة"}
                      {type.id === "blog" && "تدوينات شخصية ومهنية"}
                      {type.id === "social" && "محتوى مناسب لوسائل التواصل"}
                      {type.id === "email" && "رسائل بريدية تسويقية واحترافية"}
                      {type.id === "ad" && "إعلانات جذابة ومؤثرة"}
                      {type.id === "story" && "قصص ومح��وى سردي"}
                      {type.id === "script" && "نصوص برمجية وتقنية"}
                      {type.id === "proposal" && "مقترحات أعمال ومشاريع"}
                    </p>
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
                <p>• المحتوى المُنتج للاستخدام الشخصي والمهني فقط</p>
                <p>• يُنصح بمراجعة وتحرير المحتوى قبل النشر</p>
                <p>• المحتوى قد يحتاج إلى تعديلات لتناسب السياق المحدد</p>
                <p>• الخدمة تدعم اللغات المتعددة مع جودة متفاوتة</p>
                <p>• احرص على احترام حقوق الملكية الفكرية</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-6 border-t">
            <Button 
              onClick={() => setShowGuidelinesModal(false)} 
              className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-3"
            >
              فهمت، أريد البدء الآن
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
