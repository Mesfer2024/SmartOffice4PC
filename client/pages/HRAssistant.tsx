import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Users,
  Send,
  Upload,
  Mic,
  Bot,
  User,
  Clock,
  CheckCircle,
  ArrowLeft,
  FileText,
  Calendar,
  TrendingUp,
  Award,
  GraduationCap,
  AlertCircle,
  Shield,
  UserCheck,
  Settings,
  Star,
  Download,
  Copy,
  Paperclip,
  MessageCircle,
  HelpCircle,
  BookOpen,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  attachments?: string[];
}

export default function HRAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "مرحباً بك! أنا مساعدك في الموارد البشرية. يمكنني مساعدتك في جميع استفساراتك المتعلقة بشؤون الموظفين، بدءاً من الانتدابات والإجازات وصولاً إلى البدلات والترقيات. كيف يمكنني مساعدتك اليوم؟",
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
    "كيف أقدم طلب إجازة؟",
    "ما هي وثائق التعيين المطلوبة؟",
    "شروط الانتداب الداخلي",
    "البدلات والمكافآت المستحقة",
    "كيف أحدث بياناتي الشخصية؟",
    "إجراءات تقييم الأداء",
    "برامج التدريب المتاحة",
    "سياسة العمل المرن",
  ];

  const hrTopics = [
    {
      icon: UserCheck,
      title: "شؤون الموظفين",
      desc: "البيانات والمعلومات الشخصية",
    },
    { icon: Calendar, title: "الإجازات", desc: "أنواع الإجازات وإجراءاتها" },
    {
      icon: TrendingUp,
      title: "الترقيات",
      desc: "معايير الترقية والمسار الوظيفي",
    },
    { icon: Award, title: "البدلات", desc: "المكافآت والحوافز المالية" },
    { icon: GraduationCap, title: "التدريب", desc: "برامج التطوير المهني" },
    { icon: AlertCircle, title: "المخالفات", desc: "الإجراءات التأديبية" },
    { icon: Shield, title: "الأمان الوظيفي", desc: "بيئة العمل الآمنة" },
    {
      icon: FileText,
      title: "انتهاء الخدمة",
      desc: "إجراءات الاستقالة والتقاعد",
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

    // ✅ *** الخطوة الأولى: تحديث الواجهة فورًا ***
    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");
    setSelectedFile(null);
    setIsTyping(true);

    // ✅ *** الخطوة الثانية: بناء السجل الصحيح للإرسال ***
    // نستخدم 'prev' من setMessages لضمان الحصول على أحدث قائمة رسائل
    const messagesToSend = [...messages, newMessage]; 

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // ✅ *** الخطوة الثالثة: إرسال السجل الصحيح ***
          messages: messagesToSend.map(msg => ({ 
            role: msg.sender === 'user' ? 'user' : 'assistant', // ضمان أن الدور هو "user" أو "assistant"
            content: msg.content 
          })),
          assistantId: "hr"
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

      // ✅ *** الخطوة الرابعة: تحديث الواجهة برد المساعد ***
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error("فشل طلب المحادثة:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "عذراً، حدث خطأ أثناء الاتصال بالمساعد الرقمي.",
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-6 sticky top-0 z-10 shadow-lg">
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
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">مساعد الموارد البشرية</h1>
                <div className="flex items-center gap-4 text-sm text-white/80 mt-1">
                  <div className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    متصل
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    متوسط الاستجابة: &lt; 2 ثانية
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    4.9 تقييم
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
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-blue-600" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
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
                            ? "text-blue-100"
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
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-blue-600" />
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
                  <div className="mb-3 p-2 bg-blue-50 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Paperclip className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-blue-700">
                        {selectedFile.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                      className="text-blue-600 hover:bg-blue-100"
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
                      placeholder="اكتب سؤالك هنا..."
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
                    className="bg-blue-600 hover:bg-blue-700 px-6"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.doc,.docx,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Topics */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <BookOpen className="h-5 w-5" />
                  المواضيع السريعة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {hrTopics.map((topic, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start h-auto p-3 text-right"
                    onClick={() =>
                      handleSuggestedQuestion(`أخبرني عن ${topic.title}`)
                    }
                  >
                    <topic.icon className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0 text-blue-600" />
                    <div>
                      <div className="font-medium text-sm">{topic.title}</div>
                      <div className="text-xs text-gray-500">{topic.desc}</div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Questions */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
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
                    <MessageCircle className="h-3 w-3 ml-2 rtl:mr-2 rtl:ml-0 text-green-600" />
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Assistant Info */}
            <Card className="shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-blue-900 mb-2">
                    مساعد الموارد البشرية
                  </h3>
                  <p className="text-sm text-blue-700 mb-4">
                    متخصص في جميع سياسات وإجراءات الموارد البشرية
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-blue-600">المحادثات اليوم:</span>
                      <span className="font-medium">127</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-600">معدل الحل:</span>
                      <span className="font-medium text-green-600">94%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-600">آخر تحديث:</span>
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
