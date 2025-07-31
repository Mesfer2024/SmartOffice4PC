import React, { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  Send,
  X,
  Minimize2,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Briefcase,
  Building,
  MapPin,
  DollarSign,
  Award,
  TrendingUp,
  Search,
  Download,
  Upload,
  Shield,
  Phone,
  Mail,
  Bot,
  Sparkles,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: "text" | "quick_reply" | "form" | "status" | "file";
  options?: string[];
  metadata?: any;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ElementType;
  category: string;
}

const quickActions: QuickAction[] = [
  { id: "vacation", label: "طلب إجازة", icon: Calendar, category: "leaves" },
  {
    id: "assignment",
    label: "طلب انتداب",
    icon: MapPin,
    category: "assignments",
  },
  {
    id: "salary",
    label: "استعلام راتب",
    icon: DollarSign,
    category: "payroll",
  },
  {
    id: "attendance",
    label: "سجل الحضور",
    icon: Clock,
    category: "attendance",
  },
  {
    id: "certificate",
    label: "شهادة عمل",
    icon: FileText,
    category: "documents",
  },
  {
    id: "performance",
    label: "تقييم الأداء",
    icon: Award,
    category: "performance",
  },
  {
    id: "training",
    label: "برامج التدريب",
    icon: TrendingUp,
    category: "training",
  },
  {
    id: "benefits",
    label: "المزايا الوظيفية",
    icon: Shield,
    category: "benefits",
  },
];

