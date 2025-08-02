import React, { useState, useRef, useEffect } from 'react';
import {
  Send, Mic, Paperclip, MoreVertical, Search, X, Copy, Download,
  MessageSquare, Users, Shield, FileText, Wrench, BarChart3, Globe,
  Settings, History, Filter, Archive, Star, ChevronRight, ChevronDown,
  Bot, Sparkles, Clock, User, BookOpen, HelpCircle, RefreshCw,
  Upload, Trash2, Eye, Edit, Play, Pause, Volume2, VolumeX
} from 'lucide-react';

interface Assistant {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  gradient: string;
  description: string;
  categories: string[];
  isActive: boolean;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  assistantId?: string;
  timestamp: Date;
  source?: 'internal' | 'general' | 'rag';
  sourceDocument?: string;
  isTyping?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  assistantId: string;
  lastMessage: string;
  timestamp: Date;
  messageCount: number;
}

export default function UnifiedDigitalAssistant() {
  const [activeAssistant, setActiveAssistant] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const assistants: Assistant[] = [
    {
      id: 'hr',
      name: 'مساعد الموارد البشرية',
      shortName: 'الموارد البشرية',
      icon: 'Users',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'شؤون الموظفين والإجازات والترقيات',
      categories: ['الإجازات', 'الترقيات', 'الانتدابات', 'التدريب', 'الرواتب', 'التقييمات'],
      isActive: true
    },
    {
      id: 'cybersecurity',
      name: 'مساعد الأمن السيبراني',
      shortName: 'الأمن السيبراني',
      icon: 'Shield',
      color: 'red',
      gradient: 'from-red-500 to-pink-500',
      description: 'الحماية والأمان والتهديدات السيبرانية',
      categories: ['الحماية', 'التهديدات', 'السياسات', 'التدقيق', 'الاستجابة', 'التوعية'],
      isActive: true
    },
    {
      id: 'regulations',
      name: 'مساعد التعاميم والتعليمات',
      shortName: 'التعاميم واللوائح',
      icon: 'FileText',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      description: 'اللوائح والتعاميم والقوانين التنظيمية',
      categories: ['التعاميم', 'اللوائح', 'القوانين', 'الإجراءات', 'التحديثات', 'التفسيرات'],
      isActive: true
    },
    {
      id: 'tech-support',
      name: 'مس��عد الدعم الفني',
      shortName: 'الدعم الفني',
      icon: 'Wrench',
      color: 'purple',
      gradient: 'from-purple-500 to-violet-500',
      description: 'الصيانة والدعم التقني',
      categories: ['الأعطال', 'الصيانة', 'التحديثات', 'التركيب', 'التدريب', 'الضمان'],
      isActive: true
    },
    {
      id: 'strategic-planning',
      name: 'مساعد التخطيط الاستراتيجي',
      shortName: 'التخطيط',
      icon: 'BarChart3',
      color: 'indigo',
      gradient: 'from-indigo-500 to-blue-500',
      description: 'التخطيط والاستراتيجية والتطوير',
      categories: ['الخطط', 'الاستراتيجيات', 'المؤشرات', 'التقييم', 'التطوير', 'المتابعة'],
      isActive: true
    },
    {
      id: 'legal',
      name: 'مساعد الإدارة القانونية',
      shortName: 'الشؤون القانونية',
      icon: 'BookOpen',
      color: 'amber',
      gradient: 'from-amber-500 to-orange-500',
      description: 'الشؤون القانونية والعقود',
      categories: ['العقود', 'القضايا', 'الاستشارات', 'التوكيلات', 'التحكيم', 'المرافعات'],
      isActive: true
    },
    {
      id: 'international',
      name: 'مساعد التعاون الدولي',
      shortName: 'التعاون الدولي',
      icon: 'Globe',
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-500',
      description: 'العلاقات الخارجية والتعاون الدولي',
      categories: ['الاتفاقيات', 'البروتوكولات', 'الزيارات', 'المؤتمرات', 'التبادل', 'الشراكات'],
      isActive: true
    },
    {
      id: 'specifications',
      name: 'مساعد المواصفات الفنية',
      shortName: 'المواصفات الفنية',
      icon: 'Settings',
      color: 'slate',
      gradient: 'from-slate-500 to-gray-500',
      description: 'إعداد المواصفات الفنية والمعايير',
      categories: ['المواصفات', 'المعايير', 'الاختبارات', 'الجودة', 'المراجعة', 'الاعتماد'],
      isActive: true
    }
  ];

  const iconMap = {
    Users,
    Shield,
    FileText,
    Wrench,
    BarChart3,
    BookOpen,
    Globe,
    Settings
  };

  const welcomeMessages = {
    hr: "مرحباً! أنا مساعدك للموارد البشرية. يمكنني مساعدتك في شؤون الموظفين، الإجازات، الترقيات وكل ما يتعلق بالموارد البشرية.",
    cybersecurity: "أهلاً بك! أنا مساعد الأمن السيبراني. أساعدك في كل ما يتعلق بالحماية الرقمية والأمان السيبراني.",
    regulations: "مرحباً! أنا مساعدك للتعاميم واللوائح. يمكنني إرشادك إلى القوانين والتعليمات المناسبة.",
    'tech-support': "أهلاً وسهلاً! أنا مساعد الدعم الفني. أقدم لك المساعدة في المشاكل التقنية والصيانة.",
    'strategic-planning': "مرحباً بك! أنا مساعد التخطيط الاستراتيجي. أساعدك في وضع الخطط والاستراتيجيات.",
    legal: "أهلاً بك! أنا مساعد الشؤون القانونية. أقدم المشورة القانونية والمساعدة في العقود.",
    international: "مرحباً! أنا مساعد التعاون الدولي. أساعدك في العلاقات الخارجية والشراكات الدولية.",
    specifications: "أهلاً وسهلاً! أنا مساعد المواصفات الفنية. أساعدك في إعداد المعايير والمواصفات الفنية."
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getIconComponent = (iconName: string) => {
    return iconMap[iconName as keyof typeof iconMap] || MessageSquare;
  };

  const handleAssistantSelect = (assistantId: string) => {
    if (activeAssistant !== assistantId) {
      setActiveAssistant(assistantId);
      
      // Clear current messages and show welcome message
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        content: welcomeMessages[assistantId as keyof typeof welcomeMessages] || "مرحباً! كيف يمكنني مساعدتك؟",
        sender: 'assistant',
        assistantId,
        timestamp: new Date(),
        source: 'general'
      };
      
      setMessages([welcomeMessage]);
      setExpandedCategories([]);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !activeAssistant) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `شكراً لك على سؤالك. هذه إجابة تجريبية من ${assistants.find(a => a.id === activeAssistant)?.shortName}. في النظام الحقيقي، سيتم البحث في قاعدة المعرفة المخصصة أولاً، ثم الاعتماد على المصادر العامة إذا لزم الأمر.`,
        sender: 'assistant',
        assistantId: activeAssistant,
        timestamp: new Date(),
        source: 'rag',
        sourceDocument: 'دليل الموظفين - القسم 3.2'
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleQuickQuery = (category: string) => {
    if (!activeAssistant) return;
    
    setInputMessage(`أريد معلومات حول ${category}`);
  };

  const clearChat = () => {
    setMessages([]);
    if (activeAssistant) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        content: welcomeMessages[activeAssistant as keyof typeof welcomeMessages] || "مرحباً! كيف يمكنني مساعدتك؟",
        sender: 'assistant',
        assistantId: activeAssistant,
        timestamp: new Date(),
        source: 'general'
      };
      setMessages([welcomeMessage]);
    }
  };

  const copyChat = () => {
    const chatText = messages
      .map(msg => `${msg.sender === 'user' ? 'أنت' : 'المساعد'}: ${msg.content}`)
      .join('\n\n');
    navigator.clipboard.writeText(chatText);
  };

  const exportChat = () => {
    const chatContent = messages
      .map(msg => `${msg.timestamp.toLocaleString('ar-SA')}\n${msg.sender === 'user' ? 'المستخدم' : 'المساعد'}: ${msg.content}\n`)
      .join('\n');
    
    const blob = new Blob([chatContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `محادثة_${activeAssistant}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getActiveAssistant = () => {
    return assistants.find(a => a.id === activeAssistant);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 overflow-hidden" dir="rtl">
      <div className="flex h-full">
        
        {/* شريط المساعدين الجانبي */}
        <div className="w-80 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-l border-gray-200 dark:border-gray-700 shadow-2xl flex flex-col">
          {/* رأس شريط المساعدين */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">المساعد الموحد</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI Hub</p>
              </div>
            </div>
            
            {/* بحث المساعدين */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="ابحث عن مساعد..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors dark:text-white"
              />
            </div>
          </div>

          {/* قائمة المساعدين */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {assistants
              .filter(assistant => 
                assistant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                assistant.description.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((assistant) => {
                const IconComponent = getIconComponent(assistant.icon);
                return (
                  <button
                    key={assistant.id}
                    onClick={() => handleAssistantSelect(assistant.id)}
                    className={`w-full p-4 rounded-xl transition-all duration-300 text-right group ${
                      activeAssistant === assistant.id
                        ? `bg-gradient-to-r ${assistant.gradient} text-white shadow-lg transform scale-105`
                        : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        activeAssistant === assistant.id 
                          ? 'bg-white/20' 
                          : `bg-gradient-to-r ${assistant.gradient}`
                      }`}>
                        <IconComponent className={`h-6 w-6 ${
                          activeAssistant === assistant.id ? 'text-white' : 'text-white'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{assistant.shortName}</h3>
                        <p className={`text-xs truncate ${
                          activeAssistant === assistant.id 
                            ? 'text-white/80' 
                            : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {assistant.description}
                        </p>
                      </div>
                      {assistant.isActive && (
                        <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg animate-pulse"></div>
                      )}
                    </div>
                  </button>
                );
              })}
          </div>

          {/* المواضيع السريعة */}
          {activeAssistant && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">المواضيع السريعة</h4>
              <div className="grid grid-cols-2 gap-2">
                {getActiveAssistant()?.categories.slice(0, 6).map((category) => (
                  <button
                    key={category}
                    onClick={() => handleQuickQuery(category)}
                    className="p-2 bg-white dark:bg-gray-700 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-600 dark:hover:text-violet-400 transition-colors shadow-sm"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* المنطقة الرئيسية للمحادثة */}
        <div className="flex-1 flex flex-col">
          
          {/* رأس المحادثة */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {activeAssistant ? (
                  <>
                    <div className={`w-12 h-12 bg-gradient-to-r ${getActiveAssistant()?.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      {React.createElement(getIconComponent(getActiveAssistant()?.icon || 'MessageSquare'), {
                        className: "h-6 w-6 text-white"
                      })}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {getActiveAssistant()?.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">متصل الآن</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-500 rounded-xl flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">اختر مساعداً للبدء</h3>
                      <span className="text-sm text-gray-600 dark:text-gray-400">اختر مساعداً من القائمة الجانبية</span>
                    </div>
                  </div>
                )}
              </div>

              {/* أدوات المحادثة */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  title="سجل المحادثات"
                >
                  <History className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={clearChat}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  title="مسح المحادثة"
                  disabled={!activeAssistant}
                >
                  <RefreshCw className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={copyChat}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  title="نسخ المحادثة"
                  disabled={messages.length === 0}
                >
                  <Copy className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={exportChat}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  title="تصدير المحادثة"
                  disabled={messages.length === 0}
                >
                  <Download className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={() => setShowKnowledgeBase(true)}
                  className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/20 hover:bg-violet-200 dark:hover:bg-violet-900/40 transition-colors"
                  title="إدارة قاعدة المعرفة"
                >
                  <Settings className="h-5 w-5 text-violet-600 dark:text-violet-400" />
                </button>
              </div>
            </div>
          </div>

          {/* منطقة المحادثة */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {!activeAssistant ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center max-w-md">
                  <div className="w-24 h-24 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Sparkles className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    مرحباً بك في المساعد الذكي الموحد
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    اختر مساعداً متخصصاً من القائمة الجانبية للحصول على مساعدة فورية ودقيقة في مجال خبرته
                  </p>
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                  >
                    {message.sender === 'assistant' && (
                      <div className={`w-10 h-10 bg-gradient-to-r ${getActiveAssistant()?.gradient} rounded-full flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        {React.createElement(getIconComponent(getActiveAssistant()?.icon || 'MessageSquare'), {
                          className: "h-5 w-5 text-white"
                        })}
                      </div>
                    )}
                    
                    <div className={`max-w-3xl p-4 rounded-2xl shadow-lg ${
                      message.sender === 'user'
                        ? 'bg-violet-600 text-white rounded-br-md'
                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-md border border-gray-200 dark:border-gray-700'
                    }`}>
                      <p className="leading-relaxed">{message.content}</p>
                      
                      {message.source && message.sender === 'assistant' && (
                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <BookOpen className="h-3 w-3" />
                            <span>
                              {message.source === 'rag' ? 'من قاعدة المعرفة المخصصة' : 
                               message.source === 'internal' ? 'من المصادر الداخلية' : 
                               'من المصادر العامة'}
                            </span>
                            {message.sourceDocument && (
                              <span className="text-violet-600 dark:text-violet-400">
                                • {message.sourceDocument}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString('ar-SA', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>

                    {message.sender === 'user' && (
                      <div className="w-10 h-10 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                        <User className="h-5 w-5 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-end">
                    <div className={`w-10 h-10 bg-gradient-to-r ${getActiveAssistant()?.gradient} rounded-full flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      {React.createElement(getIconComponent(getActiveAssistant()?.icon || 'MessageSquare'), {
                        className: "h-5 w-5 text-white"
                      })}
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-bl-md shadow-lg border border-gray-200 dark:border-gray-700">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* منطقة الإدخال */}
          {activeAssistant && (
            <div className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-t border-gray-200 dark:border-gray-700">
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder={`اكتب رسالتك لـ ${getActiveAssistant()?.shortName}...`}
                    className="w-full p-4 pr-12 rounded-2xl border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 resize-none max-h-32 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <button
                    onClick={() => setIsRecording(!isRecording)}
                    className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-colors ${
                      isRecording 
                        ? 'bg-red-500 text-white animate-pulse' 
                        : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-500'
                    }`}
                    title={isRecording ? 'إيقاف التسجيل' : 'تسجيل صوتي'}
                  >
                    <Mic className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    className="p-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-colors"
                    title="إرفاق ملف"
                  >
                    <Paperclip className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                      inputMessage.trim()
                        ? `bg-gradient-to-r ${getActiveAssistant()?.gradient} text-white hover:shadow-lg transform hover:scale-105`
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* سجل المحادثات الجانبي */}
        {showHistory && (
          <div className="w-80 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 shadow-2xl">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">سجل المحادثات</h3>
                <button
                  onClick={() => setShowHistory(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="بحث في السجل..."
                  className="w-full pr-10 pl-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors dark:text-white"
                />
              </div>
            </div>

            <div className="p-4">
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <History className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">لا توجد محادثات محفوظة</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* نافذة إدارة قاعدة المعرفة */}
      {showKnowledgeBase && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">إدارة قاعدة المعرفة</h2>
                <button
                  onClick={() => setShowKnowledgeBase(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* رفع الوثائق */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">رفع وثائق جديدة</h3>
                  
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-violet-400 dark:hover:border-violet-500 transition-colors">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 dark:text-gray-400 mb-2">اسحب الملفات هنا أو انقر للاختيار</p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">PDF, DOCX, TXT, PPTX, XLSX</p>
                    <button className="mt-4 px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors">
                      اختيار الملفات
                    </button>
                  </div>
                </div>

                {/* الوثائق المرفوعة */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">الوثائق المرفوعة</h3>
                  
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-blue-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">دليل الموظفين.pdf</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">2.4 MB • تم الرفع منذ 3 أيام</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-400 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="text-xs text-green-600 dark:text-green-400 font-medium">✓ جاهز للاستخدام</div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-orange-600" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">سياسة الإجازات.docx</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">1.2 MB • تم الرفع منذ ساعة</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-red-400 hover:text-red-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">⏳ قيد المعالجة...</div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1 mt-1">
                          <div className="bg-blue-600 h-1 rounded-full w-3/4 transition-all duration-300"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* إحصائيات قاعدة المعرفة */}
              <div className="mt-8 p-6 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-xl">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">إحصائيات قاعدة المعرفة</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-violet-600 dark:text-violet-400">12</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">وثيقة نشطة</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">34.2 MB</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">حجم البيانات</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">89%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">معدل الدقة</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
