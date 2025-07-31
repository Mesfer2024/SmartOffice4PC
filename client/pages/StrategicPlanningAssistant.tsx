import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  BarChart3,
  Send,
  Upload,
  Mic,
  Bot,
  User,
  Clock,
  CheckCircle,
  ArrowLeft,
  Target,
  TrendingUp,
  Calendar,
  FileText,
  Users,
  Settings,
  Star,
  Download,
  Paperclip,
  MessageCircle,
  HelpCircle,
  BookOpen,
  Award,
  Lightbulb,
  MapPin,
  LineChart,
  PieChart,
  Activity,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  attachments?: string[];
  kpis?: KPI[];
}

interface KPI {
  name: string;
  current: number;
  target: number;
  unit: string;
  trend: "up" | "down" | "stable";
}

export default function StrategicPlanningAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "مرحباً بك! أنا مساعدك في التخطيط الاستراتيجي. يمكنني مساعدتك في فهم ومتابعة الأهداف والمبادرات الاستراتيجية للمؤسسة، تحليل مؤشرات الأدا�� الرئيسية، ومتابعة تقارير الأداء. كيف يمكنني مساعدتك في التخطيط الاستراتيجي اليوم؟",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const suggestedQuestions = [
    "ما هي أهداف المؤسسة الاستراتيجية؟",
    "مؤشرات الأداء الرئيسية الحالية",
    "تقرير الأداء الربع سنوي",
    "المبادرات الاستراتيجية الجديدة",
    "التحديات والفرص الحالية",
    "خطة التحول الرقمي",
    "أهداف الاستدامة البيئية",
    "مبادرات تطوير الموارد البشرية",
  ];

  const strategicAreas = [
    {
      icon: Target,
      title: "الأهداف الاستراتيجية",
      desc: "رؤية ورسالة وأهداف المؤسسة",
      progress: "78%",
    },
    {
      icon: LineChart,
      title: "مؤشرات الأداء الرئيسية",
      desc: "KPIs وقياس التقدم",
      progress: "85%",
    },
    {
      icon: Calendar,
      title: "المبادرات والمشاريع",
      desc: "المشاريع الاستراتيجية النشطة",
      progress: "92%",
    },
    {
      icon: FileText,
      title: "تقارير الأداء",
      desc: "التقارير الدورية والتحليلات",
      progress: "68%",
    },
    {
      icon: Lightbulb,
      title: "الابتكار والتطوير",
      desc: "مبادرات الابتكار والتحسين",
      progress: "74%",
    },
    {
      icon: Users,
      title: "تطوير الموارد البشرية",
      desc: "استراتيجيات تنمية الكوادر",
      progress: "81%",
    },
    {
      icon: Award,
      title: "التميز والجودة",
      desc: "معايير الجودة والتميز",
      progress: "88%",
    },
    {
      icon: MapPin,
      title: "التوسع والنمو",
      desc: "خطط التوسع والنمو المستقبلي",
      progress: "65%",
    },
  ];

  const currentKPIs: KPI[] = [
    {
      name: "رضا العملاء",
      current: 87,
      target: 90,
      unit: "%",
      trend: "up",
    },
    {
      name: "كفاءة العمليات",
      current: 82,
      target: 85,
      unit: "%",
      trend: "up",
    },
    {
      name: "نمو الإيرادات",
      current: 15,
      target: 20,
      unit: "%",
      trend: "stable",
    },
    {
      name: "تطوير الموظفين",
      current: 76,
      target: 80,
      unit: "%",
      trend: "up",
    },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() && !selectedFile) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
      attachments: selectedFile ? [selectedFile.name] : undefined,
    };

    // ✅ الخطوة 1: أنشئ قائمة الرسائل الجديدة والكاملة مرة واحدة.
    const newMessagesArray = [...messages, newMessage];

    // ✅ الخطوة 2: استخدم هذه القائمة الكاملة لتحديث الواجهة فورًا.
    setMessages(newMessagesArray);
    setInputMessage("");
    setSelectedFile(null);
    setIsTyping(true);

    try {
      // ✅ الخطوة 3: اتصل بالخادم الفعلي (ليس بالدالة الوهمية).
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // أرسل القائمة الكاملة إلى الخادم.
          messages: newMessagesArray.map((msg) => ({
            role: msg.sender,
            content: msg.content,
          })),
          // أرسل المعرف الصحيح لهذا المساعد.
          assistantId: "strategic-planning", 
        }),
      });

      if (!response.ok) {
        throw new Error(`خطأ في الشبكة: ${response.statusText}`);
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.reply || "عذراً، لم أتمكن من معالجة طلبك.",
        sender: "assistant",
        timestamp: new Date(),
        // ملاحظة: خاصية kpis لن تعمل تلقائيًا، النموذج لا يرجعها.
        // يمكن تطويرها لاحقًا بجعل النموذج يرجع JSON خاص.
      };

      // ✅ الخطوة 4: أضف رد المساعد الحقيقي إلى قائمة الرسائل.
      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error("فشل طلب المحادثة:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "عذراً، حدث خطأ أثناء الاتصال بالمساعد الرقمي.",
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const getStrategicResponse = (
    question: string,
  ): { content: string; kpis?: KPI[] } => {
    const lowerQuestion = question.toLowerCase();

    if (
      lowerQuestion.includes("أهداف") ||
      lowerQuestion.includes("استراتيجية") ||
      lowerQuestion.includes("رؤية")
    ) {
      return {
        content: `أهداف المؤسسة الاستراتيجية للفترة 2024-2027:

**الرؤية**: 
"أن نكون المؤسسة الرائدة في تقديم الخدمات المتميزة والحلول الابتكارية"

**الرسالة**:
"نقدم خدمات عالية الجودة تلبي احتياجات عملائنا وتساهم في التنمية المستدامة"

**الأهداف الاستراتيجية الرئيسية:**

1️⃣ **التميز في الخدمات**:
   • تحقيق رضا عملاء 90%+
   • تقليل وقت الاستجابة 50%
   • رقمنة 95% من الخدمات

2️⃣ **النمو والتوسع**:
   • زيادة الإيرادات 20% سنوياً
   • فتح 5 فروع جديدة
   • دخول 3 أسواق جد��دة

3️⃣ **الابتكار والتطوير**:
   • استثمار 15% من الإيرادات في R&D
   • إطلاق 10 منتجات/خدمات جديدة
   • الحصول على 5 براءات اختراع

4️⃣ **تطوير الموارد البشرية**:
   • تدريب 100% من الموظفين سنوياً
   • تحقيق معدل احتفاظ 95%
   • تطوير 50 قائد جديد

5️⃣ **الاستدامة البيئية**:
   • تقليل البصمة الكربونية 30%
   • استخدام طاقة متجددة 70%
   • تدوير 80% من النفايات

**المحاور الاستراتيجية:**
• التحول الرقمي الشامل
• تعزيز تجربة العملاء
• بناء ثقافة الابتكار
• تحقيق التميز التشغيلي
• الشراكات الاستراتيجية

هل تحتاج تفاصيل أكثر عن هدف استراتيجي محدد؟`,
        kpis: currentKPIs.slice(0, 2),
      };
    }

    if (
      lowerQuestion.includes("مؤشرات") ||
      lowerQuestion.includes("kpi") ||
      lowerQuestion.includes("أداء")
    ) {
      return {
        content: `مؤشرات الأداء الرئيسية (KPIs) - التحديث الشهري:

**مؤشرات العملاء:**
📊 رضا العملاء: 87% (الهدف: 90%)
📈 الاتجاه: تح��ن مستمر (+2% هذا الشهر)
🎯 الإجراءات: تطوير خدمة العملاء، تحسين وقت الاستجابة

**مؤشرات العمليات:**
⚡ كفاءة العمليات: 82% (الهدف: 85%)
📈 الاتجاه: تحسن تدريجي (+1.5% هذا الشهر)
🎯 الإجراءات: أتمتة المزيد من العمليات

**مؤشرات المالية:**
💰 نمو الإيرادات: 15% (الهدف: 20%)
📊 الاتجاه: مستقر (لا تغيير من الشهر الماضي)
🎯 الإجراءات: تطوير منتجات جديدة، توسيع السوق

**مؤشرات الموارد البشرية:**
👥 تطوير الموظفين: 76% (الهدف: 80%)
📈 الاتجاه: تحسن ملحوظ (+3% هذا الشهر)
🎯 الإجراءات: زيادة برامج التدريب

**مؤشرات الابتكار:**
💡 مشاريع ابتكار نشطة: 12 مشروع
🚀 منتجات جديدة مطلقة: 3 هذا الربع
🏆 جوائز تميز حاصلة عليها: 2 هذا العام

**تحليل الأداء العام:**
• 🟢 المؤشرات المتفوقة: 3 من 8
• 🟡 المؤشرات في المسار: 4 من 8  
• 🔴 ا��مؤشرات تحتاج تدخل: 1 من 8

**التوصيات:**
1. تكثيف جهود تحسين رضا العملاء
2. الاستثمار في تقنيات أتمتة العمليات
3. تطوير استراتيجية نمو الإيرادات
4. توسيع برامج تطوير الموظفين

هل تحتاج تحليل تفصيلي لمؤشر معين؟`,
        kpis: currentKPIs,
      };
    }

    if (
      lowerQuestion.includes("مبادرات") ||
      lowerQuestion.includes("مشاريع") ||
      lowerQuestion.includes("مشروع")
    ) {
      return {
        content: `المبادرات والمشاريع الاستراتيجية النشطة:

**مبادرات التحول الرقمي (في التنفيذ):**

🔹 **مشروع الرقمنة الشاملة**
   • الحالة: 75% مكتمل
   • الجدولة: ديسمبر 2024
   • الميزانية: 2.5 مليون ريال
   • المسؤول: إدارة تقنية المعلومات

🔹 **نظام إدارة علاقات العملاء (CRM)**
   • الحالة: 60% مكتمل
   • الجدولة: فبراير 2025
   • الميزانية: 1.8 مليون ريال
   • المسؤول: إدارة المبيعات والتسويق

**مبادرات تطوير الموارد البشرية:**

🔹 **برنامج تطوير القيادات**
   • الحالة: 90% مكتمل
   • المشاركين: 45 موظف
   • المدة: 12 شهر
   • المسؤول: إدارة الموارد البشرية

🔹 **مبادرة العمل المرن والهجين**
   • الحالة: في مرحلة التجريب
   • التغطية: 70% من الموظفين
   • النتائج الأولية: +25% في الرضا الوظيفي

**مبادرات الاستدامة:**

🔹 **مشروع الطاقة المتجددة**
   • الحالة: 40% مكتمل
      • الهدف: 70% طاقة متجددة بحلول 2025
   • التوفير المتوقع: 30% من فاتورة الكهرباء

🔹 **برنامج تقليل النفايات**
   • الحالة: مستمر
   • الإنجاز: تقليل 45% من النفايات
   • الهدف: 80% تدوير بحلول 2025

**المبادرات المقترحة (في الدراسة):**

🔸 توسيع الخدمات الرقمية
🔸 فتح فروع في المناطق النائية
🔸 برنامج شراكات إقليمية
🔸 مركز تميز للابتكار

**التحديات الحالية:**
• تأخير في بعض المشاريع بسبب جائحة كوفيد
• نقص في ال��برات التقنية المتخصصة
• الحاجة لمزيد من الاستثمار في التكنولوجيا

هل تحتاج تفاصيل أكثر عن مبادرة أو مشروع محدد؟`,
      };
    }

    if (
      lowerQuestion.includes("تقرير") ||
      lowerQuestion.includes("ربع") ||
      lowerQuestion.includes("سنوي")
    ) {
      return {
        content: `تقرير الأداء الربع سنوي (أكتوبر - ديسمبر 2024):

**ملخص تنفيذي:**
✅ تحقيق 78% من الأهداف المخططة للربع
✅ نمو إيرادات بنسبة 12% مقارنة بنفس الفترة العام الماضي
⚠️ تأخير في 2 من المشاريع الاستراتيجية الرئيسية

**الإنجازات البارزة:**

🏆 **الخدمات والعملاء:**
   • إطلاق 3 خدمات رقمية جديدة
   • تحسين رضا العملاء من 82% إلى 87%
   • تقليل وقت معالجة الطلبات 35%

🏆 **الموارد البشرية:**
   • تدريب 95% من الموظفين
   • انخفاض معدل دوران الموظفين إلى 8%
   • ترقية 23 موظف لمناصب قيادية

🏆 **التكنولوجيا والابتكار:**
   • تنفيذ 5 حلول تقنية جديدة
   • توفير 1.2 مليون ريال من الأتم��ة
   • الحصول على جائزة التميز الرقمي

**التحديات والدروس المستفادة:**

⚠️ **التحديات:**
   • تأخير مشروع النظام المالي الجديد (3 أشهر)
   • نقص في المتخصصين التقنيين
   • تقلبات السوق أثرت على بعض الأهداف

📚 **الدروس المستفادة:**
   • أهمية التخطيط المرن للمشاريع
   • ضرورة تطوير خطط بديلة
   • قيمة الاستثمار في تدريب الموظفين

**الأولويات للربع القادم:**

🎯 **يناير - مارس 2025:**
1. استكمال مشروع النظام المالي
2. إطلاق مبادرة التوسع الجغرافي
3. تعزيز برامج الاحتفاظ بالمواهب
4. تطوير منتجات جديدة للسوق الناشئة

**المؤشرات المالية:**
• الإيرادات: 45.2 مليون ريال (+12%)
• صافي الربح: 8.7 مليون ريال (+8%)
• العائد على الاستثمار: 18.5%
• التدفق النقدي: موجب 3.4 مليون ريال

هل تحتاج تفاصيل أكثر عن أي قسم من التقرير؟`,
      };
    }

    return {
      content: `مرحباً! أنا مساعد التخطيط الاستراتيجي ويمكنني مساعدتك في:

**المجالات الرئيسية:**
🎯 **الأهداف الاستراتيجية**: فهم رؤية ورسالة وأهداف المؤسسة
📊 **مؤشرات الأداء الرئيسية**: تتبع وتحليل KPIs والمقاييس
🚀 **المبادرات والمشاريع**: متابعة المشاريع الاستراتيجية النشطة
📈 **تقارير الأداء**: تحليل التقارير الدورية والن��ائج
💡 **التحديات والفرص**: تحديد المخاطر والفرص المستقبلية
🔄 **عملية التخطيط**: خطوات إعداد ومراجعة الخطط الاسترا��يجية

**الخدمات المتاحة:**
• تحليل الأداء الحالي مقابل الأهداف
• شرح المبادرات الاستراتيجية وحالتها
• تفسير مؤشرات الأداء الرئيسية
• ملخصات التقارير الربع سنوية والسنوية
• تحديد الاتجاهات والتوقعات
• إرشادات حول عملية التخطيط الاستراتيجي

**المعلومات الحديثة المتوفرة:**
• خطة استراتيجية 2024-2027
• تقارير الأداء المحدثة شهرياً
• 15 مبادرة استراتيجية نشطة
• 25+ مؤشر أداء رئيسي
• تحليلات مقارنة م�� المعايير الصناعية

يرجى تحدي�� ما تود معرفته حول التخطيط الاستراتيجي أو اختيار من المواضيع المقترحة أدناه.`,
    };
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-600" />;
      case "down":
        return <TrendingUp className="h-3 w-3 text-red-600 rotate-180" />;
      default:
        return <Activity className="h-3 w-3 text-gray-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white py-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/digital-assistant">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <ArrowLeft className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  العودة للمساعدين
                </Button>
              </Link>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  مساعد التخطيط الاستراتيجي
                </h1>
                <div className="flex items-center gap-4 text-sm text-white/80 mt-1">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    متصل
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    متوسط الاستجابة: &lt; 3 ثانية
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    4.8 تقيي��
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                تصدير المحادثة
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
          {/* Chat Area */}
          <div className="lg:col-span-3 flex flex-col">
            <Card className="flex-1 flex flex-col shadow-lg">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.sender === "assistant" && (
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-indigo-600" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>

                      {message.kpis && (
                        <div className="mt-4 space-y-2">
                          <div className="text-xs font-medium text-gray-600 mb-2">
                            مؤشرات الأداء ذات الصلة:
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {message.kpis.map((kpi, index) => (
                              <div
                                key={index}
                                className="p-2 bg-white border rounded-lg"
                              >
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-xs font-medium">
                                    {kpi.name}
                                  </span>
                                  {getTrendIcon(kpi.trend)}
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-lg font-bold text-indigo-600">
                                    {kpi.current}
                                    {kpi.unit}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    الهدف: {kpi.target}
                                    {kpi.unit}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {message.attachments && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {message.attachments.map((file, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="text-xs"
                            >
                              <Paperclip className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                              {file}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div
                        className={`text-xs mt-2 ${
                          message.sender === "user"
                            ? "text-indigo-100"
                            : "text-gray-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString("ar-SA", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>

                    {message.sender === "user" && (
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-indigo-600" />
                    </div>
                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="border-t border-gray-200 p-4">
                {selectedFile && (
                  <div className="mb-3 p-2 bg-indigo-50 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Paperclip className="h-4 w-4 text-indigo-600" />
                      <span className="text-sm text-indigo-700">
                        {selectedFile.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                      className="text-indigo-600 hover:bg-indigo-100"
                    >
                      إزالة
                    </Button>
                  </div>
                )}

                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="اسأل عن الأهداف الاستراتيجية أو مؤشرات الأداء..."
                      className="min-h-[50px] resize-none pr-16 rtl:pl-16 rtl:pr-4"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <div className="absolute left-2 rtl:right-2 rtl:left-auto bottom-2 flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Mic className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() && !selectedFile}
                    className="bg-indigo-600 hover:bg-indigo-700 px-6"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.doc,.docx,.pdf,.xlsx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Strategic Areas */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-700">
                  <Target className="h-5 w-5" />
                  المجالات الاستراتيجية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {strategicAreas.map((area, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-between h-auto p-3"
                    onClick={() =>
                      handleSuggestedQuestion(`أخبرني عن ${area.title}`)
                    }
                  >
                    <div className="flex items-center gap-2">
                      <area.icon className="h-4 w-4 text-indigo-600" />
                      <div className="text-right">
                        <div className="font-medium text-sm">{area.title}</div>
                        <div className="text-xs text-gray-500">{area.desc}</div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700"
                    >
                      {area.progress}
                    </Badge>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* KPI Dashboard */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <PieChart className="h-5 w-5" />
                  لوحة مؤشرات الأداء
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentKPIs.map((kpi, index) => (
                  <div
                    key={index}
                    className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() =>
                      handleSuggestedQuestion(`تحليل مؤشر ${kpi.name}`)
                    }
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{kpi.name}</span>
                      {getTrendIcon(kpi.trend)}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-indigo-600">
                        {kpi.current}
                        {kpi.unit}
                      </span>
                      <span className="text-xs text-gray-500">
                        الهدف: {kpi.target}
                        {kpi.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Questions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-cyan-700">
                  <HelpCircle className="h-5 w-5" />
                  أسئلة مقترحة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {suggestedQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start text-right text-sm h-auto p-2"
                    onClick={() => handleSuggestedQuestion(question)}
                  >
                    <MessageCircle className="h-3 w-3 ml-2 rtl:mr-2 rtl:ml-0 text-cyan-600" />
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Assistant Info */}
            <Card className="shadow-lg bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BarChart3 className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-indigo-900 mb-2">
                    مساعد التخطيط الاستراتيجي
                  </h3>
                  <p className="text-sm text-indigo-700 mb-4">
                    دليلك لفهم ومتابعة الأهداف والمبادرات الاستراتيجية
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-indigo-600">أهداف نشطة:</span>
                      <span className="font-medium">25</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-600">مشاريع مكتملة:</span>
                      <span className="font-medium text-green-600">78%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-indigo-600">آخر تحديث:</span>
                      <span className="font-medium">اليوم</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
