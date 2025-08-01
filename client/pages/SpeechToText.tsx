import React, { useState, useRef, useCallback, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Mic, Upload, Play, Pause, Square, Download, Copy, FileText,
  Users, Volume2, Settings, Eye, Bold, Italic,
  AlignLeft, AlignCenter, AlignRight, Type, Film, Music,
  Sparkles, Zap, Brain, Loader2, CheckCircle, AlertCircle,
  HelpCircle, Video, BookOpen, MessageCircle, Globe, Languages,
  Edit3, Save, RotateCcw, Filter, Headphones, Clock,
  SkipForward, SkipBack, Maximize2, Minimize2, Split,
  Palette, Hash, Mic2, Database, Wifi, WifiOff, X, Target,
  Trash2, FileCheck, AlertTriangle, Info, MonitorSpeaker,
  Wand2, FileInput, ListChecks, TrendingUp, Star, Share2, History
} from "lucide-react";
import { AudioWaveform, ProcessingIndicator, SpeakerVisualizer, FloatingParticles } from "@/components/AudioWaveform";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';
import SpeechToTextModals from '@/components/SpeechToTextModals';

// واجهات البيانات المتقدمة
type SystemState =
  | 'idle'           // لا توجد عملية نشطة، كلتا الخدمتين متاحتان
  | 'recording'      // المستخدم يقوم بالتسجيل المباشر
  | 'uploading'      // عملية رفع الملف جارية
  | 'processing'     // الخادم يقوم بتحويل الصوت إلى نص
  | 'error'          // حدث خطأ في العملية النشطة
  | 'completed';     // عملية التحويل انتهت بنجاح

interface SystemStatus {
  state: SystemState;
  activeService: 'none' | 'recording' | 'upload';
  canStartRecording: boolean;
  canStartUpload: boolean;
  canStartProcessing: boolean;
  statusMessage: string;
  actionInProgress?: string;
}

interface Speaker {
  id: string;
  name: string;
  color: string;
  segments: TranscriptionSegment[];
  confidence: number;
  totalDuration: number;
  isEditable?: boolean;
}

interface TranscriptionSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  speaker?: string;
  confidence: number;
  words: WordTimestamp[];
  isEdited?: boolean;
  originalText?: string;
}

interface WordTimestamp {
  word: string;
  start: number;
  end: number;
  confidence: number;
  speaker?: string;
  isEditable?: boolean;
}

// Enhanced Processing Stage with better UI indicators
interface ProcessingStage {
  id: string;
  name: string;
  description: string;
  progress: number;
  isActive: boolean;
  isCompleted: boolean;
  hasError?: boolean;
  estimatedDuration?: number;
  icon?: string;
}

interface AudioSettings {
  removeNoise: boolean;
  removeSilence: boolean;
  enhanceAudio: boolean;
  normalizeVolume: boolean;
  reduceTempo: boolean;
  amplifyVolume: number;
}

interface TranscriptionSettings {
  language: string;
  dialect: string;
  autoDetectLanguage: boolean;
  autoDetectDialect: boolean;
  speakerDiarization: boolean;
  speakerCount: string;
  includeTimestamps: boolean;
  includeConfidence: boolean;
  detectEmotions: boolean;
  profanityFilter: boolean;
  punctuationMode: 'auto' | 'manual' | 'off';
  customVocabulary: string[];
  aiModel: 'fast' | 'accurate' | 'balanced';
  textFormatting: {
    addPunctuation: boolean;
    divideParagraphs: boolean;
    capitalizeNames: boolean;
    formatNumbers: boolean;
  };
}

interface ConversionHistory {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  timestamp: Date;
  status: 'pending' | 'processing' | 'completed' | 'error';
  duration?: number;
  language: string;
  confidence: number;
  textLength: number;
  originalText?: string;
  settings: TranscriptionSettings;
}

interface UserPreferences {
  defaultLanguage: string;
  defaultAIModel: 'fast' | 'accurate' | 'balanced';
  autoSave: boolean;
  defaultExportFormat: string;
  emailNotifications: boolean;
  customVocabulary: string[];
  favoriteSettings: TranscriptionSettings;
}

interface ExportSettings {
  format: 'txt' | 'pdf' | 'docx' | 'srt' | 'vtt' | 'json';
  includeTimestamps: boolean;
  includeSpeakers: boolean;
  includeConfidence: boolean;
  wordTimestamps: boolean;
  customFormatting: boolean;
}

// New interface for enhanced error handling
interface ErrorInfo {
  code: string;
  message: string;
  suggestion: string;
  recoverable: boolean;
  timestamp: Date;
}

