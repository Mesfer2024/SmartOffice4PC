import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  HeadphonesIcon,
  Send,
  Upload,
  Mic,
  Bot,
  User,
  Clock,
  CheckCircle,
  ArrowLeft,
  Wifi,
  Monitor,
  Printer,
  Smartphone,
  HardDrive,
  Settings,
  Star,
  Download,
  Paperclip,
  MessageCircle,
  HelpCircle,
  Wrench,
  RefreshCw,
  Key,
  Shield,
  AlertTriangle,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  attachments?: string[];
  severity?: "low" | "medium" | "high" | "critical";
}

export default function TechSupportAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "مرحباً بك في الدعم الفني! أنا هنا لمساعدتك في حل جميع المشاكل التقنية واستكشاف الأخطاء في أنظمة المكتب. سواء كانت مشاكل في الشبكة، البرامج، الأجهزة، أو إدارة الحسابات، يمكنني توجيهك خطوة بخطوة. ما هي المشكلة التي تواجهها؟",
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
    "لا يمكنني الاتصال بالـ WiFi",
    "الطابعة لا تعمل",
    "نسيت كلمة مرور الحساب",
    "الحاسوب بطيء جداً",
    "برنامج Office لا يفتح",
    "مشكلة في البريد الإلكتروني",
    "كيف أثبت برنامج جديد؟",
    "مشاكل في مشاركة الملفات",
  ];

  const techCategories = [
    {
      icon: Wifi,
      title: "مشاكل الشبكة",
      desc: "WiFi، إنترنت، اتصالات",
      issues: "156",
    },
    {
      icon: Monitor,
      title: "مشاكل الأجهزة",
      desc: "حاسوب، شاشة، كيبورد",
      issues: "89",
    },
    {
      icon: Printer,
      title: "مشاكل الطابعات",
      desc: "طباعة، سكانر، حبر",
      issues: "67",
    },
    {
      icon: Smartphone,
      title: "الأجهزة المحمولة",
      desc: "هواتف، تابلت، تطبيقات",
      issues: "43",
    },
    {
      icon: HardDrive,
      title: "مشاكل التخزين",
      desc: "قرص صلب، ذاكرة، نسخ احتياطية",
      issues: "34",
    },
    {
      icon: Key,
      title: "إدارة الحسابات",
      desc: "كلمات مرور، تسجيل دخول",
      issues: "78",
    },
    {
      icon: RefreshCw,
      title: "تحديثات النظام",
      desc: "ويندوز، برامج، تطبيقات",
      issues: "52",
    },
    {
      icon: Shield,
      title: "مشاكل الأمان",
      desc: "فيروسات، حماية، جدار نار",
      issues: "29",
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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // ✅ الخطوة 3: أرسل نفس القائمة الكاملة إلى الخادم.
          messages: newMessagesArray.map((msg) => ({
            role: msg.sender,
            content: msg.content,
          })),
          assistantId: "tech-support",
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
      };

      // ✅ الخطوة 4: أضف رد المساعد إلى قائمة الرسائل.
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

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case "critical":
        return "text-red-600";
      case "high":
        return "text-orange-600";
      case "medium":
        return "text-yellow-600";
      default:
        return "text-green-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white py-6 sticky top-0 z-10 shadow-lg">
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
                <HeadphonesIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">مساعد الدعم الفني</h1>
                <div className="flex items-center gap-4 text-sm text-white/80 mt-1">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    متصل
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    متوسط الاستجابة: &lt; 5 ثانية
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    4.6 تقييم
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
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-purple-600" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-purple-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {message.severity && message.sender === "assistant" && (
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle
                            className={`h-4 w-4 ${getSeverityColor(message.severity)}`}
                          />
                          <span
                            className={`text-xs font-medium ${getSeverityColor(message.severity)}`}
                          >
                            أولوية:{" "}
                            {message.severity === "critical"
                              ? "عاجل جداً"
                              : message.severity === "high"
                                ? "عاجل"
                                : message.severity === "medium"
                                  ? "متوسط"
                                  : "منخفض"}
                          </span>
                        </div>
                      )}

                      <div className="whitespace-pre-wrap text-sm leading-relaxed">
                        {message.content}
                      </div>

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
                            ? "text-purple-100"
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
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-purple-600" />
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
                  <div className="mb-3 p-2 bg-purple-50 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Paperclip className="h-4 w-4 text-purple-600" />
                      <span className="text-sm text-purple-700">
                        {selectedFile.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                      className="text-purple-600 hover:bg-purple-100"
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
                      placeholder="صف مشكلتك التقنية بالتفصيل..."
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
                    className="bg-purple-600 hover:bg-purple-700 px-6"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.doc,.docx,.pdf,.jpg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Tech Categories */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700">
                  <Wrench className="h-5 w-5" />
                  فئات المشاكل التقنية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {techCategories.map((category, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-between h-auto p-3"
                    onClick={() =>
                      handleSuggestedQuestion(`مشكلة في ${category.title}`)
                    }
                  >
                    <div className="flex items-center gap-2">
                      <category.icon className="h-4 w-4 text-purple-600" />
                      <div className="text-right">
                        <div className="font-medium text-sm">
                          {category.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {category.desc}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.issues}
                    </Badge>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Questions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-700">
                  <HelpCircle className="h-5 w-5" />
                  أسئلة شائعة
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
                    <MessageCircle className="h-3 w-3 ml-2 rtl:mr-2 rtl:ml-0 text-indigo-600" />
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Assistant Info */}
            <Card className="shadow-lg bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <HeadphonesIcon className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-purple-900 mb-2">
                    مساعد الدعم الفني
                  </h3>
                  <p className="text-sm text-purple-700 mb-4">
                    حل جميع مشاكلك التقنية خطوة بخطوة
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-purple-600">مشاكل محلولة:</span>
                      <span className="font-medium">1,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-600">معدل الحل:</span>
                      <span className="font-medium text-green-600">92%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-600">متوسط وقت الحل:</span>
                      <span className="font-medium">8 دقائق</span>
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

