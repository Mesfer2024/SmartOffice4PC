import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Users,
  Send,
  ArrowLeft,
  Calendar,
  TrendingUp,
  Award,
  UserCheck,
  Bot,
  User,
  Sparkles,
  Clock,
  Upload,
  FileText,
  FolderOpen,
  CheckCircle,
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

export default function HRAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "أهلاً وسهلاً بك في مساعد الموارد البشرية الذكي. أنا هنا لمساعدتك في جميع شؤون الموظفين والإجراءات الإدارية. يمكنك أيضاً رفع الملفات والوثائق المتعلقة بالموارد البشرية.",
      sender: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setNewMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "شكراً لتواصلك معي. أقوم بمراجعة استفسارك المتعلق بالموارد البشرية وسأقدم لك الإجابة الشاملة.",
        sender: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileData = {
        id: Date.now() + i,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date(),
        category: getFileCategory(file.name),
        status: 'uploaded'
      };

      setUploadedFiles(prev => [...prev, fileData]);

      // إضافة رسالة تأكيد في المحادثة
      const uploadMessage: Message = {
        id: (Date.now() + i).toString(),
        content: `تم رفع الملف "${file.name}" بنجاح. سيتم معالجته وإضافته إلى قاعدة المعرفة الخاصة بالموارد البشرية.`,
        sender: "assistant",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, uploadMessage]);
    }
  };

  const getFileCategory = (filename: string) => {
    const name = filename.toLowerCase();
    if (name.includes('إجازة') || name.includes('leave')) return 'إجازات';
    if (name.includes('راتب') || name.includes('salary')) return 'رواتب';
    if (name.includes('توظيف') || name.includes('hire')) return 'توظيف';
    if (name.includes('تقييم') || name.includes('performance')) return 'تقييم الأداء';
    return 'عام';
  };

  const quickActions = [
    { icon: Calendar, label: "طلب إجازة", color: "bg-blue-500" },
    { icon: UserCheck, label: "التوظيف", color: "bg-green-500" },
    { icon: TrendingUp, label: "تقييم الأداء", color: "bg-purple-500" },
    { icon: Award, label: "الترقيات", color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50" dir="rtl">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link to="/digital-assistant">
                <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                  <ArrowLeft className="h-4 w-4 ml-2" />
                  العودة
                </Button>
              </Link>
              
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">مساعد الموارد البشرية</h1>
                  <p className="text-sm text-gray-600">خبير شؤون الموظفين والإدارة</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600 font-medium">متصل</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-6">

            {/* رفع الملفات */}
            <Card className="bg-white/60 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">رفع الوثائق</h3>

                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-12 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-0 rounded-xl mb-4"
                >
                  <Upload className="h-4 w-4 ml-2" />
                  رفع ملفات جديدة
                </Button>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">الملفات المرفوعة:</h4>
                    {uploadedFiles.slice(-3).map((file) => (
                      <div key={file.id} className="flex items-center space-x-2 space-x-reverse p-2 bg-green-50 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-900 truncate">{file.name}</p>
                          <p className="text-xs text-gray-500">{file.category}</p>
                        </div>
                      </div>
                    ))}
                    {uploadedFiles.length > 3 && (
                      <p className="text-xs text-gray-500 text-center">
                        و {uploadedFiles.length - 3} ملفات أخرى
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* الخدمات السريعة */}
            <Card className="bg-white/60 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">الخدمات السريعة</h3>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start h-12 border-gray-200 hover:border-gray-300 bg-white/50 hover:bg-white/80"
                      onClick={() => setNewMessage(action.label)}
                    >
                      <div className={`w-8 h-8 ${action.color} rounded-xl flex items-center justify-center ml-3`}>
                        <action.icon className="h-4 w-4 text-white" />
                      </div>
                      {action.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="bg-white/60 backdrop-blur-sm border-0 shadow-xl h-[600px] flex flex-col">
              
              {/* Messages */}
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="space-y-6">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-3xl p-4 ${
                          message.sender === "user"
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                            : "bg-white border border-gray-200 text-gray-900"
                        }`}
                      >
                        <div className="flex items-start space-x-3 space-x-reverse">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.sender === "user" 
                              ? "bg-white/20" 
                              : "bg-gradient-to-r from-blue-500 to-cyan-500"
                          }`}>
                            {message.sender === "user" ? (
                              <User className="h-4 w-4 text-white" />
                            ) : (
                              <Bot className="h-4 w-4 text-white" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <div className="flex items-center mt-2 text-xs opacity-70">
                              <Clock className="h-3 w-3 ml-1" />
                              {message.timestamp.toLocaleTimeString("ar-SA", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-end">
                      <div className="bg-white border border-gray-200 rounded-3xl p-4 max-w-[80%]">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                            <Bot className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-6 border-t border-gray-100 bg-white/50">
                <div className="flex space-x-4 space-x-reverse">
                  <div className="flex-1">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="اطرح سؤالك حول شؤون الموظفين هنا..."
                      className="min-h-[50px] resize-none border-gray-200 bg-white/70 focus:bg-white rounded-2xl"
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim() || isTyping}
                    className="h-[50px] px-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 border-0 rounded-2xl shadow-lg"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Sparkles className="h-4 w-4" />
                    <span>مدعوم بالذكاء الاصطناعي المتقدم</span>
                  </div>
                  <span>اضغط Enter للإرسال</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