export default function SpeechToText() {
  // ✨ نظام إدارة الحالة الشامل الجديد
  const [systemState, setSystemState] = useState<SystemState>('idle');
  const [activeService, setActiveService] = useState<'none' | 'recording' | 'upload'>('none');

  // الحالات الأساسية
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentPlayTime, setCurrentPlayTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [audioDuration, setAudioDuration] = useState(0);
  
  // بيانات التحويل المتقدمة
  const [transcriptionSegments, setTranscriptionSegments] = useState<TranscriptionSegment[]>([]);
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [detectedLanguage, setDetectedLanguage] = useState<string>("");
  const [detectedDialect, setDetectedDialect] = useState<string>("");
  const [overallConfidence, setOverallConfidence] = useState(0);
  const [editableText, setEditableText] = useState("");
  
  // إعدادات الصوت
  const [audioSettings, setAudioSettings] = useState<AudioSettings>({
    removeNoise: true,
    removeSilence: false,
    enhanceAudio: true,
    normalizeVolume: false,
    reduceTempo: false,
    amplifyVolume: 100
  });
  
  // إعدادات التحويل المحسنة
  const [transcriptionSettings, setTranscriptionSettings] = useState<TranscriptionSettings>({
    language: "auto",
    dialect: "auto",
    autoDetectLanguage: true,
    autoDetectDialect: true,
    speakerDiarization: true,
    speakerCount: "auto",
    includeTimestamps: true,
    includeConfidence: true,
    detectEmotions: false,
    profanityFilter: false,
    punctuationMode: 'auto',
    customVocabulary: [],
    aiModel: 'balanced',
    textFormatting: {
      addPunctuation: true,
      divideParagraphs: true,
      capitalizeNames: true,
      formatNumbers: true
    }
  });

  // إعدادات المستخدم المحفوظة
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    defaultLanguage: 'ar',
    defaultAIModel: 'balanced',
    autoSave: true,
    defaultExportFormat: 'txt',
    emailNotifications: false,
    customVocabulary: [],
    favoriteSettings: transcriptionSettings
  });

  // سجل التحويلات
  const [conversionHistory, setConversionHistory] = useState<ConversionHistory[]>([]);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'pending' | 'processing' | 'completed' | 'error'>('all');
  const [showHistory, setShowHistory] = useState(false);
  
  // إعدادات التصدير
  const [exportSettings, setExportSettings] = useState<ExportSettings>({
    format: 'txt',
    includeTimestamps: true,
    includeSpeakers: true,
    includeConfidence: false,
    wordTimestamps: false,
    customFormatting: false
  });
  
  // ح��لات المعالجة المتقدمة - Enhanced with better UI
  const [processingStages, setProcessingStages] = useState<ProcessingStage[]>([
    { 
      id: 'upload', 
      name: 'رفع الملف', 
      description: 'تحميل الملف الصو��ي', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '📤',
      estimatedDuration: 3
    },
    { 
      id: 'preprocessing', 
      name: 'معالجة أولية', 
      description: 'تحسين جودة الصوت', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '🔧',
      estimatedDuration: 5
    },
    { 
      id: 'language_detection', 
      name: 'كشف اللغة', 
      description: 'تحديد اللغة واللهجة', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '🌐',
      estimatedDuration: 2
    },
    { 
      id: 'speaker_diarization', 
      name: 'تمييز المتحدثين', 
      description: 'فصل وتمييز الأصوات', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '👥',
      estimatedDuration: 8
    },
    { 
      id: 'transcription', 
      name: 'التحويل إلى نص', 
      description: 'تحويل الصوت لن��', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '📝',
      estimatedDuration: 10
    },
    { 
      id: 'postprocessing', 
      name: 'معالجة نهائية', 
      description: 'تنظيف وتحسين النص', 
      progress: 0, 
      isActive: false, 
      isCompleted: false,
      icon: '✨',
      estimatedDuration: 3
    }
  ]);
  
  // حالات التحرير المحسنة
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [editingSegmentId, setEditingSegmentId] = useState<string | null>(null);
  const [textFormatting, setTextFormatting] = useState({
    fontSize: 16,
    textAlign: 'right' as 'left' | 'center' | 'right',
    fontWeight: 'normal' as 'normal' | 'bold',
    fontStyle: 'normal' as 'normal' | 'italic',
    lineHeight: 1.6
  });

  // Enhanced error handling states
  const [currentError, setCurrentError] = useState<ErrorInfo | null>(null);
  const [errorHistory, setErrorHistory] = useState<ErrorInfo[]>([]);
  
  // المراجع
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioPlayerRef = useRef<HTMLAudioElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const uploadXhrRef = useRef<XMLHttpRequest | null>(null);
  const editableTextRef = useRef<HTMLTextAreaElement>(null);

  // ثوابت التسجيل المحدثة لدعم 30 دقيقة
  const MAX_RECORDING_DURATION = 1800; // 30 دقيقة للمستخدم
  const WARNING_TIME = 1740; // 29 دقيقة تحذير
  const CHUNK_DURATION = 300; // 5 دقائق لكل قطعة للخدمة الخارجية
  const MAX_FILE_SIZE = 100 * 1024 * 1024 * 1024; // 200 ميجابايت للملف الكامل
  const CHUNK_SIZE_LIMIT = 1 * 1024 * 1024 * 1024; // 1 جيجابايت لكل قطعة

  // حا��ات الواجهة
  const [isDragOver, setIsDragOver] = useState(false);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [isOnlineMode, setIsOnlineMode] = useState(true);
  const [currentTab, setCurrentTab] = useState("upload");
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showAdvancedSettingsModal, setShowAdvancedSettingsModal] = useState(false);
  const [showVocabularyModal, setShowVocabularyModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  // حالات المعالجة المتقدمة
  const [isRealTimeProcessing, setIsRealTimeProcessing] = useState(false);
  const [processingQuality, setProcessingQuality] = useState<'fast' | 'balanced' | 'accurate'>('balanced');
  const [currentConversionId, setCurrentConversionId] = useState<string>('');

  // حالات التسجيل المتقدمة
  const [recordingStatus, setRecordingStatus] = useState<'ready' | 'recording' | 'paused' | 'stopped' | 'processing'>('ready');
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [isNearTimeLimit, setIsNearTimeLimit] = useState(false);
  const [microphonePermission, setMicrophonePermission] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [audioLevel, setAudioLevel] = useState(0);

  // حالات رفع الملفات المتقدمة
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  const [fileInfo, setFileInfo] = useState<{name: string, size: number, type: string, duration?: number} | null>(null);
  const [convertedText, setConvertedText] = useState<string>('');

  // حالات المعالجة المتقدمة للملفات الطويلة
  const [processingStage, setProcessingStage] = useState<'idle' | 'validating' | 'extracting' | 'chunking' | 'transcribing' | 'assembling'>('idle');
  const [chunksTotal, setChunksTotal] = useState(0);
  const [chunksCompleted, setChunksCompleted] = useState(0);
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number>(0);
  const [jobId, setJobId] = useState<string>('');

  // قوائم البيانات
  const languages = [
    { value: "auto", label: "الكشف التلقائي للغة", flag: "🌐", code: "auto", category: "auto" },

    // اللغا�� العربية الأكثر استخداماً
    { value: "ar", label: "العربية (فصحى)", flag: "🇸🇦", code: "ar-SA", category: "arabic" },
    { value: "ar-eg", label: "ال��ربية المصرية", flag: "🇪🇬", code: "ar-EG", category: "arabic" },
    { value: "ar-ae", label: "العربية الإماراتية", flag: "🇦🇪", code: "ar-AE", category: "arabic" },
    { value: "ar-kw", label: "العربية الكويتية", flag: "🇰🇼", code: "ar-KW", category: "arabic" },
    { value: "ar-lb", label: "العربية اللبنانية", flag: "🇱🇧", code: "ar-LB", category: "arabic" },
    { value: "ar-ma", label: "العربية المغربية", flag: "🇲🇦", code: "ar-MA", category: "arabic" },
    { value: "ar-jo", label: "العربية ا��أردنية", flag: "🇯🇴", code: "ar-JO", category: "arabic" },

    // اللغات العالمية الرئيسية
    { value: "en", label: "الإنجليزية (أمريكية)", flag: "🇺🇸", code: "en-US", category: "international" },
    { value: "en-gb", label: "الإنجليزية البريطانية", flag: "🇬🇧", code: "en-GB", category: "international" },
    { value: "fr", label: "الفرنسية", flag: "🇫🇷", code: "fr-FR", category: "international" },
    { value: "es", label: "الإسبانية", flag: "🇪🇸", code: "es-ES", category: "international" },
    { value: "de", label: "الألمانية", flag: "🇩🇪", code: "de-DE", category: "international" },
    { value: "it", label: "الإيطالية", flag: "🇮🇹", code: "it-IT", category: "international" },
    { value: "pt", label: "البرتغالية", flag: "🇧🇷", code: "pt-BR", category: "international" },
    { value: "ru", label: "الروسية", flag: "🇷🇺", code: "ru-RU", category: "international" },

    // اللغات الآسيوية
    { value: "zh", label: "الصينية", flag: "🇨🇳", code: "zh-CN", category: "asian" },
    { value: "ja", label: "اليابانية", flag: "🇯🇵", code: "ja-JP", category: "asian" },
    { value: "ko", label: "الكورية", flag: "���🇷", code: "ko-KR", category: "asian" },
    { value: "hi", label: "الهندية", flag: "🇮🇳", code: "hi-IN", category: "asian" },
    { value: "th", label: "التايلاندية", flag: "🇹🇭", code: "th-TH", category: "asian" },
    { value: "vi", label: "الفيتنامية", flag: "🇻🇳", code: "vi-VN", category: "asian" },

    // لغات إقليمية أخرى
    { value: "tr", label: "التركية", flag: "🇹🇷", code: "tr-TR", category: "regional" },
    { value: "ur", label: "الأردية", flag: "🇵🇰", code: "ur-PK", category: "regional" },
    { value: "fa", label: "الفارسية", flag: "🇮🇷", code: "fa-IR", category: "regional" },
    { value: "he", label: "العبرية", flag: "🇮🇱", code: "he-IL", category: "regional" },
    { value: "id", label: "الإندونيسي��", flag: "🇮🇩", code: "id-ID", category: "regional" },
    { value: "ms", label: "الماليزية", flag: "🇲🇾", code: "ms-MY", category: "regional" }
  ];

  const arabicDialects = [
    { value: "auto", label: "كشف اللهجة تلقائياً" },
    { value: "ar-SA", label: "السعودية (نجد)" },
    { value: "ar-SA-hejaz", label: "ال��عودية (الحجاز)" },
    { value: "ar-SA-eastern", label: "السعودية (الشرقية)" },
    { value: "ar-EG", label: "المصرية" },
    { value: "ar-AE", label: "الإماراتية" },
    { value: "ar-KW", label: "الكويتية" },
    { value: "ar-QA", label: "القطرية" },
    { value: "ar-BH", label: "البحرينية" },
    { value: "ar-OM", label: "العمانية" },
    { value: "ar-LB", label: "اللبنانية" },
    { value: "ar-SY", label: "السورية" },
    { value: "ar-JO", label: "الأردنية" },
    { value: "ar-PS", label: "الفلسطينية" },
    { value: "ar-IQ", label: "العراقية" },
    { value: "ar-MA", label: "المغربية" },
    { value: "ar-TN", label: "��لتونسية" },
    { value: "ar-DZ", label: "الجزائرية" },
    { value: "ar-LY", label: "الليبية" },
    { value: "ar-SD", label: "السودانية" }
  ];

  const speakerColors = [
    "#3B82F6", "#EF4444", "#10B981", "#F59E0B",
    "#8B5CF6", "#EC4899", "#06B6D4", "#84CC16",
    "#F97316", "#6366F1", "#14B8A6", "#F59E0B"
  ];

  // ✨ Enhanced System Status with unified start button logic
  const getSystemStatus = useCallback((): SystemStatus => {
    const canStartRecording = systemState === 'idle';
    const canStartUpload = systemState === 'idle';
    const canStartProcessing = (systemState === 'idle' && (uploadedFile || recordedBlob)) || systemState === 'completed';

    let statusMessage = '';
    let actionInProgress = '';

    switch (systemState) {
      case 'idle':
        if (uploadedFile || recordedBlob) {
          statusMessage = 'جاهز - يمكنك بدء التحويل';
        } else {
          statusMessage = 'جاه�� - يمكنك بدء التسجيل أو رفع ملف';
        }
        break;
      case 'recording':
        statusMessage = 'جاري التسجيل المباشر...';
        actionInProgress = 'التسجيل المباشر';
        break;
      case 'uploading':
        statusMessage = 'جاري رفع الملف...';
        actionInProgress = 'رفع الملف';
        break;
      case 'processing':
        statusMessage = activeService === 'recording'
          ? 'جاري معالجة التسجيل...'
          : 'جاري معالجة الملف المرفوع...';
        actionInProgress = activeService === 'recording' ? 'معالجة التسجيل' : 'معالجة الملف';
        break;
      case 'error':
        statusMessage = 'حدث خطأ - يمكنك ��لمحاولة مرة أخرى';
        break;
      case 'completed':
        statusMessage = 'تم التحويل بنجاح!';
        break;
      default:
        statusMessage = 'حالة غير معروفة';
    }

    return {
      state: systemState,
      activeService,
      canStartRecording,
      canStartUpload,
      canStartProcessing,
      statusMessage,
      actionInProgress
    };
  }, [systemState, activeService, uploadedFile, recordedBlob]);

  const updateSystemState = useCallback((newState: SystemState, service?: 'recording' | 'upload') => {
    setSystemState(newState);
    if (service) {
      setActiveService(service);
    } else if (newState === 'idle' || newState === 'completed') {
      setActiveService('none');
    }
  }, []);

  // وظائف حفظ وتحميل الإعدادات
  const saveUserPreferences = useCallback(() => {
    try {
      const preferencesToSave = {
        ...userPreferences,
        favoriteSettings: transcriptionSettings
      };
      localStorage.setItem('speechToText_userPreferences', JSON.stringify(preferencesToSave));
      localStorage.setItem('speechToText_transcriptionSettings', JSON.stringify(transcriptionSettings));
    } catch (error) {
      console.error('خطأ في حفظ الإعدادات:', error);
    }
  }, [userPreferences, transcriptionSettings]);

  const loadUserPreferences = useCallback(() => {
    try {
      const savedPreferences = localStorage.getItem('speechToText_userPreferences');
      const savedTranscriptionSettings = localStorage.getItem('speechToText_transcriptionSettings');

      if (savedPreferences) {
        const parsedPreferences = JSON.parse(savedPreferences);
        setUserPreferences(parsedPreferences);
      }

      if (savedTranscriptionSettings) {
        const parsedSettings = JSON.parse(savedTranscriptionSettings);
        setTranscriptionSettings(parsedSettings);
      }
    } catch (error) {
      console.error('خطأ في تحميل الإعدادات:', error);
    }
  }, []);

  const saveConversionToHistory = useCallback((conversion: Omit<ConversionHistory, 'id' | 'timestamp'>) => {
    const newConversion: ConversionHistory = {
      ...conversion,
      id: Date.now().toString(),
      timestamp: new Date()
    };

    setConversionHistory(prev => [newConversion, ...prev.slice(0, 49)]); // Keep last 50 conversions

    // Save to localStorage
    try {
      const updatedHistory = [newConversion, ...conversionHistory.slice(0, 49)];
      localStorage.setItem('speechToText_conversionHistory', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('خطأ في حفظ سجل التحويل:', error);
    }
  }, [conversionHistory]);

  const loadConversionHistory = useCallback(() => {
    try {
      const savedHistory = localStorage.getItem('speechToText_conversionHistory');
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory);
        setConversionHistory(parsedHistory);
      }
    } catch (error) {
      console.error('خطأ في تحميل سجل التحويل:', error);
    }
  }, []);

  // Enhanced error handling functions
  const handleError = useCallback((error: string | Error, code: string = 'UNKNOWN_ERROR', recoverable: boolean = true) => {
    const errorInfo: ErrorInfo = {
      code,
      message: typeof error === 'string' ? error : error.message,
      suggestion: getErrorSuggestion(code),
      recoverable,
      timestamp: new Date()
    };

    setCurrentError(errorInfo);
    setErrorHistory(prev => [errorInfo, ...prev.slice(0, 4)]); // Keep last 5 errors
    updateSystemState('error');
  }, [updateSystemState]);

  const getErrorSuggestion = (code: string): string => {
    switch (code) {
      case 'MICROPHONE_DENIED':
        return '��رجى السماح بالوصول للميكروفون من إعدادات المتصفح والمحاولة مرة أخرى.';
      case 'FILE_TOO_LARGE':
        return 'يرجى اختيار ملف أصغر أو ضغط الملف قبل الرفع.';
      case 'UNSUPPORTED_FORMAT':
        return 'يرجى استخدام ملف بصيغة مدعومة (MP3, WAV, MP4, AVI).';
      case 'NETWORK_ERROR':
        return 'يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.';
      case 'PROCESSING_FAILED':
        return 'فشل في معالجة الملف. يرجى المحاولة مع ملف آخر أو التواصل مع الدعم.';
      default:
        return 'يرجى المحاولة مرة أخرى أو التواصل مع الدعم الفني إذا استمرت المشكلة.';
    }
  };

  const clearError = useCallback(() => {
    setCurrentError(null);
    updateSystemState('idle');
  }, [updateSystemState]);

  const resetSystem = useCallback(() => {
    updateSystemState('idle');
    setIsRecording(false);
    setIsPaused(false);
    setRecordingTime(0);
    setIsProcessing(false);
    setProcessingProgress(0);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setProcessingStage('idle');
    clearError();
  }, [updateSystemState, clearError]);

  const handleServiceConflict = useCallback((attemptedService: 'recording' | 'upload') => {
    const status = getSystemStatus();
    if (!status.canStartRecording && attemptedService === 'recording') {
      handleError(
        `لا يمكن بدء التسجيل المباشر أثناء ${status.actionInProgress}. يرجى الانتظار حتى اكتمال العملية الحالية أو إلغاؤها.`,
        'SERVICE_CONFLICT',
        true
      );
      return false;
    }
    if (!status.canStartUpload && attemptedService === 'upload') {
      handleError(
        `لا يم��ن رفع ��لف أثناء ${status.actionInProgress}. يرجى الانتظار حتى اكتمال العملية الحالية أو إلغاؤها.`,
        'SERVICE_CONFLICT',
        true
      );
      return false;
    }
    return true;
  }, [getSystemStatus, handleError]);

  // Enhanced processing stage visualization
  const renderProcessingStagesIndicator = () => {
    const activeStage = processingStages.find(stage => stage.isActive);
    const completedStages = processingStages.filter(stage => stage.isCompleted);
    const totalProgress = completedStages.length / processingStages.length * 100;

    if (!isProcessing && completedStages.length === 0) return null;

    return (
      <Card className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-700">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Overall Progress Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-800 dark:text-purple-200">
                    {activeStage ? `${activeStage.name} جاري التشغيل...` : 'تم الانتهاء من المعالجة'}
                  </h3>
                  <p className="text-sm text-purple-600 dark:text-purple-400">
                    مرحلة {completedStages.length + (activeStage ? 1 : 0)} من {processingStages.length}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                  {Math.round(totalProgress)}%
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400">مكتمل</div>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="space-y-2">
              <Progress value={totalProgress} className="h-3 bg-purple-100 dark:bg-purple-900" />
              {activeStage && (
                <div className="text-sm text-purple-700 dark:text-purple-300 flex items-center gap-2">
                  <span className="animate-pulse">{activeStage.icon}</span>
                  {activeStage.description}
                  {activeStage.estimatedDuration && (
                    <span className="text-xs bg-purple-200 dark:bg-purple-800 px-2 py-1 rounded">
                      ~{activeStage.estimatedDuration} ثانية
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Detailed Stages Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              {processingStages.map((stage, index) => (
                <div 
                  key={stage.id}
                  className={`p-3 rounded-lg border transition-all duration-300 ${
                    stage.isCompleted 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700'
                      : stage.isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 ring-2 ring-blue-400'
                      : stage.hasError
                      ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700'
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">
                      {stage.isCompleted ? '✅' : stage.isActive ? '⏳' : stage.hasError ? '❌' : stage.icon}
                    </span>
                    <span className={`text-sm font-medium ${
                      stage.isCompleted ? 'text-green-700 dark:text-green-300' :
                      stage.isActive ? 'text-blue-700 dark:text-blue-300' :
                      stage.hasError ? 'text-red-700 dark:text-red-300' :
                      'text-gray-600 dark:text-gray-400'
                    }`}>
                      {stage.name}
                    </span>
                  </div>
                  
                  {stage.isActive && stage.progress > 0 && (
                    <div className="mt-2">
                      <Progress value={stage.progress} className="h-1" />
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        {Math.round(stage.progress)}%
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Enhanced unified start button logic
  const renderUnifiedStartButton = () => {
    const status = getSystemStatus();
    const hasInputReady = uploadedFile || recordedBlob;
    const isProcessingActive = isProcessing || systemState === 'processing';
    
    if (!status.canStartProcessing && !hasInputReady) {
      return null; // Don't show button if no input available
    }

    const getButtonState = () => {
      if (isProcessingActive) {
        return {
          text: 'جاري التحويل...',
          icon: <Loader2 className="h-6 w-6 animate-spin" />,
          disabled: true,
          className: 'bg-gradient-to-r from-purple-500 to-blue-600'
        };
      }
      
      if (hasInputReady && status.canStartProcessing) {
        return {
          text: 'بدء التحويل الذكي',
          icon: <Wand2 className="h-6 w-6" />,
          disabled: false,
          className: 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 transform hover:scale-105'
        };
      }

      return {
        text: 'يرجى رفع ملف أو إجراء تسجيل أولاً',
        icon: <AlertTriangle className="h-6 w-6" />,
        disabled: true,
        className: 'bg-gray-400 cursor-not-allowed'
      };
    };

    const buttonState = getButtonState();

    return (
      <div className="flex justify-center mb-8">
        <Button
          onClick={processTranscription}
          disabled={buttonState.disabled}
          size="lg"
          className={`px-12 py-6 text-xl font-bold text-white shadow-xl transition-all duration-300 ${buttonState.className}`}
          role="button"
          aria-label={buttonState.text}
          tabIndex={0}
        >
          <div className="flex items-center gap-3">
            {buttonState.icon}
            <span>{buttonState.text}</span>
          </div>
        </Button>
      </div>
    );
  };

  // Enhanced empty state with visual appeal
  const renderEmptyState = () => {
    if (editableText || convertedText) return null;

    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mb-6 shadow-lg">
          <FileInput className="h-12 w-12 text-blue-600 dark:text-blue-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
          لا توجد نتائج بعد
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md leading-relaxed">
          قم برفع ملف صوتي أو فيديو، أو سجّل مقطعاً صوتياً جديداً، ثم اضغط على زر "بدء التحويل الذكي" للحصول على النص
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={() => setCurrentTab("upload")}
            className="flex items-center gap-2 border-blue-300 text-blue-600 hover:bg-blue-50"
          >
            <Upload className="h-4 w-4" />
            رفع ملف
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentTab("recording")}
            className="flex items-center gap-2 border-purple-300 text-purple-600 hover:bg-purple-50"
          >
            <Mic className="h-4 w-4" />
            تسجيل جديد
          </Button>
        </div>
      </div>
    );
  };

  // Enhanced export options with better visibility
  const renderEnhancedExportOptions = () => {
    if (!editableText && !convertedText) return null;

    const exportOptions = [
      { format: 'txt', icon: FileText, label: 'نص عادي', description: 'ملف نصي بسيط' },
      { format: 'pdf', icon: Download, label: 'PDF', description: 'وثيقة محمولة' },
      { format: 'srt', icon: Video, label: 'ترجمة SRT', description: 'للفيديوهات' },
      { format: 'vtt', icon: Video, label: 'ترجمة VTT', description: 'للويب' },
      { format: 'json', icon: Database, label: 'JSON', description: 'بيانات منظمة' }
    ];

    return (
      <Card className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-200 dark:border-emerald-700">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-emerald-800 dark:text-emerald-200">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Download className="h-4 w-4 text-white" />
            </div>
            خيارات التصدير المتقدمة
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {exportOptions.map(({ format, icon: Icon, label, description }) => (
              <Button
                key={format}
                variant="outline"
                size="sm"
                onClick={() => enhancedExportTranscription(format)}
                className="flex flex-col items-center gap-2 h-auto py-4 px-3 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200"
                title={`تصدير كـ ${description}`}
              >
                <Icon className="h-5 w-5 text-emerald-600" />
                <div className="text-center">
                  <div className="font-medium text-sm">{label}</div>
                  <div className="text-xs text-gray-500">{description}</div>
                </div>
              </Button>
            ))}
          </div>
          
          <Separator className="my-4" />
          
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              size="sm"
              variant="outline"
              onClick={() => shareText('copy')}
              className="flex items-center gap-2 border-blue-300 text-blue-600 hover:bg-blue-50"
            >
              <Copy className="h-4 w-4" />
              نسخ النص
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={printWithOptions}
              className="flex items-center gap-2 border-indigo-300 text-indigo-600 hover:bg-indigo-50"
            >
              <FileText className="h-4 w-4" />
              طباعة
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsEditMode(!isEditMode)}
              className="flex items-center gap-2 border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              <Edit3 className="h-4 w-4" />
              {isEditMode ? 'إنهاء التحرير' : 'تحرير النص'}
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-2 border-green-300 text-green-600 hover:bg-green-50"
            >
              <Share2 className="h-4 w-4" />
              مشاركة النص
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Enhanced text editing with direct editing
  const renderEditableTextArea = () => {
    const textToDisplay = editableText || convertedText || '';
    
    if (!textToDisplay) {
      return renderEmptyState();
    }

    return (
      <div className="space-y-4">
        {/* Text Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {textToDisplay.trim().split(/\s+/).filter(word => word.length > 0).length}
            </div>
            <div className="text-blue-700 dark:text-blue-300">كلمة</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {textToDisplay.length}
            </div>
            <div className="text-green-700 dark:text-green-300">حرف</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {speakers.length || 1}
            </div>
            <div className="text-purple-700 dark:text-purple-300">متحدث</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {Math.round(overallConfidence) || 95}%
            </div>
            <div className="text-orange-700 dark:text-orange-300">دقة</div>
          </div>
        </div>

        {/* Editable Text Area */}
        <div className="relative">
          {isEditMode ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                <div className="flex items-center gap-2">
                  <Edit3 className="h-4 w-4 text-amber-600" />
                  <span className="text-sm font-medium text-amber-800 dark:text-amber-200">
                    وضع التحرير نشط - يمكنك تعديل النص مباشرة
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      setEditableText(convertedText || '');
                      alert('تم إعادة تعيين النص إلى النسخة الأصلية! 🔄');
                    }}
                    variant="outline"
                    className="border-amber-300 text-amber-600 hover:bg-amber-50"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      setIsEditMode(false);
                      alert('تم حفظ التعديلات! 💾');
                    }}
                    className="bg-green-600 text-white hover:bg-green-700"
                  >
                    <Save className="h-3 w-3 mr-1" />
                    حفظ
                  </Button>
                </div>
              </div>
              <Textarea
                ref={editableTextRef}
                value={editableText}
                onChange={(e) => setEditableText(e.target.value)}
                className="min-h-[300px] resize-y text-right bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                dir="rtl"
                placeholder="ابدأ بكتابة أو تعد��ل النص هنا..."
                style={{
                  fontSize: `${textFormatting.fontSize}px`,
                  textAlign: textFormatting.textAlign,
                  fontWeight: textFormatting.fontWeight,
                  fontStyle: textFormatting.fontStyle,
                  lineHeight: textFormatting.lineHeight
                }}
                role="textbox"
                aria-label="منطقة تحرير النص المحول"
                tabIndex={0}
              />
            </div>
          ) : (
            <div
              className="min-h-[300px] p-6 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-300 dark:border-gray-600 cursor-text hover:border-blue-400 transition-colors duration-200"
              onClick={() => setIsEditMode(true)}
              dir="rtl"
              style={{
                fontSize: `${textFormatting.fontSize}px`,
                textAlign: textFormatting.textAlign,
                fontWeight: textFormatting.fontWeight,
                fontStyle: textFormatting.fontStyle,
                lineHeight: textFormatting.lineHeight
              }}
              role="button"
              aria-label="اضغط للتحرير"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setIsEditMode(true);
                }
              }}
            >
              <div className="whitespace-pre-wrap text-gray-900 dark:text-gray-100">
                {textToDisplay}
              </div>
              {!isEditMode && (
                <div className="absolute top-4 left-4 opacity-0 hover:opacity-100 transition-opacity">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    <Edit3 className="h-3 w-3 mr-1" />
                    اضغط للتحرير
                  </Badge>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Enhanced error display component
  const renderErrorDisplay = () => {
    if (!currentError) return null;

    return (
      <Card className="mb-6 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="font-semibold text-red-800 dark:text-red-200 mb-1">
                  حدث خطأ - {currentError.code}
                </h3>
                <p className="text-red-700 dark:text-red-300 text-sm mb-2">
                  {currentError.message}
                </p>
                <p className="text-red-600 dark:text-red-400 text-sm bg-red-100 dark:bg-red-900/30 p-3 rounded">
                  <strong>الحل المقترح:</strong> {currentError.suggestion}
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  size="sm"
                  onClick={clearError}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  محاولة مرة أخرى
                </Button>
                {currentError.recoverable && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={resetSystem}
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    إعادة تعيين النظام
                  </Button>
                )}
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={clearError}
              className="text-red-500 hover:text-red-700 hover:bg-red-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Continue with the rest of the utility functions (format time, export functions, etc.)
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const formatSrtTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")},${ms.toString().padStart(3, "0")}`;
  };

  // Simplified processing function for demo purposes
  const processTranscription = useCallback(async () => {
    if (!uploadedFile && !recordedBlob) {
      handleError("يرج�� اختيار ملف أو تسجيل مقطع صوتي أولاً.", "NO_INPUT", true);
      return;
    }

    updateSystemState('processing', activeService);
    setIsProcessing(true);
    setProcessingProgress(0);
    setCurrentTab("results");

    try {
      // Simulate processing stages
      for (let i = 0; i < processingStages.length; i++) {
        const stage = processingStages[i];
        
        // Update stage status
        setProcessingStages(prev => prev.map((s, idx) => ({
          ...s,
          isActive: idx === i,
          isCompleted: idx < i,
          progress: idx === i ? 0 : (idx < i ? 100 : 0)
        })));

        // Simulate processing time
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setProcessingStages(prev => prev.map((s, idx) => 
            idx === i ? { ...s, progress } : s
          ));
        }
      }

      // Mark all stages as completed
      setProcessingStages(prev => prev.map(s => ({
        ...s,
        isActive: false,
        isCompleted: true,
        progress: 100
      })));

      // Set mock result
      const mockText = "مرحباً بكم في خدمة تحويل الصوت إلى نص المتطورة. هذا النظام يستخدم تقنيات الذكاء الاصطناعي المتقدمة لتحويل المحتوى الصوتي والمرئي إلى نصوص دقيقة وواضحة. يدعم النظام أكثر من 26 لغة ولهجة مختلفة، ويوفر ميزات متقدمة مثل تمييز المتحدثين وإزالة الضوضاء وتحسين جودة الصوت تلقائياً.";
      
      setEditableText(mockText);
      setConvertedText(mockText);
      setOverallConfidence(94);
      
      updateSystemState('completed');
      
    } catch (error) {
      handleError(error as Error, 'PROCESSING_FAILED', true);
    } finally {
      setIsProcessing(false);
    }
  }, [uploadedFile, recordedBlob, activeService, processingStages, updateSystemState, handleError]);

  // Export functions (simplified for demo)
  const exportTranscription = useCallback((format: string) => {
    const textToExport = editableText || convertedText || '';
    if (!textToExport) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    let content = textToExport;
    let filename = `transcription.${format}`;
    let mimeType = 'text/plain;charset=utf-8';

    if (format === 'json') {
      content = JSON.stringify({
        text: textToExport,
        language: detectedLanguage || transcriptionSettings.language,
        confidence: overallConfidence,
        timestamp: new Date().toISOString()
      }, null, 2);
      mimeType = 'application/json;charset=utf-8';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    
    alert(`تم تصدير الملف بصيغة ${format.toUpperCase()} بنجاح! 📄`);
  }, [editableText, convertedText, detectedLanguage, transcriptionSettings.language, overallConfidence]);

  const exportToPDF = async () => {
    const textToExport = editableText || convertedText || '';
    if (!textToExport) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    try {
      const element = document.createElement('div');
      element.style.direction = 'rtl';
      element.style.fontFamily = 'Arial, sans-serif';
      element.style.fontSize = '14px';
      element.style.lineHeight = '1.6';
      element.style.padding = '20px';
      element.style.maxWidth = '800px';
      element.style.backgroundColor = 'white';
      element.innerHTML = `
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 15px;">
          <h2 style="color: #333; margin: 0;">نتيجة تحويل الصوت إلى نص</h2>
          <p style="color: #666; margin: 10px 0 0 0;">تاريخ التصدير: ${new Date().toLocaleDateString('ar-SA')}</p>
        </div>
        <div style="white-space: pre-wrap; text-align: right;">${textToExport}</div>
      `;

      document.body.appendChild(element);

      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        allowTaint: true,
        useCORS: true
      });

      document.body.removeChild(element);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 30;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`نتيجة_التحويل_${new Date().toLocaleDateString('ar-SA').replace(/\//g, '-')}.pdf`);

      alert('تم تصدير ملف PDF بنجاح! 📄');

    } catch (error) {
      console.error('خطأ في تصدير PDF:', error);
      handleError('حدث خطأ أثناء تصدير PDF', 'PDF_EXPORT_ERROR', true);
    }
  };

  const printWithOptions = () => {
    const textToPrint = editableText || convertedText || '';
    if (!textToPrint) {
      alert('لا يوجد نص للطباعة');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html dir="rtl">
          <head>
            <title>نتيجة التحويل</title>
            <meta charset="UTF-8">
            <style>
              @media print {
                @page { size: A4; margin: 2cm; }
                body { font-family: 'Segoe UI', 'Tahoma', 'Arial', sans-serif; font-size: 12pt; line-height: 1.6; color: #000; direction: rtl; text-align: right; }
                .no-print { display: none !important; }
              }
              body { font-family: 'Segoe UI', 'Tahoma', 'Arial', sans-serif; padding: 20px; line-height: 1.6; direction: rtl; text-align: right; max-width: 800px; margin: 0 auto; }
              .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 15px; }
              .header h2 { margin: 0; color: #333; font-size: 18pt; }
              .header p { margin: 10px 0 0 0; color: #666; font-size: 12pt; }
              .content { white-space: pre-wrap; font-size: 12pt; line-height: 1.8; }
              .print-options { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; border-radius: 5px; background: #f9f9f9; }
              .print-button { background: #007cba; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin: 5px; font-size: 14px; }
              .print-button:hover { background: #005a87; }
            </style>
          </head>
          <body>
            <div class="print-options no-print">
              <h3>خيارات الطباعة</h3>
              <button class="print-button" onclick="window.print()">طباعة الآن</button>
              <button class="print-button" onclick="window.close()">إغلاق</button>
              <p><strong>نصائح للطباعة:</strong></p>
              <ul>
                <li>تأكد من تعيين الطابعة على "وضع الجودة العالية"</li>
                <li>اختر حجم الورق A4</li>
                <li>تأكد من وجود حبر كافي في الطابعة</li>
              </ul>
            </div>
            <div class="header">
              <h2>نتيجة تحويل الصوت إلى نص</h2>
              <p>تاريخ الطباعة: ${new Date().toLocaleDateString('ar-SA')}</p>
              <p>الوقت: ${new Date().toLocaleTimeString('ar-SA')}</p>
            </div>
            <div class="content">${textToPrint}</div>
          </body>
        </html>
      `);
      printWindow.document.close();

      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
        }, 500);
      };
    }
  };

  // Enhanced share functions
  const shareText = async (method: string) => {
    const textToShare = editableText || convertedText || '';
    if (!textToShare) {
      alert('لا يوجد نص للمشاركة');
      return;
    }

    switch (method) {
      case 'copy':
        try {
          await navigator.clipboard.writeText(textToShare);
          alert('تم نسخ النص إلى الحافظة بنجاح! 📋');
        } catch (error) {
          // Fallback for older browsers
          const textArea = document.createElement('textarea');
          textArea.value = textToShare;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert('تم نسخ النص إلى الحافظة! 📋');
        }
        break;

      case 'email':
        const emailSubject = encodeURIComponent('نتيجة تحويل الصوت إلى نص');
        const emailBody = encodeURIComponent(`مرحباً،\n\nإليك النص المحول من الصوت:\n\n${textToShare}\n\nتم إنشاؤه بواسطة خدمة تحويل الصوت إلى نص المتطورة.`);
        window.open(`mailto:?subject=${emailSubject}&body=${emailBody}`);
        break;

      case 'native':
        if (navigator.share) {
          try {
            await navigator.share({
              title: 'نتيجة تحويل الصوت إلى نص',
              text: textToShare
            });
          } catch (error) {
            console.log('Native sharing cancelled or failed');
          }
        } else {
          // Fallback to copy
          await shareText('copy');
        }
        break;

      default:
        console.log('Unknown share method:', method);
    }
    setShowShareModal(false);
  };

  // Enhanced export with real format support
  const enhancedExportTranscription = (format: string) => {
    const textToExport = editableText || convertedText || '';
    if (!textToExport) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    const timestamp = new Date().toISOString().slice(0, 10);
    let content = textToExport;
    let filename = `نص_محول_${timestamp}`;
    let mimeType = 'text/plain;charset=utf-8';

    switch (format.toLowerCase()) {
      case 'txt':
        filename += '.txt';
        break;

      case 'srt':
        filename += '.srt';
        mimeType = 'text/srt;charset=utf-8';
        content = convertToSRT(textToExport);
        break;

      case 'vtt':
        filename += '.vtt';
        mimeType = 'text/vtt;charset=utf-8';
        content = convertToVTT(textToExport);
        break;

      case 'json':
        filename += '.json';
        mimeType = 'application/json;charset=utf-8';
        content = JSON.stringify({
          text: textToExport,
          language: detectedLanguage || transcriptionSettings.language,
          confidence: overallConfidence,
          timestamp: new Date().toISOString(),
          settings: {
            aiModel: transcriptionSettings.aiModel,
            language: transcriptionSettings.language,
            speakerDiarization: transcriptionSettings.speakerDiarization,
            includeTimestamps: transcriptionSettings.includeTimestamps,
            profanityFilter: transcriptionSettings.profanityFilter
          },
          metadata: {
            fileInfo: fileInfo,
            conversionDate: new Date().toLocaleDateString('ar-SA'),
            wordCount: textToExport.split(/\s+/).length,
            characterCount: textToExport.length
          }
        }, null, 2);
        break;

      default:
        filename += '.txt';
    }

    // Create and download the file
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert(`تم تصدير الملف بصيغة ${format.toUpperCase()} بنجاح! 📄`);
    setShowShareModal(false);
  };

  // Helper function to convert text to SRT format
  const convertToSRT = (text: string): string => {
    const words = text.split(' ');
    const wordsPerSubtitle = 10;
    let srtContent = '';
    let subtitleIndex = 1;

    for (let i = 0; i < words.length; i += wordsPerSubtitle) {
      const subtitleWords = words.slice(i, i + wordsPerSubtitle);
      const startTime = formatSRTTime(i * 0.5); // 0.5 seconds per word
      const endTime = formatSRTTime((i + wordsPerSubtitle) * 0.5);

      srtContent += `${subtitleIndex}\n`;
      srtContent += `${startTime} --> ${endTime}\n`;
      srtContent += `${subtitleWords.join(' ')}\n\n`;
      subtitleIndex++;
    }

    return srtContent;
  };

  // Helper function to convert text to VTT format
  const convertToVTT = (text: string): string => {
    let vttContent = 'WEBVTT\n\n';
    const words = text.split(' ');
    const wordsPerSubtitle = 10;

    for (let i = 0; i < words.length; i += wordsPerSubtitle) {
      const subtitleWords = words.slice(i, i + wordsPerSubtitle);
      const startTime = formatVTTTime(i * 0.5);
      const endTime = formatVTTTime((i + wordsPerSubtitle) * 0.5);

      vttContent += `${startTime} --> ${endTime}\n`;
      vttContent += `${subtitleWords.join(' ')}\n\n`;
    }

    return vttContent;
  };

  // Time formatting helpers
  const formatSRTTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`;
  };

  const formatVTTTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
  };

  // History management functions
  const deleteHistoryItem = (id: string) => {
    setConversionHistory(prev => prev.filter(item => item.id !== id));
    // Update localStorage
    const updatedHistory = conversionHistory.filter(item => item.id !== id);
    localStorage.setItem('speechToText_conversionHistory', JSON.stringify(updatedHistory));
  };

  const restoreFromHistory = (item: ConversionHistoryItem) => {
    if (item.originalText) {
      setEditableText(item.originalText);
      setConvertedText(item.originalText);
      setOverallConfidence(item.confidence);
      setDetectedLanguage(item.language);
      setTranscriptionSettings(item.settings);
      setShowHistory(false);
      setCurrentTab('results');
      alert('تم استعادة النص من السجل بنجاح! ✅');
    }
  };

  // File handling functions (simplified)
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!handleServiceConflict('upload')) {
      if (event.target) event.target.value = "";
      return;
    }

    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      const allowedTypes = [
        // Audio formats - highest priority
        'audio/mp3', 'audio/mpeg', 'audio/wav', 'audio/flac', 'audio/aac', 'audio/m4a',
        // Additional audio formats
        'audio/ogg', 'audio/vorbis', 'audio/x-ms-wma', 'audio/aiff', 'audio/x-aiff',
        'audio/amr', 'audio/ape', 'audio/opus', 'audio/basic', 'audio/au',
        'audio/midi', 'audio/mid',
        // Video formats - highest priority
        'video/mp4', 'video/avi', 'video/quicktime', 'video/x-msvideo', 'video/x-matroska',
        // Additional video formats
        'video/x-ms-wmv', 'video/x-flv', 'video/webm', 'video/mpeg', 'video/3gpp',
        'video/MP2T', 'video/mp2t', 'video/vob'
      ];
      const fileExtension = file.name.toLowerCase().split('.').pop();
      const allowedExtensions = [
        // Audio extensions - highest priority (*)
        'mp3', 'wav', 'flac', 'aac', 'm4a',
        // Additional audio extensions
        'ogg', 'wma', 'aiff', 'amr', 'ape', 'opus', 'au', 'mid', 'midi',
        // Video extensions - highest priority (*)
        'mp4', 'avi', 'mov', 'mkv',
        // Additional video extensions
        'wmv', 'flv', 'webm', 'mpeg', 'mpg', '3gp', 'ts', 'mts', 'm2ts', 'vob'
      ];

      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension || '')) {
        handleError("نوع الملف غي�� مدعوم. الأنواع المدعومة: MP3*, WAV*, FLAC*, AAC*, M4A*, OGG, WMA, AIFF, AMR, APE, Opus, AU, MIDI (للصوت) و MP4*, AVI*, MOV*, MKV*, WMV, FLV, WebM, MPEG, 3GP, TS, VOB (للفيدي��). النجمة (*) تشير للأولوية القصوى", "UNSUPPORTED_FORMAT", true);
        if (event.target) event.target.value = "";
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        handleError(`حجم الملف كبير جداً (${(file.size / 1024 / 1024).toFixed(2)} MB). الحد الأقصى المسموح هو ${MAX_FILE_SIZE / 1024 / 1024} ميجابايت.`, "FILE_TOO_LARGE", true);
        if (event.target) event.target.value = "";
        return;
      }

      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type
      });

      setUploadedFile(file);
      setAudioUrl(URL.createObjectURL(file));
      updateSystemState('idle', 'upload');
      alert(`تم ��فع الملف بنجاح! 📁\nاسم الملف: ${file.name}\nالحجم: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
    }
  };

  const removeUploadedFile = useCallback(() => {
    setUploadedFile(null);
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setFileInfo(null);
    setConvertedText('');
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl('');
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    updateSystemState('idle');
  }, [audioUrl, updateSystemState]);

  // Recording functions (simplified)
  const startRecording = useCallback(async () => {
    if (!handleServiceConflict('recording')) {
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicrophonePermission('granted');

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';

      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        setRecordedBlob(audioBlob);
        setAudioUrl(URL.createObjectURL(audioBlob));
        setUploadedFile(new File([audioBlob], 'recording.webm', { type: mimeType }));
        setRecordingStatus('stopped');
        stream.getTracks().forEach(track => track.stop());
        updateSystemState('idle', 'recording');
        alert(`تم الانتهاء من التسجيل بنجاح! 🎤\nالمدة: ${formatTime(recordingTime)}`);
      };

      mediaRecorderRef.current.start(1000);
      setIsRecording(true);
      setRecordingStatus('recording');
      setRecordingTime(0);
      updateSystemState('recording', 'recording');

      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          const newTime = prev + 1;
          if (newTime >= MAX_RECORDING_DURATION) {
            stopRecording();
            alert("تم إيقاف التسجيل تلقائياً بعد الوصول للحد الأقصى (30 دقيقة).");
            return MAX_RECORDING_DURATION;
          }
          return newTime;
        });
      }, 1000);

    } catch (error: any) {
      setMicrophonePermission('denied');
      if (error.name === 'NotAllowedError') {
        handleError("تم رفض الإذن للوصول إلى الميكروفون. يُرجى السماح بالوصول من إعدادات المتصفح.", "MICROPHONE_DENIED", true);
      } else {
        handleError(`فشل في بدء التسجيل: ${error.message}`, "RECORDING_FAILED", true);
      }
    }
  }, [recordingTime, handleServiceConflict, updateSystemState, handleError]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && (recordingStatus === 'recording' || recordingStatus === 'paused')) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setRecordingStatus('processing');

      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  }, [recordingStatus]);

  const discardRecording = useCallback(() => {
    if (recordedBlob) {
      URL.revokeObjectURL(audioUrl);
    }
    setRecordedBlob(null);
    setAudioUrl("");
    setUploadedFile(null);
    setRecordingTime(0);
    setRecordingStatus('ready');
    setIsNearTimeLimit(false);
    setAudioLevel(0);

    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }

    updateSystemState('idle');
  }, [recordedBlob, audioUrl, updateSystemState]);

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (getSystemStatus().canStartUpload) {
      setIsDragOver(true);
    }
  }, [getSystemStatus]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (!handleServiceConflict('upload')) {
      return;
    }

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('audio/') || file.type.startsWith('video/')) {
        setUploadedFile(file);
        setAudioUrl(URL.createObjectURL(file));
        setFileInfo({
          name: file.name,
          size: file.size,
          type: file.type
        });
        updateSystemState('idle', 'upload');
        alert(`تم رفع الملف بنجاح! 📁`);
      } else {
        handleError("يرجى اختيار ملف صوتي أو فيديو صالح", "UNSUPPORTED_FORMAT", true);
      }
    }
  }, [handleServiceConflict, updateSystemState, handleError]);

  // تحميل الإعدادات عند بدء التشغيل
  useEffect(() => {
    loadUserPreferences();
    loadConversionHistory();
  }, [loadUserPreferences, loadConversionHistory]);

  // حفظ الإعدادات تلقائياً عند التغيير
  useEffect(() => {
    if (userPreferences.autoSave) {
      saveUserPreferences();
    }
  }, [transcriptionSettings, userPreferences, saveUserPreferences]);

  // Cleanup effects
  useEffect(() => {
    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  return (
    <div className="min-h-screen bg-slate-50 p-4" role="main" aria-label="خدمة تحويل الصوت إلى نص">
      {/* Enhanced Header */}
      <div className="text-center mb-8 relative">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            🎤 خدمة تحويل الصوت إلى نص المتطورة
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            تحويل التسجيلات الصوتية أ�� مقاطع الفيديو إلى نصوص مكتوبة بدقة عالية باستخدام الذكاء الاصطناعي
          </p>
        </div>

        {/* Service Control Panel */}
        <div className="absolute top-0 left-0 flex gap-2">
          <Button
            onClick={() => {
              setEditableText('');
              setConvertedText('');
              setUploadedFile(null);
              setRecordedBlob(null);
              setFileInfo(null);
              if (audioUrl) {
                URL.revokeObjectURL(audioUrl);
                setAudioUrl('');
              }
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
              updateSystemState('idle');
              setCurrentTab('upload');
            }}
            variant="outline"
            size="sm"
            className="bg-white text-orange-600 border-orange-300 hover:bg-orange-50 shadow-lg"
            title="بدء عملية جديدة"
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            جديد
          </Button>

          <Button
            onClick={() => {
              window.location.href = '/';
            }}
            variant="outline"
            size="sm"
            className="bg-white text-red-600 border-red-300 hover:bg-red-50 shadow-lg"
            title="الخروج من الخدمة"
          >
            <X className="h-4 w-4 mr-1" />
            خروج
          </Button>
        </div>
      </div>

      {/* Conversion Status Bar */}
      <div className="max-w-7xl mx-auto mb-6">
        <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <h3 className="font-semibold text-gray-800">إحصائيات التحويل</h3>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>مكتمل: {conversionHistory.filter(h => h.status === 'completed').length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <span>قيد المعالجة: {conversionHistory.filter(h => h.status === 'processing').length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>خطأ: {conversionHistory.filter(h => h.status === 'error').length}</span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => setShowHistory(true)}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <Eye className="h-4 w-4" />
                عرض سجل التحويل
              </Button>
            </div>

            {/* Quick Filter Buttons */}
            <div className="flex items-center gap-2">
              {[
                { key: 'all', label: 'الكل', count: conversionHistory.length, color: 'bg-gray-100' },
                { key: 'completed', label: 'مكتمل', count: conversionHistory.filter(h => h.status === 'completed').length, color: 'bg-green-100' },
                { key: 'processing', label: 'قيد المعالجة', count: conversionHistory.filter(h => h.status === 'processing').length, color: 'bg-blue-100' },
                { key: 'error', label: 'خطأ', count: conversionHistory.filter(h => h.status === 'error').length, color: 'bg-red-100' }
              ].map(({ key, label, count, color }) => (
                <Button
                  key={key}
                  variant={historyFilter === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setHistoryFilter(key as any);
                    if (count > 0) setShowHistory(true);
                  }}
                  className={`flex items-center gap-2 ${historyFilter === key ? '' : color}`}
                  disabled={count === 0}
                >
                  {label}
                  <Badge variant="secondary" className="text-xs">
                    {count}
                  </Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status Display */}
      <div className="max-w-7xl mx-auto mb-6">
        <Card className={`transition-all duration-300 ${
          systemState === 'error'
            ? 'border-red-300 bg-red-50'
            : systemState === 'completed'
            ? 'border-green-300 bg-green-50'
            : 'border-blue-300 bg-blue-50'
        }`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  systemState === 'idle' ? 'bg-green-500' :
                  systemState === 'error' ? 'bg-red-500' :
                  systemState === 'completed' ? 'bg-blue-500' :
                  'bg-yellow-500 animate-pulse'
                }`} />
                <span className="font-medium text-gray-800">
                  {getSystemStatus().statusMessage}
                </span>
              </div>
              {systemState === 'completed' ? (
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setShowShareModal(true)}
                    size="sm"
                    variant="outline"
                    className="text-green-600 border-green-300 hover:bg-green-50"
                  >
                    <Share2 className="h-4 w-4 mr-1" />
                    مشاركة
                  </Button>
                  <Button
                    onClick={() => {
                      if (uploadedFile || recordedBlob) {
                        processTranscription();
                      }
                    }}
                    size="sm"
                    variant="outline"
                    className="text-blue-600 border-blue-300 hover:bg-blue-50"
                    disabled={!uploadedFile && !recordedBlob}
                  >
                    <Wand2 className="h-4 w-4 mr-1" />
                    إعادة معالجة
                  </Button>
                  <Button
                    onClick={resetSystem}
                    size="sm"
                    variant="outline"
                    className="text-orange-600 border-orange-300 hover:bg-orange-50"
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    بدء جديد
                  </Button>
                </div>
              ) : systemState !== 'idle' && systemState !== 'error' && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={resetSystem}
                  className="text-red-600 border-red-300 hover:bg-red-50"
                >
                  <X className="h-4 w-4 mr-1" />
                  إلغاء العملية
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error Display */}
      <div className="max-w-7xl mx-auto">
        {renderErrorDisplay()}
      </div>

      {/* Main Interface */}
      <div className="max-w-7xl mx-auto">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6" dir="rtl">
          <div className="flex items-start gap-4">
            {/* Enhanced Tab Navigation */}
            <TabsList className="grid w-full grid-cols-3 gap-4 h-auto p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
              <TabsTrigger
                value="upload"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
                role="tab"
                aria-selected={currentTab === "upload"}
                tabIndex={0}
              >
                <Upload className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">رفع الملفات</div>
                  <div className="text-sm opacity-80">ملفات صوتية وفيديو</div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="recording"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-purple-300 dark:border-purple-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 min-h-[100px] data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-600 data-[state=active]:shadow-xl"
                dir="rtl"
                role="tab"
                aria-selected={currentTab === "recording"}
                tabIndex={0}
              >
                <Mic className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">التسجيل المباش��</div>
                  <div className="text-sm opacity-80">تسجيل مباشر من الميكروفون</div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="results"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-green-300 dark:border-green-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 min-h-[100px] data-[state=active]:bg-green-600 data-[state=active]:text-white data-[state=active]:border-green-600 data-[state=active]:shadow-xl"
                dir="rtl"
                role="tab"
                aria-selected={currentTab === "results"}
                tabIndex={0}
              >
                <FileText className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">النتائج والتحرير</div>
                  <div className="text-sm opacity-80">عرض وتحرير النص المحول</div>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* Action Icons */}
            <div className="flex flex-col gap-2 mr-4">
              <Button
                onClick={() => setShowGuidelinesModal(true)}
                variant="outline"
                size="sm"
                className="bg-white border-blue-300 text-blue-700 hover:bg-blue-50 flex items-center gap-2"
                title="الإرشادات وشروط الاستخدام"
                aria-label="فتح الإرشادات"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="text-xs">الإرشا��ات</span>
              </Button>

              <Button
                onClick={() => setShowAdvancedSettingsModal(true)}
                variant="outline"
                size="sm"
                className="bg-white border-blue-300 text-blue-700 hover:bg-blue-50 flex items-center gap-2"
                title="إعدادات التحويل المتقدمة"
                aria-label="فتح الإعدادات"
              >
                <Settings className="h-4 w-4" />
                <span className="text-xs">الإعدادات</span>
              </Button>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* Processing Stages Indicator - Shown in all tabs when active */}
          {renderProcessingStagesIndicator()}

          {/* Unified Start Button - Shown when input is ready */}
          {renderUnifiedStartButton()}

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6" role="tabpanel">
            <Card className={`overflow-hidden shadow-xl border-0 backdrop-blur-lg ${
              !getSystemStatus().canStartUpload
                ? 'bg-gray-200/80 dark:bg-gray-700/80 opacity-75'
                : 'bg-white/80 dark:bg-gray-800/80'
            }`}>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-3">
                  <Upload className={`h-6 w-6 text-blue-600 ${activeService === 'upload' ? 'animate-bounce' : ''}`} />
                  رفع الملفات الصوتية والمرئية
                  {activeService === 'upload' && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">نشط</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div
                  ref={dragRef}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                    !getSystemStatus().canStartUpload
                      ? 'border-gray-300 bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'
                      : isDragOver
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105'
                      : uploadedFile
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
                  }`}
                  role="button"
                  aria-label="منطقة رفع الملفات"
                  tabIndex={getSystemStatus().canStartUpload ? 0 : -1}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && getSystemStatus().canStartUpload) {
                      fileInputRef.current?.click();
                    }
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*,video/*,.mp3,.wav,.flac,.aac,.m4a,.ogg,.wma,.aiff,.amr,.ape,.opus,.au,.mid,.midi,.mp4,.avi,.mov,.mkv,.wmv,.flv,.webm,.mpeg,.mpg,.3gp,.ts,.mts,.m2ts,.vob"
                    onChange={handleFileChange}
                    className="hidden"
                    multiple={false}
                    aria-label="اختيار ملف للرفع"
                  />
                  
                  <div className="space-y-4">
                    <div className="flex justify-center gap-4">
                      <Music className="h-16 w-16 text-blue-500 animate-bounce" />
                      <Film className="h-16 w-16 text-purple-500 animate-bounce delay-100" />
                    </div>
                    
                    {uploadedFile ? (
                      <div className="text-green-600 dark:text-green-400 space-y-3">
                        <CheckCircle className="h-8 w-8 mx-auto" />
                        <div>
                          <p className="font-semibold">{uploadedFile.name}</p>
                          <p className="text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <Badge variant="outline">
                            {uploadedFile.type.startsWith('audio/') ? 'ملف صوتي' : 'ملف فيديو'}
                          </Badge>
                          <Badge variant="outline" className="bg-green-100 text-green-800">
                            ✅ جاهز للتحويل
                          </Badge>
                        </div>
                        <div className="flex gap-2 justify-center">
                          <Button
                            onClick={removeUploadedFile}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 ml-1" />
                            حذف الملف
                          </Button>
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            variant="outline"
                            size="sm"
                            className="text-blue-600 border-blue-300 hover:bg-blue-50"
                          >
                            <Upload className="h-4 w-4 ml-1" />
                            ملف جديد
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                          اسحب وأفلت الملف هنا أو انقر للاختيار
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          يدعم النظام جميع صيغ الصوت والفيديو الشائعة: MP3*, WAV*, FLAC*, AAC*, M4A*, OGG, WMA, AIFF, AMR (صوت) و MP4*, AVI*, MOV*, MKV*, WMV, FLV, WebM, MPEG (فيديو)
                        </p>
                        <Button
                          onClick={() => getSystemStatus().canStartUpload ? fileInputRef.current?.click() : null}
                          size="lg"
                          disabled={!getSystemStatus().canStartUpload}
                          className={`${
                            getSystemStatus().canStartUpload
                              ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
                              : 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-50'
                          }`}
                        >
                          <Upload className="mr-2 h-5 w-5" />
                          {getSystemStatus().canStartUpload ? 'اختيار ملف' : 'الرفع معطل'}
                        </Button>
                      </div>
                    )}
                  </div>

                  {isDragOver && (
                    <div className="absolute inset-0 bg-blue-500/20 rounded-xl flex items-center justify-center">
                      <div className="text-blue-600 text-2xl font-bold animate-pulse">
                        أفلت الملف هنا
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recording Tab */}
          <TabsContent value="recording" className="space-y-6" role="tabpanel">
            <Card className={`shadow-xl border-0 backdrop-blur-lg ${
              !getSystemStatus().canStartRecording
                ? 'bg-gray-200/80 dark:bg-gray-700/80 opacity-75'
                : 'bg-white/80 dark:bg-gray-800/80'
            }`}>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-3">
                  <Mic className={`h-6 w-6 text-purple-600 ${activeService === 'recording' ? 'animate-bounce' : ''}`} />
                  التسجيل المباشر من الميكروفون
                  {activeService === 'recording' && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">نشط</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 border-purple-300 dark:border-purple-600 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20">
                  
                  {/* Microphone Permission Error */}
                  {microphonePermission === 'denied' && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
                      <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <p className="text-red-700 dark:text-red-300 font-medium">تم رفض الإذن للوصول إلى الميكروفون</p>
                      <p className="text-sm text-red-600 dark:text-red-400 mt-1">يُرجى السماح بالوصول من إعدادات المتصفح وإعادة المحاولة</p>
                    </div>
                  )}

                  {/* Active Recording Interface */}
                  {(recordingStatus === 'recording' || recordingStatus === 'paused') && (
                    <div className="mb-6 relative">
                      <FloatingParticles count={8} />
                      <div className="relative inline-block">
                        <div className="h-32 w-32 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center animate-recording relative z-10">
                          <Mic className="h-16 w-16 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full animate-pulse-ring"></div>
                      </div>

                      <div className="mt-4 text-center">
                        <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                          {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                        </p>
                        <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">
                          {recordingStatus === 'recording' ? 'جاري التسجيل...' : 'تم إيقاف التسجيل مؤقتاً'}
                        </p>
                        {isNearTimeLimit && (
                          <p className="text-xs text-red-500 font-bold mt-2 animate-pulse">
                            تحذير: اقت��اب انتهاء الوقت المتاح!
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Recording Controls */}
                  {recordingStatus === 'ready' ? (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg">
                          <Mic className="h-10 w-10 text-white" />
                        </div>
                      </div>

                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        ابدأ التسجيل المباشر
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        يمكنك التسجيل لمدة تصل إلى 30 دقيقة بجودة عالية
                      </p>

                      <Button
                        onClick={startRecording}
                        size="lg"
                        disabled={!getSystemStatus().canStartRecording}
                        className={`w-full py-4 text-lg font-semibold transition-all duration-300 ${
                          getSystemStatus().canStartRecording
                            ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        aria-label="بدء تسجيل جديد"
                      >
                        <Mic className="mr-2 h-5 w-5" />
                        {getSystemStatus().canStartRecording ? 'بدء التسجيل' : 'التسجيل معطل'}
                      </Button>
                    </div>
                  ) : recordingStatus === 'stopped' ? (
                    <div className="space-y-4">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                      <h3 className="text-xl font-semibold text-green-700">تم الانتهاء من التسجيل!</h3>
                      <p className="text-gray-600">المدة: {formatTime(recordingTime)}</p>
                      <div className="flex gap-2 justify-center">
                        <Button
                          onClick={discardRecording}
                          variant="outline"
                          className="text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 ml-1" />
                          حذف التسجيل
                        </Button>
                        <Button
                          onClick={() => {
                            setRecordingStatus('ready');
                            setRecordingTime(0);
                          }}
                          variant="outline"
                          className="text-purple-600 border-purple-300 hover:bg-purple-50"
                        >
                          <Mic className="h-4 w-4 ml-1" />
                          تسجيل جديد
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        onClick={stopRecording}
                        variant="destructive"
                        size="lg"
                        className="px-8 py-4 text-lg"
                      >
                        <Square className="mr-3 h-6 w-6" />
                        إيقاف التسجيل
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6" role="tabpanel">
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-blue-600" />
                    النتائج والتحرير
                  </div>

                  {/* Service Control Buttons */}
                  {(uploadedFile || recordedBlob || editableText || convertedText) && (
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => {
                          setEditableText('');
                          setConvertedText('');
                          setUploadedFile(null);
                          setRecordedBlob(null);
                          setFileInfo(null);
                          if (audioUrl) {
                            URL.revokeObjectURL(audioUrl);
                            setAudioUrl('');
                          }
                          if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                          }
                          updateSystemState('idle');
                          setCurrentTab('upload');
                        }}
                        variant="outline"
                        size="sm"
                        className="text-orange-600 border-orange-300 hover:bg-orange-50"
                        title="بدء عملية جديدة"
                      >
                        <RotateCcw className="h-4 w-4 mr-1" />
                        جديد
                      </Button>

                      <Button
                        onClick={() => {
                          if (uploadedFile || recordedBlob) {
                            processTranscription();
                          }
                        }}
                        variant="outline"
                        size="sm"
                        className="text-blue-600 border-blue-300 hover:bg-blue-50"
                        title="إعادة معالجة الملف"
                        disabled={!uploadedFile && !recordedBlob}
                      >
                        <Wand2 className="h-4 w-4 mr-1" />
                        إعادة معالجة
                      </Button>

                      <Button
                        onClick={() => {
                          setEditableText('');
                          setConvertedText('');
                          setOverallConfidence(0);
                          setSpeakers([]);
                          setTranscriptionSegments([]);
                        }}
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-300 hover:bg-red-50"
                        title="حذف النتائج"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        حذف النتائج
                      </Button>
                    </div>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {renderEditableTextArea()}
              </CardContent>
            </Card>

            {/* Enhanced Export Options */}
            {renderEnhancedExportOptions()}
          </TabsContent>

        </Tabs>
      </div>

      {/* Audio Player (hidden but functional) */}
      {audioUrl && (
        <audio
          ref={audioPlayerRef}
          src={audioUrl}
          className="hidden"
          preload="metadata"
        />
      )}

      {/* Settings Modal - Simplified for demo */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>إعدادات التحويل</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowSettingsModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="auto-detect"
                    checked={transcriptionSettings.autoDetectLanguage}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        autoDetectLanguage: checked as boolean
                      }))
                    }
                  />
                  <Label htmlFor="auto-detect">الكشف التلقا��ي للغة</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="speaker-diarization"
                    checked={transcriptionSettings.speakerDiarization}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        speakerDiarization: checked as boolean
                      }))
                    }
                  />
                  <Label htmlFor="speaker-diarization">تمييز المتحدثين</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="timestamps"
                    checked={transcriptionSettings.includeTimestamps}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        includeTimestamps: checked as boolean
                      }))
                    }
                  />
                  <Label htmlFor="timestamps">تضمين الطو��بع الزمنية</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="confidence"
                    checked={transcriptionSettings.includeConfidence}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        includeConfidence: checked as boolean
                      }))
                    }
                  />
                  <Label htmlFor="confidence">عرض مستوى الثقة</Label>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowSettingsModal(false)}>
                  إغلاق
                </Button>
                <Button onClick={() => {
                  setShowSettingsModal(false);
                  alert('تم حفظ الإعدادات!');
                }}>
                  حفظ الإعدادات
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Guidelines Modal - Simplified for demo */}
      {showGuidelinesModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>الإرشادات وشروط الاستخدام</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowGuidelinesModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <Sparkles className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold">مرحباً بك في نظام التحويل الذكي</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-700">نصائح للحصول على أ��ضل النتائج</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      تأكد من وضوح النطق وجودة التسجيل
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      استخدم جودة عالية للحصول على أفضل النتائج
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      تجنب الضوضاء والأصوات الخلفية
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      اختر اللغة الصحيحة لضمان الدق��
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-purple-700">الملفات المدعومة</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-blue-50 p-3 rounded space-y-2">
                      <strong>ملفات صوتية:</strong>
                      <div className="text-xs space-y-1">
                        <div><strong>أولوية قصوى (*):</strong> MP3, WAV, FLAC, AAC, M4A</div>
                        <div><strong>مدعومة:</strong> OGG, WMA, AIFF, AMR, APE, Opus, AU, MIDI</div>
                      </div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded space-y-2">
                      <strong>ملفات فيديو:</strong>
                      <div className="text-xs space-y-1">
                        <div><strong>أولوية قصوى (*):</strong> MP4, AVI, MOV, MKV</div>
                        <div><strong>مدعومة:</strong> WMV, FLV, WebM, MPEG, 3GP, TS, VOB</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center pt-4">
                <Button onClick={() => setShowGuidelinesModal(false)}>
                  فهمت، ابدأ الاستخدام
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Enhanced Modals */}
      <SpeechToTextModals
        showSettingsModal={showAdvancedSettingsModal}
        setShowSettingsModal={setShowAdvancedSettingsModal}
        transcriptionSettings={transcriptionSettings}
        setTranscriptionSettings={setTranscriptionSettings}
        userPreferences={userPreferences}
        setUserPreferences={setUserPreferences}
        exportSettings={exportSettings}
        setExportSettings={setExportSettings}
        showVocabularyModal={showVocabularyModal}
        setShowVocabularyModal={setShowVocabularyModal}
        showShareModal={showShareModal}
        setShowShareModal={setShowShareModal}
        showHistory={showHistory}
        setShowHistory={setShowHistory}
        conversionHistory={conversionHistory}
        historyFilter={historyFilter}
        setHistoryFilter={setHistoryFilter}
        currentText={editableText || convertedText || ''}
        onSaveSettings={saveUserPreferences}
        onExportText={enhancedExportTranscription}
        onShareText={shareText}
        onDeleteHistoryItem={deleteHistoryItem}
        onRestoreFromHistory={restoreFromHistory}
      />
    </div>
  );
}