const hrResponses = {
  vacation: {
    initial: "أهلاً بك! لمساعدتك في طلب الإجازة، أحتاج بعض المعلومات:",
    form: ["نوع الإجازة", "تاريخ البداية", "تاريخ النهاية", "سبب الإجازة"],
    confirmation:
      "تم استلام طلب الإجازة بنجاح ✅\n📋 رقم الطلب: VAC-2024-001\n⏱️ حالة الطلب: قيد المراجعة\n📧 ستصلك رسالة تأكيد على البريد الإ��كتروني\n\n⚡ معلومة مفيدة: متوسط وقت الموافقة 2-3 أيام عمل",
  },
  assignment: {
    initial: "سأساعدك في طلب الانتداب. الرجاء تقديم التفاصيل التالية:",
    form: ["وجهة الانتداب", "مدة الانتداب", "تاريخ البداية", "مبرر الانتداب"],
    confirmation:
      "تم تسجيل طلب الانتداب بنجاح ✅\n📋 رقم الطلب: ASG-2024-002\n⏱️ حالة الطلب: في انتظار موافقة المدير المباشر\n📄 المستندات المطلوبة: سيتم إرسالها عبر البريد\n\n💡 نصيحة: تأكد من تحديث عنوانك لضمان وصول المراسلات",
  },
  salary: {
    initial: "📊 معلومات الراتب لشهر ديسمبر 2024:",
    details:
      "���� الراتب الأساسي: 15,000 ريال\n🎁 البدلات: 3,500 ريال\n📈 الحوافز: 2,000 ريال\n➖ الخصومات: 1,200 ريال\n💵 صافي الراتب: 19,300 ريال\n\n📅 موعد الصرف: 27 ديسمبر 2024\n🏦 حساب الإيداع: ***4567\n\n📥 هل تريد تحميل مفردات الراتب؟",
  },
  attendance: {
    initial: "📅 سجل الحضور لهذا الشهر:",
    details:
      "✅ أيام الحضور: 22 يوم\n⏰ متوسط وقت الوصول: 7:45 ص\n🚪 متوسط وقت المغادرة: 4:15 م\n⏱️ إجمالي ساعات العمل: 176 ساعة\n📊 معدل الالتزام: 98%\n\n🟢 حالة ممتازة! مواظب على المواعيد 👏\n\n📱 استخدم تطبيق الجوال لتسجيل الحضور بسهولة",
  },
  certificate: {
    initial: "سأساعدك في الحصول على شهادة العمل. اختر النوع المطلوب:",
    options: [
      "شهادة عمل عامة",
      "شهادة براتب",
      "شهادة لغرض القرض",
      "شهادة لغرض السفر",
    ],
    processing:
      "تم تجهيز شهادة العمل ✅\n📄 النوع: شهادة عمل عامة\n🔐 رقم المرجع: CRT-2024-003\n📅 تاريخ الإصدار: اليوم\n✅ الحالة: جاهزة للتحميل\n\n📥 يمكنك تحميل الشهادة من الرابط أدناه أو من حسابك في البوابة",
  },
  performance: {
    initial: "📈 تقرير تقييم الأداء السنوي:",
    details:
      "🏆 التقييم العام: ممتاز (4.8/5)\n📊 نقاط القوة:\n• التزام عالي بالمواعيد\n• جودة العمل المنجز\n• التعاون مع الفريق\n• المبادرة والإبداع\n\n🎯 مجالات التطوير:\n• مهارات القيادة\n• التحليل المتقدم للبيانات\n\n📚 برامج التطوير المقترحة:\n• دورة القيادة الإدارية\n• شهادة في تحليل البيانات\n\n💡 موعد المراجعة القادم: مارس 2025",
  },
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "👋 أهلاً وسهلاً بك في مسا��د الموارد البشرية الذكي!\n\n🤖 أنا هنا لمساعدتك في جميع احتياجاتك الإدارية والوظيفية. يمكنني مساعدتك في:\n\n📅 طلبات الإجازات والانتدابات\n💰 استعلامات الرواتب والمزايا\n📊 تقارير الحضور والأداء\n📄 الشهادات والوثائق\n🎓 برامج التدريب والتطوير\n\nما الذي يمكنني مساعدتك فيه اليوم؟",
      isUser: false,
      timestamp: new Date(),
      type: "text",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (
    text: string,
    isUser: boolean,
    type?: string,
    options?: string[],
    metadata?: any,
  ) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser,
      timestamp: new Date(),
      type: type as any,
      options,
      metadata,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const simulateTyping = (callback: () => void, delay: number = 1500) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const handleQuickAction = (actionId: string) => {
    const action = quickActions.find((a) => a.id === actionId);
    if (!action) return;

    addMessage(action.label, true);
    setCurrentCategory(actionId);

    simulateTyping(() => {
      const response = hrResponses[actionId as keyof typeof hrResponses];

      switch (actionId) {
        case "vacation":
        case "assignment":
          addMessage(response.initial, false);
          setTimeout(() => {
            addMessage(
              "📝 استخدم النموذج التفاعلي أدناه لإدخال البيانات:",
              false,
              "form",
              response.form,
            );
          }, 1000);
          break;

        case "salary":
          addMessage(response.initial, false);
          setTimeout(() => {
            addMessage(response.details, false);
          }, 1000);
          break;

        case "attendance":
          addMessage(response.initial, false);
          setTimeout(() => {
            addMessage(response.details, false);
          }, 1000);
          break;

        case "certificate":
          addMessage(response.initial, false);
          setTimeout(() => {
            addMessage(
              "اختر نوع الشهادة:",
              false,
              "quick_reply",
              response.options,
            );
          }, 1000);
          break;

        case "performance":
          addMessage(response.initial, false);
          setTimeout(() => {
            addMessage(response.details, false);
          }, 1500);
          break;

        default:
          addMessage("سأقوم بمساعدتك في هذا الطلب. الرجاء الانتظار...", false);
      }
    });
  };

  const handleOptionSelect = (option: string) => {
    addMessage(option, true);

    simulateTyping(() => {
      if (currentCategory === "certificate") {
        const response = hrResponses.certificate;
        addMessage(response.processing, false);
      }
    });
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    addMessage(inputValue, true);
    const userInput = inputValue.toLowerCase();
    setInputValue("");

    // AI-powered response simulation
    simulateTyping(() => {
      let response = "";

      if (userInput.includes("إجازة") || userInput.includes("اجازة")) {
        response =
          "فهمت أنك تريد استعلام عن الإجازات. 📅\n\nلديك الخيارات التالية:\n• رصيد الإجازات المتبقية: 18 يوم\n• طلب إجازة جديدة\n• استعلام عن طلبات سابقة\n\nما الذي تحتاجه بالتحديد؟";
      } else if (userInput.includes("راتب") || userInput.includes("مرتب")) {
        response =
          "بخصوص استعلام الراتب 💰\n\nيمكنني مساعدتك في:\n• عرض تفاصيل آخر راتب\n• تحميل مفردات الراتب\n• استعلام عن التحويلات\n• حساب الإضافات والخصومات\n\nأي خدمة تحتاجها؟";
      } else if (userInput.includes("حضور") || userInput.includes("غياب")) {
        response =
          "بخصوص الحضور والانصراف ⏰\n\nتقريرك لهذا الشهر:\n• أيام الحضور: 20/22 يوم\n• متوسط وقت الوصول: 7:50 ص\n• ساعات إضافية: 8 ساعات\n• حالة الالتزام: ممتازة\n\nهل تريد تفاصيل أكثر؟";
      } else if (userInput.includes("شهادة") || userInput.includes("وثيقة")) {
        response =
          "بخصوص الشهادات والوثائق 📄\n\nيمكنني إصدار:\n• شهادة عمل عامة\n• شهادة براتب\n• شهادة لغرض القرض\n• إفادة خبرة\n• تعريف للسفارة\n\nأي شهادة تحتاجها؟";
      } else if (userInput.includes("تدريب") || userInput.includes("دورة")) {
        response =
          "برامج التدريب والتطوير 🎓\n\nالبرامج المت��حة هذا الشهر:\n• القيادة الإدارية (16-18 يناير)\n• إدارة المشاريع (23-25 يناير)\n• التحول الرقمي (30 يناير - 1 فبراير)\n• خدمة العملاء (6-8 فبراير)\n\nهل تريد التسجيل في أي برنامج؟";
      } else if (userInput.includes("شكرا") || userInput.includes("شكراً")) {
        response =
          "العفو! 😊 أنا هنا دائماً لمساعدتك.\n\nإذا احتجت أي مساعدة أخرى، لا تتردد في سؤالي. أتمنى لك يوماً سعيداً! 🌟";
      } else if (userInput.includes("مساعدة") || userInput.includes("help")) {
        response =
          "بالطبع! يسعدني مساعدتك 🤗\n\nيمكنني مساعدتك في:\n\n📅 الإجازات والانتدابات\n💰 الرواتب والمزايا\n⏰ الحضور والانصراف\n📄 الشهادات والوثائق\n🎓 التدريب والتطوير\n📊 تقييم الأداء\n🏥 التأمين الطبي\n📞 معلومات الاتصال\n\nاختر ما تحتاجه أو اكتب سؤالك مباشرة!";
      } else {
        response =
          "أفهم استفسارك وأقدر ثقتك بي 🤖\n\nدعني أبحث في قاعدة البيانات للحصول على أفضل إجابة لك...\n\nيمكنك أيضاً استخدام الأزرار السريعة أدناه للوصول المباشر للخدمات الشائعة، أو اتصل بقسم الموارد البشرية على: 📞 920003344";
      }

      addMessage(response, false);
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderMessage = (message: Message) => {
    if (message.type === "quick_reply" && message.options) {
      return (
        <div className="space-y-2">
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            {message.text}
          </div>
          <div className="flex flex-wrap gap-2">
            {message.options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleOptionSelect(option)}
                className="text-xs h-8 bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700"
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      );
    }

    if (message.type === "form" && message.options) {
      return (
        <div className="space-y-2">
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
            {message.text}
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg space-y-2">
            {message.options.map((field, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 rtl:space-x-reverse"
              >
                <FileText className="h-4 w-4 text-blue-500" />
                <span className="text-sm">{field}</span>
              </div>
            ))}
            <Button
              size="sm"
              className="w-full mt-3 bg-green-600 hover:bg-green-700"
              onClick={() => {
                const response =
                  currentCategory === "vacation"
                    ? hrResponses.vacation.confirmation
                    : hrResponses.assignment.confirmation;
                simulateTyping(() => addMessage(response, false));
              }}
            >
              📋 ملء النموذج التفاعلي
            </Button>
          </div>
        </div>
      );
    }

    return <div className="whitespace-pre-line">{message.text}</div>;
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-50">
          <Button
            onClick={() => setIsOpen(true)}
            className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 shadow-xl hover:shadow-2xl transition-all duration-300 p-0 relative group animate-pulse"
            size="lg"
          >
            <div className="relative">
              <MessageCircle className="h-7 w-7 text-white" />
              <Sparkles className="h-4 w-4 text-yellow-300 absolute -top-1 -right-1 animate-bounce" />
            </div>

            {/* Enhanced label */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-sm px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Bot className="h-4 w-4" />
                <span>مساعد الموارد البشرية</span>
              </div>
              <div className="text-xs text-gray-300 mt-1">متاح 24/7 لخدمتك</div>
              {/* Arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </Button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={cn(
            "fixed bottom-6 left-6 z-50 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 transition-all duration-300",
            isMinimized ? "h-16 w-96" : "h-[600px] w-96 md:w-[420px]",
          )}
        >
          {/* Enhanced Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-t-2xl">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="relative">
                <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">
                  مساعد الموارد البشرية
                </h3>
                <p className="text-blue-100 text-xs">
                  متاح الآن • يستجيب خلال ثوانٍ
                </p>
              </div>
            </div>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 p-2 h-9 w-9 rounded-full"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-2 h-9 w-9 rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-start space-x-2 rtl:space-x-reverse",
                      message.isUser ? "justify-end" : "justify-start",
                    )}
                  >
                    {!message.isUser && (
                      <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}

                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl p-4 text-sm shadow-md",
                        message.isUser
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700",
                      )}
                      dir="auto"
                    >
                      {renderMessage(message)}
                      <div
                        className={cn(
                          "text-xs mt-2 opacity-70",
                          message.isUser ? "text-blue-100" : "text-gray-500",
                        )}
                      >
                        {message.timestamp.toLocaleTimeString("ar-SA", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>

                    {message.isUser && (
                      <div className="flex-shrink-0 h-8 w-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start space-x-2 rtl:space-x-reverse justify-start">
                    <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 shadow-md">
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

              {/* Quick Actions */}
              <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                <div className="mb-3">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-medium">
                    ⚡ خدمات سريعة:
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {quickActions.slice(0, 8).map((action) => (
                      <button
                        key={action.id}
                        onClick={() => handleQuickAction(action.id)}
                        className="flex flex-col items-center space-y-1 p-2 rounded-lg bg-white dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 transition-colors group"
                      >
                        <action.icon className="h-4 w-4 text-blue-600 group-hover:text-blue-700" />
                        <span className="text-xs text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 text-center leading-tight">
                          {action.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                <div className="flex space-x-2 rtl:space-x-reverse">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="اكتب سؤالك أو طلبك هنا..."
                    className="flex-1 rounded-xl border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 bg-gray-50 dark:bg-gray-800"
                    dir="auto"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl px-4 h-10 shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-1 rtl:space-x-reverse">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span>متصل • محمي بالتشفير</span>
                  </div>
                  <div className="flex items-center space-x-1 rtl:space-x-reverse">
                    <Clock className="h-3 w-3" />
                    <span>استجابة فورية</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
