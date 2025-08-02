/**
 * API Integration Example Component
 * 
 * Demonstrates the usage of the flexible API layer with real-time updates
 * across all Smart Office services
 */

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Mic, 
  FileText, 
  Languages, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  Activity,
  Wifi,
  WifiOff
} from 'lucide-react';

// Import our enhanced API functions
import {
  speechToText,
  translateText,
  summarizeText,
  checkGrammar,
  generateContent,
  chatWithAssistant,
  classifyText,
  extractEntities,
  analyzeSentiment,
  getServicesHealth,
  initializeRealTimeUpdates
} from '@/utils/enhanced-api-functions';

// ============================================================================
// TYPES AND INTERFACES
// ============================================================================

interface ServiceHealth {
  status: 'healthy' | 'unhealthy' | 'unknown';
  latency?: number;
}

interface ProgressState {
  requestId: string;
  stage: string;
  progress: number;
  description: string;
}

interface StatusState {
  requestId: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  eventType: string;
  data?: any;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function APIIntegrationExample() {
  // State management
  const [activeTab, setActiveTab] = useState('speech');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [status, setStatus] = useState<StatusState | null>(null);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [servicesHealth, setServicesHealth] = useState<Record<string, ServiceHealth>>({});
  const [isRealTimeConnected, setIsRealTimeConnected] = useState(false);

  // Form states
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [textInput, setTextInput] = useState('مرحباً بكم في نظام المكتب الذكي المتطور');
  const [targetLanguage, setTargetLanguage] = useState('en');
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [assistantType, setAssistantType] = useState('general');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ============================================================================
  // INITIALIZATION AND EFFECTS
  // ============================================================================

  useEffect(() => {
    // Initialize real-time updates
    initializeRealTimeUpdates();
    setIsRealTimeConnected(true);

    // Load initial services health
    loadServicesHealth();

    // Set up health check interval
    const healthInterval = setInterval(loadServicesHealth, 30000); // Every 30 seconds

    return () => {
      clearInterval(healthInterval);
    };
  }, []);

  // ============================================================================
  // UTILITY FUNCTIONS
  // ============================================================================

  const loadServicesHealth = async () => {
    try {
      const health = await getServicesHealth();
      setServicesHealth(health);
    } catch (error) {
      console.error('Failed to load services health:', error);
    }
  };

  const resetState = () => {
    setProgress(null);
    setStatus(null);
    setResults(null);
    setError(null);
  };

  const handleProgress = (progressData: any) => {
    setProgress(progressData);
  };

  const handleStatusUpdate = (statusData: any) => {
    setStatus(statusData);
    if (statusData.status === 'completed' || statusData.status === 'error') {
      setIsProcessing(false);
    }
  };

  // ============================================================================
  // SERVICE HANDLERS
  // ============================================================================

  const handleSpeechToText = async () => {
    if (!audioFile) {
      setError('الرجاء اختيار ملف صوتي');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await speechToText(
        audioFile,
        {
          language: 'ar',
          speakerDiarization: true,
          includeTimestamps: true,
          includeConfidence: true
        },
        handleProgress,
        handleStatusUpdate
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في تحويل الصوت إلى نص');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ غير متوقع');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTranslation = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص المراد ترجمته');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await translateText(
        textInput,
        targetLanguage,
        {
          formality: 'formal',
          includeAlternatives: true
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في الترجمة');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في الترجمة');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSummarization = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص المراد تلخيصه');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await summarizeText(
        textInput,
        {
          maxLength: 200,
          style: 'paragraph',
          language: 'ar'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في التلخيص');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في التلخيص');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGrammarCheck = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص المراد تدقيقه');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await checkGrammar(
        textInput,
        {
          language: 'ar',
          autoCorrect: true,
          includeSuggestions: true,
          style: 'formal'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'ف��ل في التدقيق اللغوي');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في التدقيق');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleContentGeneration = async () => {
    const topic = textInput.trim();
    if (!topic) {
      setError('الرجاء إدخال موضوع المحتوى');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await generateContent(
        topic,
        'article',
        {
          length: 'medium',
          style: 'professional',
          audience: 'general',
          tone: 'informative'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في توليد المحتوى');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في توليد المحتوى');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleChat = async () => {
    const message = textInput.trim();
    if (!message) {
      setError('الرجاء إدخال رسالة');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const newMessages = [
        ...chatMessages,
        { role: 'user', content: message, timestamp: new Date().toISOString() }
      ];

      const result = await chatWithAssistant(
        newMessages,
        {
          assistantId: assistantType as any,
          temperature: 0.7
        }
      );

      if (result.success) {
        const updatedMessages = [
          ...newMessages,
          { 
            role: 'assistant', 
            content: result.data.reply, 
            timestamp: result.data.timestamp 
          }
        ];
        setChatMessages(updatedMessages);
        setResults(result.data);
        setTextInput(''); // Clear input after successful chat
      } else {
        setError(result.error || 'فشل في المحادثة');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في المحادثة');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClassification = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص المراد تصنيفه');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await classifyText(
        textInput,
        {
          confidenceThreshold: 0.8,
          includeSubCategories: true,
          language: 'ar'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في التصنيف');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في التصنيف');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEntityExtraction = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص لاستخراج الكيانات');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await extractEntities(
        textInput,
        {
          entityTypes: ['PERSON', 'ORGANIZATION', 'LOCATION', 'DATE', 'MONEY'],
          includeConfidence: true,
          language: 'ar'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في استخراج الكيانات');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في استخراج الكيانات');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSentimentAnalysis = async () => {
    if (!textInput.trim()) {
      setError('الرجاء إدخال النص لتحليل المشاعر');
      return;
    }

    resetState();
    setIsProcessing(true);

    try {
      const result = await analyzeSentiment(
        textInput,
        {
          includeEmotions: true,
          granularity: 'document',
          language: 'ar'
        }
      );

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || 'فشل في تحليل المشاعر');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'حدث خطأ في تحليل المشاعر');
    } finally {
      setIsProcessing(false);
    }
  };

  // ============================================================================
  // RENDER HELPERS
  // ============================================================================

  const renderServiceHealth = () => (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          حالة الخدمات
          {isRealTimeConnected ? (
            <Badge variant="default" className="gap-1">
              <Wifi className="h-3 w-3" />
              متصل
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <WifiOff className="h-3 w-3" />
              غير متصل
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
          {Object.entries(servicesHealth).map(([service, health]) => (
            <div key={service} className="flex items-center gap-2 p-2 rounded-lg border">
              {health.status === 'healthy' ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{service}</div>
                {health.latency && (
                  <div className="text-xs text-gray-500">{health.latency}ms</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderProgressBar = () => {
    if (!progress && !status) return null;

    return (
      <Card className="mb-4">
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{progress?.description || status?.status}</span>
              <span>{progress?.progress || 0}%</span>
            </div>
            <Progress value={progress?.progress || 0} className="w-full" />
            {status && (
              <div className="text-xs text-gray-500">
                Status: {status.status} - Event: {status.eventType}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderResults = () => {
    if (!results) return null;

    return (
      <Card className="mt-4">
        <CardHeader>
          <CardTitle>النتائج</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-4 rounded-lg overflow-auto max-h-96">
            {JSON.stringify(results, null, 2)}
          </pre>
        </CardContent>
      </Card>
    );
  };

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-center mb-2">
          تجربة واجه�� برمجة التطبيقات المرنة
        </h1>
        <p className="text-gray-600 text-center">
          اختبر جميع خدمات المكتب الذكي مع التحديثات الفورية والمراقبة المباشرة
        </p>
      </div>

      {renderServiceHealth()}

      {error && (
        <Alert className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {renderProgressBar()}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="speech">
            <Mic className="h-4 w-4 mr-1" />
            صوت
          </TabsTrigger>
          <TabsTrigger value="translate">
            <Languages className="h-4 w-4 mr-1" />
            ترجمة
          </TabsTrigger>
          <TabsTrigger value="summarize">
            <FileText className="h-4 w-4 mr-1" />
            تلخيص
          </TabsTrigger>
          <TabsTrigger value="grammar">
            <CheckCircle className="h-4 w-4 mr-1" />
            تدقيق
          </TabsTrigger>
          <TabsTrigger value="generate">
            <FileText className="h-4 w-4 mr-1" />
            توليد
          </TabsTrigger>
          <TabsTrigger value="chat">
            <MessageSquare className="h-4 w-4 mr-1" />
            محادثة
          </TabsTrigger>
          <TabsTrigger value="classify">
            <FileText className="h-4 w-4 mr-1" />
            تصنيف
          </TabsTrigger>
          <TabsTrigger value="analyze">
            <Activity className="h-4 w-4 mr-1" />
            تحليل
          </TabsTrigger>
        </TabsList>

        {/* Speech-to-Text Tab */}
        <TabsContent value="speech">
          <Card>
            <CardHeader>
              <CardTitle>تحويل الصوت إلى نص</CardTitle>
              <CardDescription>
                رفع ملف صوتي وتحويله إلى نص مع فصل المتحدثين والطوابع الزمنية
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                />
              </div>
              <Button 
                onClick={handleSpeechToText} 
                disabled={isProcessing || !audioFile}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ المعالجة...
                  </>
                ) : (
                  'تحويل الصوت إلى نص'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Translation Tab */}
        <TabsContent value="translate">
          <Card>
            <CardHeader>
              <CardTitle>الترجمة</CardTitle>
              <CardDescription>ترجمة النصوص بين اللغات المختلفة</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="أدخل النص المراد ترجمته..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={4}
              />
              <div>
                <label className="block text-sm font-medium mb-2">اللغة الهدف:</label>
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="ar">العربية</option>
                </select>
              </div>
              <Button 
                onClick={handleTranslation} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ الترجمة...
                  </>
                ) : (
                  'ترجمة النص'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Add other tabs... */}
        <TabsContent value="summarize">
          <Card>
            <CardHeader>
              <CardTitle>التلخيص</CardTitle>
              <CardDescription>تلخيص النصوص الطويلة إلى نقاط رئيسية</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="أدخل النص المراد تلخيصه..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={6}
              />
              <Button 
                onClick={handleSummarization} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ التلخيص...
                  </>
                ) : (
                  'تلخيص النص'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grammar">
          <Card>
            <CardHeader>
              <CardTitle>التدقيق اللغوي</CardTitle>
              <CardDescription>تصحيح الأخطاء الإملائية والنحوية</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="أدخل النص المراد تدقيقه..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={4}
              />
              <Button 
                onClick={handleGrammarCheck} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ التدقيق...
                  </>
                ) : (
                  'تدقيق النص'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="generate">
          <Card>
            <CardHeader>
              <CardTitle>توليد المحتوى</CardTitle>
              <CardDescription>توليد محتوى جديد بناءً على الموضوع المحدد</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="أدخل موضوع المحتوى..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
              />
              <Button 
                onClick={handleContentGeneration} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ التوليد...
                  </>
                ) : (
                  'توليد المحتوى'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chat">
          <Card>
            <CardHeader>
              <CardTitle>المحادثة مع المساعد</CardTitle>
              <CardDescription>محادثة تفاعلية مع المساعدين المتخصصين</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">نوع المساعد:</label>
                <select
                  value={assistantType}
                  onChange={(e) => setAssistantType(e.target.value)}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="general">عام</option>
                  <option value="hr">موارد بشرية</option>
                  <option value="cybersecurity">أمن سيبراني</option>
                  <option value="tech-support">دعم فني</option>
                  <option value="regulations">قوانين ولوائح</option>
                  <option value="strategic-planning">تخطيط اس��راتيجي</option>
                </select>
              </div>
              {chatMessages.length > 0 && (
                <div className="max-h-48 overflow-y-auto border rounded-lg p-4 space-y-2">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-lg ${
                        msg.role === 'user' 
                          ? 'bg-blue-100 ml-8' 
                          : 'bg-gray-100 mr-8'
                      }`}
                    >
                      <div className="text-xs text-gray-500 mb-1">
                        {msg.role === 'user' ? 'أنت' : 'المساعد'}
                      </div>
                      <div className="text-sm">{msg.content}</div>
                    </div>
                  ))}
                </div>
              )}
              <Textarea
                placeholder="اكتب رسالتك للمساعد..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={3}
              />
              <Button 
                onClick={handleChat} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ الإرسال...
                  </>
                ) : (
                  'إرسال الرسالة'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="classify">
          <Card>
            <CardHeader>
              <CardTitle>التصنيف الذكي</CardTitle>
              <CardDescription>تصنيف المستندات والنصوص تلقائياً</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="أدخل النص المراد تصنيفه..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={4}
              />
              <Button 
                onClick={handleClassification} 
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    جارٍ التصنيف...
                  </>
                ) : (
                  'تصنيف النص'
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analyze">
          <Card>
            <CardHeader>
              <CardTitle>التحليل المتقدم</CardTitle>
              <CardDescription>استخراج الكيانات وتحليل المشاعر</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="أدخل النص للتحليل..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                rows={4}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  onClick={handleEntityExtraction} 
                  disabled={isProcessing}
                  variant="outline"
                >
                  {isProcessing ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    'استخراج الكيانات'
                  )}
                </Button>
                <Button 
                  onClick={handleSentimentAnalysis} 
                  disabled={isProcessing}
                  variant="outline"
                >
                  {isProcessing ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    'تحليل المشاعر'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {renderResults()}
    </div>
  );
}
