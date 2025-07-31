import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  Send,
  Upload,
  Mic,
  Bot,
  User,
  Clock,
  CheckCircle,
  ArrowLeft,
  Lock,
  AlertTriangle,
  Eye,
  Wifi,
  FileX,
  Zap,
  Settings,
  Star,
  Download,
  Copy,
  Paperclip,
  MessageCircle,
  HelpCircle,
  BookOpen,
  Key,
  UserX,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
  attachments?: string[];
}

export default function CybersecurityAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "مرحباً بك! أنا مساعدك في الأمن السيبراني. يمكنني مساعدتك في حماية بياناتك وأنظمتك من التهديدات الرقمية، وتقديم النصائح الأمنية وأفضل الممارسات. كيف يمكنني مساعدتك في تعزيز أمانك الرقمي اليوم؟",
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
    "كيف أنشئ كلمة مرور قوية؟",
    "ما هي علامات رسائل التصيد؟",
    "كيف أبلغ عن حادث أمني؟",
    "طرق حماية الأجهزة المحمولة",
    "ما هو VPN وكيف أستخدمه؟",
    "كيف أحمي نفسي من البرامج الضارة؟",
    "أفضل ممارسات الأمان في العمل",
    "كيف أتعامل مع هجمات Ransomware؟",
  ];

  const securityTopics = [
    {
      icon: Key,
      title: "كلمات المرور",
      desc: "إنشاء وإدارة كلمات مرور قوية",
    },
    { icon: AlertTriangle, title: "التصيد", desc: "التعرف على رسائل التصيد" },
    {
      icon: FileX,
      title: "البرامج الضارة",
      desc: "الحماية من الفيروسات والبرامج الخبيثة",
    },
    { icon: Wifi, title: "أمان الشبكات", desc: "حماية الاتصالات والشبكات" },
    { icon: Eye, title: "الخصوصية", desc: "حماية البيانات الشخصية" },
    { icon: Lock, title: "التشفير", desc: "تأمين المعلومات الحساسة" },
    {
      icon: UserX,
      title: "الهندسة الاجتماعية",
      desc: "التعامل مع محاولات الخداع",
    },
    {
      icon: Zap,
      title: "الحوادث الأمنية",
      desc: "الإبلاغ والاستجابة للتهديدات",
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

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
      attachments: selectedFile ? [selectedFile.name] : undefined,
    };

    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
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
          messages: currentMessages.map(msg => ({ role: msg.sender, content: msg.content })),
          assistantId: "cybersecurity"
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 text-white py-6 sticky top-0 z-10 shadow-lg">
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
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">مساعد الأمن السيبراني</h1>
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
                    4.8 تقييم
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
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-red-600" />
                      </div>
                    )}

                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "bg-red-600 text-white"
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
                            ? "text-red-100"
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
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-red-600" />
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
                  <div className="mb-3 p-2 bg-red-50 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Paperclip className="h-4 w-4 text-red-600" />
                      <span className="text-sm text-red-700">
                        {selectedFile.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                      className="text-red-600 hover:bg-red-100"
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
                      placeholder="اكتب سؤالك عن الأمن السيبراني هنا..."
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
                    className="bg-red-600 hover:bg-red-700 px-6"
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
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <BookOpen className="h-5 w-5" />
                  المواضيع الأمنية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {securityTopics.map((topic, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start h-auto p-3 text-right"
                    onClick={() =>
                      handleSuggestedQuestion(`أخبرني عن ${topic.title}`)
                    }
                  >
                    <topic.icon className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0 text-red-600" />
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
                <CardTitle className="flex items-center gap-2 text-orange-700">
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
                    <MessageCircle className="h-3 w-3 ml-2 rtl:mr-2 rtl:ml-0 text-orange-600" />
                    {question}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Assistant Info */}
            <Card className="shadow-lg bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="font-semibold text-red-900 mb-2">
                    مساعد الأمن السيبراني
                  </h3>
                  <p className="text-sm text-red-700 mb-4">
                    خبير في حماية البيانات والأنظمة من التهديدات الرقمية
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-red-600">التهديدات المحجوبة:</span>
                      <span className="font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-600">معدل الحماية:</span>
                      <span className="font-medium text-green-600">99.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-red-600">آخر تحديث:</span>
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
