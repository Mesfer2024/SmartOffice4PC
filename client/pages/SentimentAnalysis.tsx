import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import {
  Smile,
  Frown,
  Meh,
  Heart,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Brain,
  Copy,
  Download,
  Share,
  Languages,
  Edit,
  Sparkles,
  Tag,
  Star,
  MessageCircle,
  Clock,
  Target,
  BookOpen,
  Zap,
  Settings,
  RefreshCw,
  FileText,
  Users,
  Globe,
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

interface SentimentResult {
  overall: {
    sentiment: "positive" | "negative" | "neutral";
    confidence: number;
    score: number; // -1 to 1
  };
  emotions: {
    joy: number;
    sadness: number;
    anger: number;
    fear: number;
    surprise: number;
    disgust: number;
  };
  aspects: {
    aspect: string;
    sentiment: "positive" | "negative" | "neutral";
    confidence: number;
    mentions: number;
  }[];
  keywords: {
    word: string;
    sentiment: "positive" | "negative" | "neutral";
    frequency: number;
  }[];
}

interface TextSegment {
  id: string;
  text: string;
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
  emotions: {
    primary: string;
    secondary?: string;
  };
}

export default function SentimentAnalysis() {
  const [inputText, setInputText] = useState("");
  const [analysisResult, setAnalysisResult] = useState<SentimentResult | null>(
    null,
  );
  const [textSegments, setTextSegments] = useState<TextSegment[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState("ar");
  const [analysisDepth, setAnalysisDepth] = useState("comprehensive");
  const [includeEmotions, setIncludeEmotions] = useState(true);
  const [includeAspects, setIncludeAspects] = useState(true);
  const [includeKeywords, setIncludeKeywords] = useState(true);
  const [segmentAnalysis, setSegmentAnalysis] = useState(false);
  const [feedbackRatings, setFeedbackRatings] = useState({
    accuracy: 0,
    ease: 0,
    satisfaction: 0,
  });
  const [hasImprovement, setHasImprovement] = useState<boolean | null>(null);
  const [improvementSuggestion, setImprovementSuggestion] = useState("");
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const supportedLanguages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  ];

  const analysisTypes = [
    {
      id: "basic",
      name: "أساسي",
      description: "تحليل سريع للمشاعر العامة",
      icon: Smile,
    },
    {
      id: "detailed",
      name: "مفصل",
      description: "تحليل شامل مع العواطف والجوانب",
      icon: Brain,
    },
    {
      id: "comprehensive",
      name: "شامل",
      description: "تحليل متقدم مع جميع المميزات",
      icon: Activity,
    },
  ];

  const sampleTexts = [
    {
      title: "تقييم منتج إيجابي",
      content:
        "هذا المنتج رائع جداً! جودة ممتازة وسعر مناسب. أنصح الجميع بشرائه. الخدمة كانت سريعة والتوصيل في الوقت المحدد. شكراً لكم على هذه التجربة الرائعة.",
    },
    {
      title: "تقييم خدمة سلبي",
      content:
        "للأسف، الخدمة كانت سيئة جداً. انتظرت ساعات طويلة ولم أحصل على ما طلبته. الموظفون غير متعاونين والمكان غير نظيف. لن أعود مرة أخرى أبداً.",
    },
    {
      title: "آراء متنوعة",
      content:
        "المطعم جيد بشكل عام. الطعام لذيذ لكن الخدمة بطيئة نوعاً ما. الأسعار معقولة والمكان نظيف. بعض الأطباق ممتازة وأخرى عادية. أعتقد أن�� يستحق المحاولة مرة أخرى.",
    },
  ];

  const emotionIcons = {
    joy: { icon: Smile, color: "text-yellow-500", bg: "bg-yellow-100" },
    sadness: { icon: Frown, color: "text-blue-500", bg: "bg-blue-100" },
    anger: { icon: Frown, color: "text-red-500", bg: "bg-red-100" },
    fear: {
      icon: AlertTriangle,
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
    surprise: { icon: Zap, color: "text-green-500", bg: "bg-green-100" },
    disgust: { icon: ThumbsDown, color: "text-gray-500", bg: "bg-gray-100" },
  };

  const performAnalysis = () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setProcessingProgress(0);

    // Mock processing simulation
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += 20;
      setProcessingProgress(progress);
      if (progress >= 100) {
        clearInterval(progressInterval);
        setIsProcessing(false);

        // Mock analysis results
        const mockResult = generateMockResult();
        setAnalysisResult(mockResult);

        if (segmentAnalysis) {
          const mockSegments = generateMockSegments();
          setTextSegments(mockSegments);
        }
      }
    }, 250);
  };

  const generateMockResult = (): SentimentResult => {
    return {
      overall: {
        sentiment: "positive",
        confidence: 0.87,
        score: 0.65,
      },
      emotions: {
        joy: 0.45,
        sadness: 0.1,
        anger: 0.05,
        fear: 0.08,
        surprise: 0.15,
        disgust: 0.17,
      },
      aspects: [
        {
          aspect: "الجودة",
          sentiment: "positive",
          confidence: 0.92,
          mentions: 3,
        },
        {
          aspect: "السعر",
          sentiment: "positive",
          confidence: 0.78,
          mentions: 2,
        },
        {
          aspect: "الخدمة",
          sentiment: "neutral",
          confidence: 0.65,
          mentions: 4,
        },
        {
          aspect: "التوصيل",
          sentiment: "positive",
          confidence: 0.88,
          mentions: 1,
        },
      ],
      keywords: [
        { word: "ممتاز", sentiment: "positive", frequency: 3 },
        { word: "رائع", sentiment: "positive", frequency: 2 },
        { word: "جيد", sentiment: "positive", frequency: 2 },
        { word: "بطيء", sentiment: "negative", frequency: 1 },
        { word: "مناسب", sentiment: "positive", frequency: 1 },
      ],
    };
  };

  const generateMockSegments = (): TextSegment[] => {
    const sentences = inputText
      .split(/[.!?]+/)
      .filter((s) => s.trim().length > 0);
    return sentences.map((sentence, index) => ({
      id: `segment-${index}`,
      text: sentence.trim(),
      sentiment: Math.random() > 0.3 ? "positive" : "negative",
      confidence: Math.random() * 0.3 + 0.7, // 0.7 to 1.0
      emotions: {
        primary: ["joy", "sadness", "neutral"][Math.floor(Math.random() * 3)],
        secondary:
          Math.random() > 0.5
            ? ["surprise", "anger"][Math.floor(Math.random() * 2)]
            : undefined,
      },
    }));
  };

  const exportAnalysis = (format: string) => {
    console.log(`Exporting analysis as ${format}`);
  };

  const submitFeedback = () => {
    if (
      feedbackRatings.accuracy > 0 &&
      feedbackRatings.ease > 0 &&
      feedbackRatings.satisfaction > 0 &&
      hasImprovement !== null
    ) {
      console.log("Feedback submitted:", {
        feedbackRatings,
        hasImprovement,
        improvementSuggestion,
      });
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackSubmitted(false);
      }, 3000);
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "text-green-600";
      case "negative":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getSentimentBg = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100";
      case "negative":
        return "bg-red-100";
      default:
        return "bg-gray-100";
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return Smile;
      case "negative":
        return Frown;
      default:
        return Meh;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          خدمة تحليل المشاعر
        </h1>
        <p className="text-lg text-gray-600">
          تحليل المشاعر والعواطف في النصوص بدقة عالية باستخدام الذكاء الاصطناعي
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Text Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse">
                <FileText className="h-6 w-6" />
                <span>النص المراد تحليله</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="text">كتابة نص</TabsTrigger>
                  <TabsTrigger value="samples">نصوص تجريبية</TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  <div>
                    <Label>النص</Label>
                    <Textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      rows={12}
                      className="mt-2"
                      placeholder="اكتب أو الصق النص الذي تريد تحليل مشاعره هنا..."
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>
                        عدد الكلمات:{" "}
                        {
                          inputText
                            .split(/\s+/)
                            .filter((word) => word.length > 0).length
                        }
                      </span>
                      <span>عدد الأحرف: {inputText.length}</span>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="samples" className="space-y-4">
                  <div className="space-y-3">
                    {sampleTexts.map((sample, index) => (
                      <Card
                        key={index}
                        className="cursor-pointer hover:bg-gray-50"
                      >
                        <CardContent
                          className="p-4"
                          onClick={() => setInputText(sample.content)}
                        >
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {sample.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {sample.content}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Analyze Button */}
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <Button
                  onClick={performAnalysis}
                  size="lg"
                  disabled={!inputText.trim() || isProcessing}
                  className="px-8"
                >
                  <Brain className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  {isProcessing ? "جاري التحليل..." : "تحليل المشاعر"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Processing Status */}
          {isProcessing && (
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    جاري تحل��ل المشاعر والعواطف...
                  </h3>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${processingProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {processingProgress}% مكتمل
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Results */}
          {analysisResult && (
            <div className="space-y-6">
              {/* Overall Sentiment */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 space-x-reverse">
                    <Activity className="h-6 w-6" />
                    <span>التحليل العام</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div
                        className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center ${getSentimentBg(analysisResult.overall.sentiment)}`}
                      >
                        {React.createElement(
                          getSentimentIcon(analysisResult.overall.sentiment),
                          {
                            className: `h-12 w-12 ${getSentimentColor(analysisResult.overall.sentiment)}`,
                          },
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        المشاعر العامة
                      </h3>
                      <Badge
                        variant={
                          analysisResult.overall.sentiment === "positive"
                            ? "default"
                            : analysisResult.overall.sentiment === "negative"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-lg px-4 py-2"
                      >
                        {analysisResult.overall.sentiment === "positive"
                          ? "إيجابي"
                          : analysisResult.overall.sentiment === "negative"
                            ? "سلبي"
                            : "محايد"}
                      </Badge>
                    </div>

                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-blue-100">
                        <Target className="h-12 w-12 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        مستوى الثقة
                      </h3>
                      <div className="text-3xl font-bold text-blue-600">
                        {Math.round(analysisResult.overall.confidence * 100)}%
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center bg-purple-100">
                        <BarChart3 className="h-12 w-12 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        نقاط المشاعر
                      </h3>
                      <div className="text-3xl font-bold text-purple-600">
                        {analysisResult.overall.score > 0 ? "+" : ""}
                        {analysisResult.overall.score.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emotions Analysis */}
              {includeEmotions && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Heart className="h-6 w-6" />
                      <span>تحليل العواطف</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(analysisResult.emotions).map(
                        ([emotion, value]) => {
                          const emotionConfig =
                            emotionIcons[emotion as keyof typeof emotionIcons];
                          const emotionNames = {
                            joy: "الفرح",
                            sadness: "الحزن",
                            anger: "الغضب",
                            fear: "الخوف",
                            surprise: "المفاجأة",
                            disgust: "الاشمئزاز",
                          };

                          return (
                            <div key={emotion} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2 space-x-reverse">
                                  <emotionConfig.icon
                                    className={`h-5 w-5 ${emotionConfig.color}`}
                                  />
                                  <span className="font-medium">
                                    {
                                      emotionNames[
                                        emotion as keyof typeof emotionNames
                                      ]
                                    }
                                  </span>
                                </div>
                                <span className="text-sm font-medium">
                                  {Math.round(value * 100)}%
                                </span>
                              </div>
                              <Progress value={value * 100} className="h-2" />
                            </div>
                          );
                        },
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Aspect-based Analysis */}
              {includeAspects && analysisResult.aspects.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Tag className="h-6 w-6" />
                      <span>تحليل الجوانب</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysisResult.aspects.map((aspect, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3 space-x-reverse">
                            <Badge
                              variant={
                                aspect.sentiment === "positive"
                                  ? "default"
                                  : aspect.sentiment === "negative"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {aspect.sentiment === "positive"
                                ? "إيجابي"
                                : aspect.sentiment === "negative"
                                  ? "سلبي"
                                  : "محايد"}
                            </Badge>
                            <span className="font-medium">{aspect.aspect}</span>
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                            <span>{aspect.mentions} إشارة</span>
                            <span>
                              ثقة: {Math.round(aspect.confidence * 100)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Keywords Analysis */}
              {includeKeywords && analysisResult.keywords.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Tag className="h-6 w-6" />
                      <span>الكلمات المفتاحية</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.keywords.map((keyword, index) => (
                        <Badge
                          key={index}
                          variant={
                            keyword.sentiment === "positive"
                              ? "default"
                              : keyword.sentiment === "negative"
                                ? "destructive"
                                : "secondary"
                          }
                          className="px-3 py-1"
                        >
                          {keyword.word} ({keyword.frequency})
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Text Segments */}
              {segmentAnalysis && textSegments.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 space-x-reverse">
                      <Filter className="h-6 w-6" />
                      <span>تحليل الفقرات</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {textSegments.map((segment) => (
                        <div
                          key={segment.id}
                          className={`p-4 border rounded-lg ${getSentimentBg(segment.sentiment)}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <Badge
                              variant={
                                segment.sentiment === "positive"
                                  ? "default"
                                  : segment.sentiment === "negative"
                                    ? "destructive"
                                    : "secondary"
                              }
                            >
                              {segment.sentiment === "positive"
                                ? "إيجابي"
                                : segment.sentiment === "negative"
                                  ? "سلبي"
                                  : "محايد"}
                            </Badge>
                            <span className="text-sm text-gray-600">
                              ثقة: {Math.round(segment.confidence * 100)}%
                            </span>
                          </div>
                          <p className="text-gray-800">{segment.text}</p>
                          <div className="mt-2 text-sm text-gray-600">
                            العاطفة الأساسية: {segment.emotions.primary}
                            {segment.emotions.secondary &&
                              ` | العاطفة الثانوية: ${segment.emotions.secondary}`}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Export Options */}
              <Card>
                <CardHeader>
                  <CardTitle>تصدير النتائج</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={() => exportAnalysis("json")}
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تصدير JSON
                    </Button>
                    <Button
                      onClick={() => exportAnalysis("csv")}
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تصدير CSV
                    </Button>
                    <Button
                      onClick={() => exportAnalysis("pdf")}
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      تقرير PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      نسخ النتائج
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      مشاركة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Settings Sidebar */}
        <div className="space-y-6">
          {/* Analysis Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse">
                <Settings className="h-5 w-5" />
                <span>إعدادات التحليل</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>نوع التحليل</Label>
                <Select value={analysisDepth} onValueChange={setAnalysisDepth}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {analysisTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <type.icon className="h-4 w-4" />
                          <div>
                            <div>{type.name}</div>
                            <div className="text-xs text-gray-500">
                              {type.description}
                            </div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>اللغة</Label>
                <Select
                  value={selectedLanguage}
                  onValueChange={setSelectedLanguage}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Options */}
          <Card>
            <CardHeader>
              <CardTitle>خيار��ت التحليل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>تحليل العواطف</Label>
                <Switch
                  checked={includeEmotions}
                  onCheckedChange={setIncludeEmotions}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>تحليل الجوانب</Label>
                <Switch
                  checked={includeAspects}
                  onCheckedChange={setIncludeAspects}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>استخراج الكلمات المفتاحية</Label>
                <Switch
                  checked={includeKeywords}
                  onCheckedChange={setIncludeKeywords}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>تحليل الفقرات</Label>
                <Switch
                  checked={segmentAnalysis}
                  onCheckedChange={setSegmentAnalysis}
                />
              </div>
            </CardContent>
          </Card>

          {/* Digital Statistics Card */}
          <Card className="shadow-lg border-purple-200 bg-white/70 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse text-purple-700">
                <BarChart3 className="h-5 w-5" />
                <span>إحصائيات رقمية</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600">6,891</div>
                  <div className="text-xs text-blue-700">نص محلل</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-600">94.3%</div>
                  <div className="text-xs text-green-700">دقة التحليل</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                  <div className="text-2xl font-bold text-orange-600">
                    15,247
                  </div>
                  <div className="text-xs text-orange-700">كلمة محللة</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
                  <div className="text-2xl font-bold text-purple-600">8</div>
                  <div className="text-xs text-purple-700">نوع مشاعر</div>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>متوسط وقت التحليل:</span>
                  <span className="font-semibold text-blue-600">0.8 ثانية</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
                  <span>المشاعر الإيجابية:</span>
                  <span className="font-semibold text-green-600">67%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feedback System */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 space-x-reverse">
                <MessageCircle className="h-5 w-5" />
                <span>تقييم الخدمة</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>تقييم دقة التحليل</Label>
                <div className="flex space-x-1 space-x-reverse mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setFeedbackRating(star)}
                      className={`p-1 ${star <= feedbackRating ? "text-yellow-400" : "text-gray-300"}`}
                    >
                      <Star className="h-5 w-5 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>تعليقات إضافية</Label>
                <Textarea
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  rows={3}
                  placeholder="شاركنا رأيك حول دقة تحليل المشاعر..."
                  className="mt-2"
                />
              </div>

              <Button
                onClick={submitFeedback}
                className="w-full"
                disabled={feedbackRating === 0}
              >
                إرسال التقييم
              </Button>

              {feedbackRating > 0 && (
                <Alert>
                  <AlertDescription>
                    شكراً لتقييمك! ملاحظاتك تساعدنا في تحسين دقة التحليل.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
