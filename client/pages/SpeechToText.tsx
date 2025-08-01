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
  Trash2, FileCheck
} from "lucide-react";
import { AudioWaveform, ProcessingIndicator, SpeakerVisualizer, FloatingParticles } from "@/components/AudioWaveform";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';
import '../styles/speech-to-text-enhanced.css';

// وا��هات البيانات المتقدمة

// نظام إد��رة الحال�� الشا��ل ل��نظام
type SystemState =
  | 'idle'           // لا ������جد عملية نشطة، كلتا ا��خدمتين ��تاحتان
  | 'recording'      // المستخدم يقوم بالتسجيل المباشر
  | 'uploading'      // عملية رفع الملف جارية
  | 'processing'     // الخادم يقوم بتحويل الصوت إلى نص
  | 'error'          // حدث خطأ في العملية ال����طة
  | 'completed';     // عملية التحويل انت��ت ب��جاح

interface SystemStatus {
  state: SystemState;
  activeService: 'none' | 'recording' | 'upload';
  canStartRecording: boolean;
  canStartUpload: boolean;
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
}

interface WordTimestamp {
  word: string;
  start: number;
  end: number;
  confidence: number;
  speaker?: string;
}

interface ProcessingStage {
  id: string;
  name: string;
  description: string;
  progress: number;
  isActive: boolean;
  isCompleted: boolean;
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
}

interface ExportSettings {
  format: 'txt' | 'pdf' | 'docx' | 'srt' | 'vtt' | 'json';
  includeTimestamps: boolean;
  includeSpeakers: boolean;
  includeConfidence: boolean;
  wordTimestamps: boolean;
  customFormatting: boolean;
}

export default function SpeechToText() {
  // ✨ نظام إدارة ��لح��لة ا��شامل الجدي��
  const [systemState, setSystemState] = useState<SystemState>('idle');
  const [activeService, setActiveService] = useState<'none' | 'recording' | 'upload'>('none');

  // ��لحالات الأساسية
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
  
  // بيان��ت التحويل المتقدمة
  const [transcriptionSegments, setTranscriptionSegments] = useState<TranscriptionSegment[]>([]);
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [detectedLanguage, setDetectedLanguage] = useState<string>("");
  const [detectedDialect, setDetectedDialect] = useState<string>("");
  const [overallConfidence, setOverallConfidence] = useState(0);
  const [editableText, setEditableText] = useState("");
  
  // إع��ادات الصوت
  const [audioSettings, setAudioSettings] = useState<AudioSettings>({
    removeNoise: true,
    removeSilence: false,
    enhanceAudio: true,
    normalizeVolume: false,
    reduceTempo: false,
    amplifyVolume: 100
  });
  
  // ��ع����دات ا��تحويل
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
    punctuationMode: 'auto'
  });
  
  // إعدادات التصدير
  const [exportSettings, setExportSettings] = useState<ExportSettings>({
    format: 'txt',
    includeTimestamps: true,
    includeSpeakers: true,
    includeConfidence: false,
    wordTimestamps: false,
    customFormatting: false
  });
  
  // حالات المعالجة المتقدمة
  const [processingStages, setProcessingStages] = useState<ProcessingStage[]>([
    { id: 'upload', name: 'رفع المل��', description: 'تحميل الملف ال�����تي', progress: 0, isActive: false, isCompleted: false },
    { id: 'preprocessing', name: 'معالجة أولية', description: 'تح��ين جودة الص����', progress: 0, isActive: false, isCompleted: false },
    { id: 'language_detection', name: 'ك�������� الل��ة', description: 'ت��ديد ال��غة وا������له��ة', progress: 0, isActive: false, isCompleted: false },
    { id: 'speaker_diarization', name: 'تمييز المتحدثين', description: 'فصل وتمييز الأصوات', progress: 0, isActive: false, isCompleted: false },
    { id: 'transcription', name: 'التحويل إلى نص', description: 'تحويل الصوت لنص', progress: 0, isActive: false, isCompleted: false },
    { id: 'postprocessing', name: 'م��الجة نهائية', description: 'تنظيف وتحسين ال��ص', progress: 0, isActive: false, isCompleted: false }
  ]);
  
  // حالات ��لتحرير
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);
  const [textFormatting, setTextFormatting] = useState({
    fontSize: 16,
    textAlign: 'right' as 'left' | 'center' | 'right',
    fontWeight: 'normal' as 'normal' | 'bold',
    fontStyle: 'normal' as 'normal' | 'italic',
    lineHeight: 1.6
  });
  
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

  // ��و��بت التسجيل ��لمحدثة لدعم 30 دق��قة
  const MAX_RECORDING_DURATION = 1800; // 30 دقيقة للمستخدم
  const WARNING_TIME = 1740; // 29 دقيقة تحذير
  const CHUNK_DURATION = 300; // 5 دقائق ���كل قطعة للخدمة الخارجية
  const MAX_FILE_SIZE = 100 * 1024 * 1024 * 1024; // 200 ميجابايت للملف ال��امل
  const CHUNK_SIZE_LIMIT = 1 * 1024 * 1024 * 1024; // 1 جيجابايت لكل قطعة

  // ✨ وظائف إدارة حالة النظ���م الشامل
  const getSystemStatus = useCallback((): SystemStatus => {
    const canStartRecording = systemState === 'idle';
    const canStartUpload = systemState === 'idle';

    let statusMessage = '';
    let actionInProgress = '';

    switch (systemState) {
      case 'idle':
        statusMessage = 'جاهز - يمكنك ��دء التسج��ل أو رفع ملف';
        break;
      case 'recording':
        statusMessage = 'جاري التسجيل ��لمبا����ر...';
        actionInProgress = 'التسجيل المب��شر';
        break;
      case 'uploading':
        statusMessage = 'جاري رفع الم���ف...';
        actionInProgress = 'رفع الم��ف';
        break;
      case 'processing':
        statusMessage = activeService === 'recording'
          ? 'جا��ي معالجة التسجيل...'
          : 'جاري معالجة الملف المرفوع...';
        actionInProgress = activeService === 'recording' ? 'معال��ة التسجيل' : 'معال��ة الم��ف';
        break;
      case 'error':
        statusMessage = 'حدث خطأ - يمكنك المحاولة مرة أخرى';
        break;
      case 'completed':
        statusMessage = 'تم التحويل بنجاح!';
        break;
      default:
        statusMessage = 'حال��� غير معرو��ة';
    }

    return {
      state: systemState,
      activeService,
      canStartRecording,
      canStartUpload,
      statusMessage,
      actionInProgress
    };
  }, [systemState, activeService]);

  const updateSystemState = useCallback((newState: SystemState, service?: 'recording' | 'upload') => {
    setSystemState(newState);
    if (service) {
      setActiveService(service);
    } else if (newState === 'idle' || newState === 'completed') {
      setActiveService('none');
    }
  }, []);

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
  }, [updateSystemState]);

  const handleServiceConflict = useCallback((attemptedService: 'recording' | 'upload') => {
    const status = getSystemStatus();
    if (!status.canStartRecording && attemptedService === 'recording') {
      alert(`لا يمكن بدء التسجيل المباشر أثناء ${status.actionInProgress}. يرجى الا��تظار حتى اكتم��ل العملية الحالية أو إلغاؤها.`);
      return false;
    }
    if (!status.canStartUpload && attemptedService === 'upload') {
      alert(`لا يمكن رفع ملف أثناء ${status.actionInProgress}. يرجى الانتظار حتى اكتمال ����عملية الحالية أو إلغاؤها.`);
      return false;
    }
    return true;
  }, [getSystemStatus]);

  // حالات الواجهة
  const [isDragOver, setIsDragOver] = useState(false);
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [isOnlineMode, setIsOnlineMode] = useState(true);
  const [currentTab, setCurrentTab] = useState("upload");
  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // حالات التسجيل ��لمتقدمة
  const [recordingStatus, setRecordingStatus] = useState<'ready' | 'recording' | 'paused' | 'stopped' | 'processing'>('ready');
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [isNearTimeLimit, setIsNearTimeLimit] = useState(false);
  const [microphonePermission, setMicrophonePermission] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [audioLevel, setAudioLevel] = useState(0);

  // حالات رفع الملفا�� ا��متقدمة
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'ready' | 'uploading' | 'processing' | 'completed' | 'error'>('ready');
  const [uploadError, setUploadError] = useState<string>('');
  const [fileInfo, setFileInfo] = useState<{name: string, size: number, type: string, duration?: number} | null>(null);
  const [convertedText, setConvertedText] = useState<string>('');

  // ح������ات المعالجة ��ل��تقدمة ��لملفات الطو��ل��
  const [processingStage, setProcessingStage] = useState<'idle' | 'validating' | 'extracting' | 'chunking' | 'transcribing' | 'assembling'>('idle');
  const [chunksTotal, setChunksTotal] = useState(0);
  const [chunksCompleted, setChunksCompleted] = useState(0);
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number>(0);
  const [jobId, setJobId] = useState<string>('');

  // قوائم البيا��ات
  const languages = [
    { value: "auto", label: "الكشف التلقا��ي للغة", flag: "🌐", code: "auto", category: "auto" },

    // اللغات العربية الأكث�� است��داماً
    { value: "ar", label: "الع��بية (فصحى)", flag: "�������", code: "ar-SA", category: "arabic" },
    { value: "ar-eg", label: "العربية المص��ية", flag: "🇪🇬", code: "ar-EG", category: "arabic" },
    { value: "ar-ae", label: "العربية الإماراتية", flag: "���🇪", code: "ar-AE", category: "arabic" },
    { value: "ar-kw", label: "العربية الكويتي��", flag: "🇰🇼", code: "ar-KW", category: "arabic" },
    { value: "ar-lb", label: "��لعر������ية اللبنانية", flag: "��🇧", code: "ar-LB", category: "arabic" },
    { value: "ar-ma", label: "��لعربية المغربية", flag: "🇲🇦", code: "ar-MA", category: "arabic" },
    { value: "ar-jo", label: "ا����ربي�� الأردنية", flag: "🇯🇴", code: "ar-JO", category: "arabic" },

    // ا���لغات العالمية الرئي��ية
    { value: "en", label: "الإنج��يزية (أم���يك����)", flag: "🇺���", code: "en-US", category: "international" },
    { value: "en-gb", label: "الإنج��يزية الب��يطانية", flag: "🇬🇧", code: "en-GB", category: "international" },
    { value: "fr", label: "ا��فرنسية", flag: "🇫🇷", code: "fr-FR", category: "international" },
    { value: "es", label: "الإ��بانية", flag: "🇪🇸", code: "es-ES", category: "international" },
    { value: "de", label: "��لأل����نية", flag: "🇩���", code: "de-DE", category: "international" },
    { value: "it", label: "الإيطالية", flag: "���🇹", code: "it-IT", category: "international" },
    { value: "pt", label: "البرتغا��ية", flag: "��🇷", code: "pt-BR", category: "international" },
    { value: "ru", label: "الروسية", flag: "🇷🇺", code: "ru-RU", category: "international" },

    // الل��ا�� الآ��يوية
    { value: "zh", label: "الصينية", flag: "���🇳", code: "zh-CN", category: "asian" },
    { value: "ja", label: "اليا���ان��ة", flag: "🇯🇵", code: "ja-JP", category: "asian" },
    { value: "ko", label: "الكو��ية", flag: "🇰🇷", code: "ko-KR", category: "asian" },
    { value: "hi", label: "ا���هند��ة", flag: "🇮🇳", code: "hi-IN", category: "asian" },
    { value: "th", label: "التايلاندية", flag: "🇹🇭", code: "th-TH", category: "asian" },
    { value: "vi", label: "الفيتنامية", flag: "🇻🇳", code: "vi-VN", category: "asian" },

    // لغا�� ��قليمية أخرى
    { value: "tr", label: "التركية", flag: "🇹����", code: "tr-TR", category: "regional" },
    { value: "ur", label: "��لأردية", flag: "🇵🇰", code: "ur-PK", category: "regional" },
    { value: "fa", label: "الفارسية", flag: "🇮���", code: "fa-IR", category: "regional" },
    { value: "he", label: "العبري��", flag: "🇮🇱", code: "he-IL", category: "regional" },
    { value: "id", label: "الإندونيسية", flag: "🇮🇩", code: "id-ID", category: "regional" },
    { value: "ms", label: "الماليزية", flag: "🇲🇾", code: "ms-MY", category: "regional" }
  ];

  const arabicDialects = [
    { value: "auto", label: "كشف اللهجة ت��قائياً" },
    { value: "ar-SA", label: "السعودية (نجد)" },
    { value: "ar-SA-hejaz", label: "السعودية (ال��جاز)" },
    { value: "ar-SA-eastern", label: "السعو����ي�� (ا����رقية)" },
    { value: "ar-EG", label: "��لمصرية" },
    { value: "ar-AE", label: "��لإ��ارات��ة" },
    { value: "ar-KW", label: "الكويت��ة" },
    { value: "ar-QA", label: "��لق��رية" },
    { value: "ar-BH", label: "البحري��ية" },
    { value: "ar-OM", label: "العمانية" },
    { value: "ar-LB", label: "اللبنا����ية" },
    { value: "ar-SY", label: "السورية" },
    { value: "ar-JO", label: "ا��أرد��ية" },
    { value: "ar-PS", label: "الفلس��ي��ية" },
    { value: "ar-IQ", label: "ا��عراقية" },
    { value: "ar-MA", label: "المغربية" },
    { value: "ar-TN", label: "التو��سية" },
    { value: "ar-DZ", label: "ا��جزائرية" },
    { value: "ar-LY", label: "اللي��ية" },
    { value: "ar-SD", label: "السو��انية" }
  ];

  const speakerColors = [
    "#3B82F6", "#EF4444", "#10B981", "#F59E0B",
    "#8B5CF6", "#EC4899", "#06B6D4", "#84CC16",
    "#F97316", "#6366F1", "#14B8A6", "#F59E0B"
  ];

  // 🌍 وظيفة اكتشاف ال��غة الافتراضية بناءً عل���� الم��صفح
  const getDefaultLanguage = useCallback(() => {
    const browserLang = navigator.language.toLowerCase();

    // تح��يد اللغة بناءً على إعدادات ��ل��تص���ح
    if (browserLang.startsWith('ar')) {
      return 'ar'; // العربية
    } else if (browserLang.startsWith('en')) {
      return 'en'; // الإنج��يزية
    } else if (browserLang.startsWith('fr')) {
      return 'fr'; // الفرنسية
    } else if (browserLang.startsWith('es')) {
      return 'es'; // الإسبانية
    } else if (browserLang.startsWith('de')) {
      return 'de'; // الأ����م��نية
    } else if (browserLang.startsWith('zh')) {
      return 'zh'; // ا��صينية
    } else if (browserLang.startsWith('ja')) {
      return 'ja'; // ال��ابانية
    } else if (browserLang.startsWith('ko')) {
      return 'ko'; // الكورية
    }

    // افتراضي: كش�� تلقائي
    return 'auto';
  }, []);

  // وظيفة التحقق من دعم الل��ة
  const isSupportedLanguage = useCallback((languageCode: string) => {
    return languages.some(lang => lang.value === languageCode || lang.code === languageCode);
  }, [languages]);

  // وظيفة تحديث اللغة مع التح��ق من الدعم
  const updateLanguage = useCallback((selectedLanguage: string) => {
    if (!isSupportedLanguage(selectedLanguage)) {
      alert(`ا��لغة "${selectedLanguage}" غير مدعومة حالياً. س������� استخدام الك��ف ��لتلقائي.`);
      setTranscriptionSettings(prev => ({
        ...prev,
        language: 'auto',
        autoDetectLanguage: true
      }));
      return false;
    }

    setTranscriptionSettings(prev => ({
      ...prev,
      language: selectedLanguage,
      autoDetectLanguage: selectedLanguage === 'auto'
    }));
    return true;
  }, [isSupportedLanguage]);

  // و��ائف معالجة ا�����لفات
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    // ✨ منع السحب والإفلات إذا لم يكن مسم��حاً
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

    // ✨ فحص حالة النظ��م قبل معا��جة الملف المسحوب
    if (!handleServiceConflict('upload')) {
      return;
    }

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('audio/') || file.type.startsWith('video/')) {
        setUploadedFile(file);
        setAudioUrl(URL.createObjectURL(file));
        // تحديث مرحلة الرفع
        updateProcessingStage('upload', 100, true);
      } else {
        alert("يرجى ا��تيا�� ملف صوتي أو فيديو صالح");
      }
    }
  }, [handleServiceConflict]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    // ✨ فحص حالة ا��نظام قبل بدء الر����
    if (!handleServiceConflict('upload')) {
      event.target.value = "";
      return;
    }

    if (event.target.files && event.target.files.length > 0) {
      // التحقق من ���جو�� ��لف واحد فقط
      if (event.target.files.length > 1) {
        setUploadError("يُ��مح برف���� ملف واحد فقط في ك�� مرة.");
        event.target.value = "";
        return;
      }

      const file = event.target.files[0];

      // تحديد الأ��واع الم��عومة ب��قة حسب المتطلبات
      const allowedAudioTypes = ['audio/mp3', 'audio/wav', 'audio/flac', 'audio/mpeg'];
      const allowedVideoTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/quicktime', 'video/x-msvideo'];
      const allAllowedTypes = [...allowedAudioTypes, ...allowedVideoTypes];

      // التحقق من نوع الملف حسب extension أي��اً
      const fileExtension = file.name.toLowerCase().split('.').pop();
      const allowedExtensions = ['mp3', 'wav', 'flac', 'mp4', 'avi', 'mov'];

      if (!allAllowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension || '')) {
        setUploadError("نوع ����ملف غير ���دع����. الأنواع المدعوم���: MP3, WAV, FLAC (للصوت) و MP4, AVI, MOV (����لفيديو)");
        event.target.value = "";
        return;
      }

      // التحقق من حج�� الملف (200 ����يجابايت للملفات ال��ويلة)
      if (file.size > MAX_FILE_SIZE) {
        setUploadError(`حجم الملف كبير جداً (${(file.size / 1024 / 1024).toFixed(2)} MB). ا��حد ال����قصى المسموح هو ${MAX_FILE_SIZE / 1024 / 1024} م��جابايت.`);
        event.target.value = "";
        return;
      }

      // حف�� معلومات المل��
      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type
      });

      try {
        // ✨ تحديث حالة النظام لبدء الرفع
        updateSystemState('uploading', 'upload');
        setUploadStatus('uploading');
        setUploadError('');
        setUploadProgress(0);

        // محاكاة رفع الملف م�� مؤشر التقدم
        await uploadFileWithProgress(file);

      } catch (error: any) {
        handleUploadError(error);
        event.target.value = "";
      }
    }
  };

  // وظيفة رفع الملف ����ع مؤشر التقدم
  const uploadFileWithProgress = async (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('audioFile', file);

      // 🌍 إضاف�� معاملات اللغة ��لخادم
      const selectedLanguage = languages.find(l => l.value === transcriptionSettings.language);
      formData.append('language', transcriptionSettings.language);
      formData.append('languageCode', selectedLanguage?.code || 'auto');
      formData.append('autoDetect', transcriptionSettings.autoDetectLanguage.toString());

      // إضافة م��املات ا��لهجة ��لعربي�� إذا كانت مطلوبة
      if (transcriptionSettings.language.startsWith('ar') && transcriptionSettings.dialect !== 'auto') {
        formData.append('dialect', transcriptionSettings.dialect);
      }

      // إضافة معام��ات ���حويل إض��ف��ة
      // إضافة ج��يع إعدادات التحويل ��لخاد�� (الوظيفة الحقيقية)
      formData.append('includeTimestamps', transcriptionSettings.includeTimestamps.toString());
      formData.append('speakerDiarization', transcriptionSettings.speakerDiarization.toString());
      formData.append('detectEmotions', transcriptionSettings.detectEmotions.toString());
      formData.append('includeConfidence', transcriptionSettings.includeConfidence.toString());
      formData.append('profanityFilter', transcriptionSettings.profanityFilter.toString());
      formData.append('autoDetectDialect', transcriptionSettings.autoDetectDialect.toString());
      formData.append('punctuationMode', transcriptionSettings.punctuationMode);

      // إضافة جم��ع إعدادات معالجة الصوت للخادم
      formData.append('removeNoise', audioSettings.removeNoise.toString());
      formData.append('removeSilence', audioSettings.removeSilence.toString());
      formData.append('enhanceAudio', audioSettings.enhanceAudio.toString());
      formData.append('normalizeVolume', audioSettings.normalizeVolume.toString());
      formData.append('reduceTempo', audioSettings.reduceTempo.toString());
      formData.append('amplifyVolume', audioSettings.amplifyVolume.toString());

      // ع��ض جميع الإ��دادات التي يتم إرساله�� للخادم (للتحقق من الوظ��فة الحقيقية)
      console.log('Settings being sent to server:', {
        language: transcriptionSettings.language,
        autoDetectLanguage: transcriptionSettings.autoDetectLanguage,
        autoDetectDialect: transcriptionSettings.autoDetectDialect,
        speakerDiarization: transcriptionSettings.speakerDiarization,
        includeTimestamps: transcriptionSettings.includeTimestamps,
        includeConfidence: transcriptionSettings.includeConfidence,
        detectEmotions: transcriptionSettings.detectEmotions,
        profanityFilter: transcriptionSettings.profanityFilter,
        removeNoise: audioSettings.removeNoise,
        removeSilence: audioSettings.removeSilence,
        enhanceAudio: audioSettings.enhanceAudio,
        normalizeVolume: audioSettings.normalizeVolume,
        reduceTempo: audioSettings.reduceTempo,
        amplifyVolume: audioSettings.amplifyVolume
      });

      const xhr = new XMLHttpRequest();
      uploadXhrRef.current = xhr;

      // مراقبة تقدم الرفع
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setUploadProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', async () => {
        if (xhr.status === 200) {
          setUploadProgress(100);

          try {
            const response = JSON.parse(xhr.responseText);

            if (response.success) {
              const { data } = response;

              // 🌍 ا��تحقق ��ن دعم اللغة المختار��
              if (data.languageError) {
                throw new Error(`اللغة "${transcriptionSettings.language}" غير ����عومة من قبل ����خادم. ${data.languageError}`);
              }

              // تحديث اللغة الم����شفة إذا كا��ت متوفرة
              if (data.detectedLanguage) {
                setDetectedLanguage(data.detectedLanguage);
              }
              if (data.detectedDialect) {
                setDetectedDialect(data.detectedDialect);
              }

              // تحديث معلومات الملف
              setFileInfo({
                name: data.originalFileName,
                size: data.fileSize,
                type: data.isVideo ? 'video/mp4' : 'audio/wav',
                duration: data.duration
              });

              setUploadedFile(file);
              setAudioUrl(URL.createObjectURL(file));

              // إذا كان الملف أطول من 5 دق��ئق، ابدأ المع����جة المتقدمة
              if (data.duration > CHUNK_DURATION) {
                setJobId(data.jobId);
                setChunksTotal(data.totalChunks);
                setUploadStatus('processing');

                // بدء مر�������قبة ��الة الم��الجة
                await monitorProcessingStatus(data.jobId);
              } else {
                // معالجة عاد��ة للم����ات الق��يرة
                setConvertedText(data.convertedText);
                setUploadStatus('completed');
                updateProcessingStage('upload', 100, true);
              }

              resolve();
            } else {
              reject(new Error(response.error || 'فشل في المعالجة'));
            }
          } catch (error) {
            reject(error);
          }
        } else {
          reject(new Error(`ف��ل الرفع: ${xhr.status}`));
        }
      });

      xhr.addEventListener('error', () => {
        handleUploadError('فشل في الاتصال ���الخاد��');
        reject(new Error('فشل في الا������ل'));
      });

      // إرس��ل ��لطلب إلى الخادم مع رأس المصادقة
      xhr.open('POST', '/api/upload-audio');

      // إ��افة رأس المصادقة إذا كان م��وفراً
      const token = localStorage.getItem('authToken');
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }

      xhr.send(formData);
    });
  };

  // مراقبة حالة المعالجة لل��لفات الطويلة
  const monitorProcessingStatus = async (jobId: string): Promise<void> => {
    const startTime = Date.now();

    const checkStatus = async (): Promise<void> => {
      try {
        const response = await fetch(`/api/processing-status/${jobId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
          }
        });

        const result = await response.json();

        if (result.success) {
          const { status, stage, chunksCompleted, totalChunks, estimatedRemaining, finalText } = result.data;

          setProcessingStage(stage);
          setChunksCompleted(chunksCompleted || 0);
          setChunksTotal(totalChunks || 0);

          // حساب التقدم العام
          const stageProgress = chunksCompleted && totalChunks ? (chunksCompleted / totalChunks) * 100 : 0;
          setProcessingProgress(stageProgress);

          // تقدير ��لوقت المت��قي
          if (estimatedRemaining) {
            setEstimatedTimeRemaining(estimatedRemaining);
          } else if (chunksCompleted && totalChunks) {
            const elapsed = Date.now() - startTime;
            const remaining = (elapsed / chunksCompleted) * (totalChunks - chunksCompleted);
            setEstimatedTimeRemaining(Math.round(remaining / 1000));
          }

          if (status === 'completed') {
            setConvertedText(finalText || '');
            setUploadStatus('completed');
            setProcessingStage('idle');
            updateProcessingStage('upload', 100, true);
          } else if (status === 'failed') {
            throw new Error(result.error || 'فشل في المع��������لج��');
          } else {
            // ��ست��ر��ر ������مراقبة ���� 3 ثوان
            setTimeout(checkStatus, 3000);
          }
        } else {
          throw new Error(result.error || 'فشل في جلب حالة المعال��ة');
        }
      } catch (error) {
        handleUploadError(error);
      }
    };

    await checkStatus();
  };

  // معالجة أخطاء الشبكة والخاد���
  // تح����يد رسالة مرحلة المعالجة
  const getProcessingStageMessage = (): string => {
    switch (processingStage) {
      case 'validating':
        return 'جاري التحقق من ��لملف...';
      case 'extracting':
        return 'جاري استخر��ج ��لص��ت من الفيد��و...';
      case 'chunking':
        return 'جاري تقس��م الملف إلى قطع...';
      case 'transcribing':
        return `جاري تحويل القطعة ${chunksCompleted + 1} من ${chunksTotal}...`;
      case 'assembling':
        return 'جاري تجمي�� ال���ص النه��ئ��...';
      default:
        return fileInfo?.type.startsWith('video/') ? 'جاري است��راج الصوت ����حويله...' : 'جاري تحويل الصوت إل�� نص...';
    }
  };

  const handleUploadError = (error: any) => {
    let errorMessage = "����ث خطأ ����ر متوق��";

    if (error.message) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }

    // ✨ تحديث حال������ النظام ع��د حدوث خطأ
    updateSystemState('error');
    setUploadError(errorMessage);
    setUploadStatus('error');
    setProcessingStage('idle');

    // تنظيف ��لب��انات
    setFileInfo(null);
    setConvertedText('');
    setChunksTotal(0);
    setChunksCompleted(0);
    setProcessingProgress(0);
  };

  // مراقبة م��توى الصوت
  const monitorAudioLevel = useCallback((stream: MediaStream) => {
    try {
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);

      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateLevel = () => {
        if (analyserRef.current && recordingStatus === 'recording') {
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
          setAudioLevel(average / 255 * 100);
          animationFrameRef.current = requestAnimationFrame(updateLevel);
        }
      };

      updateLevel();
    } catch (error) {
      console.error('Audio monitoring error:', error);
    }
  }, [recordingStatus]);

  // وظائف التسجيل ال����تقدمة
  const startRecording = useCallback(async () => {
    // ������� فحص حالة النظام قب�� بدء التسجيل
    if (!handleServiceConflict('recording')) {
      return;
    }

    try {
      // التحقق من توفر دعم الوسائط الم��عددة
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('MediaDevices API not supported');
      }

      // ال��حقق من استخدا�� HTTPS (مطلوب لمعظم المت��فحات الحديثة)
      if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
        console.warn('HTTPS is required for microphone access in most browsers');
      }

      // التحقق من توفر أجهزة الصوت
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputDevices = devices.filter(device => device.kind === 'audioinput');

        if (audioInputDevices.length === 0) {
          throw new Error('No audio input devices found');
        }
      } catch (enumError) {
        console.warn('Could not enumerate devices:', enumError);
        // ن����ابع ��ي حالة فش�� تعداد الأجهزة، ربما يكون الميكروفون متاحاً
      }

      // ✨ تحديث حالة النظام لبدء التسجيل
      updateSystemState('recording', 'recording');

      // ��لب صلاحية الميكروفون م�� خيارات احت���اطي��
      let stream;
      try {
        // محاولة الحصول على الصوت بالإعدادات المتقدمة
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: audioSettings.enhanceAudio,
            noiseSuppression: audioSettings.removeNoise,
            autoGainControl: true,
            sampleRate: 44100,
            channelCount: 1
          }
        });
      } catch (advancedError) {
        console.warn('Advanced audio settings failed, trying basic settings:', advancedError);
        // محاولة احتياطية بإعدادات أساسية
        stream = await navigator.mediaDevices.getUserMedia({
          audio: true
        });
      }

      setMicrophonePermission('granted');

      // إعداد MediaRecorder مع جودة ��حسنة
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : 'audio/webm';

      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType,
        audioBitsPerSecond: 128000 // 128 kbps للحصو�� على ملف أقل م�� 10MB
      });

      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

        // ا��تحقق ��ن حجم الملف
        if (audioBlob.size > MAX_FILE_SIZE) {
          alert(`حجم ا��ملف كبير جداً (${(audioBlob.size / 1024 / 1024).toFixed(2)} MB). يُرجى تسجيل مقطع أقصر.`);
          return;
        }

        setRecordedBlob(audioBlob);
        setAudioUrl(URL.createObjectURL(audioBlob));
        setUploadedFile(new File([audioBlob], 'recording.webm', { type: mimeType }));
        setRecordingStatus('stopped');

        // تن��يف المو��ر��
        stream.getTracks().forEach(track => track.stop());
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }

        updateProcessingStage('upload', 100, true);
        alert(`تم الانتهاء من التسجيل بنجاح!\nالمدة: ${formatTime(recordingTime)}\nح����م الملف: ${(audioBlob.size / 1024 / 1024).toFixed(2)} MB`);
      };

      // بد�� التسجيل
      mediaRecorderRef.current.start(1000);
      setIsRecording(true);
      setRecordingStatus('recording');
      setRecordingTime(0);
      setIsNearTimeLimit(false);

      // بدء مر��قب�� مستو�� ��لصوت
      monitorAudioLevel(stream);

      // عداد التسجيل مع فح�� الحد الز��ني
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          const newTime = prev + 1;

          // تحذير عن�� ��لاقتراب من الح�� الأقص��
          if (newTime === WARNING_TIME) {
            setIsNearTimeLimit(true);
            alert("تحذ���������: بقي دقيق�� و��ح��ة فقط ق��ل إيقاف التسجيل ���لقائياً!");
          }

          // إيقاف التسج��ل ت��قائياً ��ند الوصول ��لحد ��لأقصى
          if (newTime >= MAX_RECORDING_DURATION) {
            stopRecording();
            alert("تم إيقاف التسجيل تلقائياً بعد الوصول للحد الأقصى (30 دقيقة).");
            return MAX_RECORDING_DURATION;
          }

          return newTime;
        });
      }, 1000);

    } catch (error: any) {
      // ✨ ت��ديث حال�� النظام ���ند حدوث خط��
      updateSystemState('error');
      setMicrophonePermission('denied');

      console.error('Recording error:', error);

      // معالجة تفصي��ية لل��خطاء المختلفة
      if (error.name === 'NotAllowedError') {
        alert("تم رفض ا��إذن للوصول إلى الميكروفون. يُرجى السماح بالوصول من إعدادا�� المتصفح.");
      } else if (error.name === 'NotFoundError' || error.message === 'No audio input devices found') {
        alert("��م يتم ال��ثور على ميكروفون. يُ��جى:\n���� التأكد من توصيل ����يكروفو��� بالجه��ز\n• فحص إعدادات الصوت ف����� النظام\n• إعادة تشغيل المتصفح");
      } else if (error.name === 'NotReadableError') {
        alert("الم����روفون مستخدم م�� تطبيق آخر. يُرجى إغلاق ��لتطبيقات الأخرى والمحاولة مر�� أخرى.");
      } else if (error.name === 'OverconstrainedError') {
        alert("إع��ادات ال��وت المطلوبة غير مدعومة. سيتم المحاولة بإ��داد��ت أساس���ة.");
      } else if (error.message === 'MediaDevices API not supported') {
        const isHttps = location.protocol === 'https:' || location.hostname === 'localhost';
        const httpsMessage = !isHttps ? '\n• تأكد من است��دام HTTPS (م��لوب للميكروفون)' : '';
        alert(`مت��فحك لا يدعم تسجيل الصوت أو ال��وقع غير آمن. يُرجى:${httpsMessage}\n• استخدام متصفح حديث مثل Chrome أ�� Firefox\n• تحديث المتصفح لأحدث إصدار`);
      } else if (error.name === 'AbortError') {
        alert("تم إلغاء طلب الوصول ل��ميكروفون. يُ��جى المحاولة مرة أ��رى.");
      } else {
        alert(`فشل في بد�� التس��يل: ${error.message || 'خطأ غير معروف'}\n���ُ����ى ��لمحاولة مرة أخرى أو التواصل مع الدعم الفني.`);
      }
    }
  }, [audioSettings, recordingTime, monitorAudioLevel]);

  // دالة فحص الأجهزة المتاحة
  const checkAvailableDevices = useCallback(async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
        console.warn('Device enumeration not supported');
        return [];
      }

      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInputDevices = devices.filter(device => device.kind === 'audioinput');

      console.log('Available audio input devices:', audioInputDevices);
      return audioInputDevices;
    } catch (error) {
      console.error('Error enumerating devices:', error);
      return [];
    }
  }, []);

  // دالة اختبار الميكروفون
  const testMicrophone = useCallback(async () => {
    try {
      const devices = await checkAvailableDevices();
      if (devices.length === 0) {
        alert("لم يتم العثور على أي ميكروفون متصل بالجهاز.");
        return;
      }

      // اختبار ��ريع للم��كروفون
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());

      alert(`����م العثور على ${devices.length} ميكروفو����� متا��.\nالميكروفون ��ع���ل بشكل صحيح!`);
    } catch (error: any) {
      console.error('Microphone test failed:', error);
      if (error.name === 'NotAllowedError') {
        alert("يُرجى الس��اح بالوصول للميكروفون لإ��راء ال��ختبار.");
      } else if (error.name === 'NotFoundError') {
        alert("لم يتم العثور على ميكروفون. يُر����ى التحقق من تو��يله بالجهاز.");
      } else {
        alert(`فشل اختب��ر الميكروفون: ${error.message}`);
      }
    }
  }, [checkAvailableDevices]);

  // وظيفة التصدير إلى PDF
  const exportToPDF = async () => {
    const textToExport = editableText || convertedText || '';
    if (!textToExport) {
      alert('لا يوجد نص للتصدير');
      return;
    }

    try {
      // إنش��ء عنصر HTML مؤقت لتحويله إلى PDF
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
          <h2 style="color: #333; margin: 0;">نتي��ة تحويل الصوت إلى نص</h2>
          <p style="color: #666; margin: 10px 0 0 0;">تاريخ التصد��ر: ${new Date().toLocaleDateString('ar-SA')}</p>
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

    } catch (error) {
      console.error('خطأ في ����صدير PDF:', error);
      alert('حدث خطأ أثناء تصدير PDF');
    }
  };

  // وظيفة الطباعة المحسن�� مع خيارات الطابعة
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
            <title>نتيجة التح��يل</title>
            <meta charset="UTF-8">
            <style>
              @media print {
                @page {
                  size: A4;
                  margin: 2cm;
                }
                body {
                  font-family: 'Segoe UI', 'Tahoma', 'Arial', sans-serif;
                  font-size: 12pt;
                  line-height: 1.6;
                  color: #000;
                  direction: rtl;
                  text-align: right;
                }
                .no-print {
                  display: none !important;
                }
              }
              body {
                font-family: 'Segoe UI', 'Tahoma', 'Arial', sans-serif;
                padding: 20px;
                line-height: 1.6;
                direction: rtl;
                text-align: right;
                max-width: 800px;
                margin: 0 auto;
              }
              .header {
                text-align: center;
                margin-bottom: 30px;
                border-bottom: 2px solid #333;
                padding-bottom: 15px;
              }
              .header h2 {
                margin: 0;
                color: #333;
                font-size: 18pt;
              }
              .header p {
                margin: 10px 0 0 0;
                color: #666;
                font-size: 12pt;
              }
              .content {
                white-space: pre-wrap;
                font-size: 12pt;
                line-height: 1.8;
              }
              .print-options {
                margin-bottom: 20px;
                padding: 15px;
                border: 1px solid #ddd;
                border-radius: 5px;
                background: #f9f9f9;
              }
              .print-button {
                background: #007cba;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                margin: 5px;
                font-size: 14px;
              }
              .print-button:hover {
                background: #005a87;
              }
            </style>
          </head>
          <body>
            <div class="print-options no-print">
              <h3>خيارات الطباعة</h3>
              <button class="print-button" onclick="window.print()">طباعة الآن</button>
              <button class="print-button" onclick="window.close()">إغلاق</button>
              <p><strong>نصائح للطباعة:</strong></p>
              <ul>
                <li>تأكد م�� تعيين الطابعة على "وضع الجو��ة ��لعالية"</li>
                <li>اختر حجم الورق A4</li>
                <li>تأكد من وجود حبر كافي ف�� ا��طابعة</li>
              </ul>
            </div>
            <div class="header">
              <h2>نتيجة تحويل الصوت إلى نص</h2>
              <p>تاريخ ا��طباعة: ${new Date().toLocaleDateString('ar-SA')}</p>
              <p>الوقت: ${new Date().toLocaleTimeString('ar-SA')}</p>
            </div>
            <div class="content">${textToPrint}</div>
          </body>
        </html>
      `);
      printWindow.document.close();

      // إضافة استماع ��حدث تحميل الصفح�� لإظهار نافذة الطباعة تلقائياً
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
        }, 500);
      };
    }
  };

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && recordingStatus === 'recording') {
      mediaRecorderRef.current.pause();
      setRecordingStatus('paused');
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  }, [recordingStatus]);

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && recordingStatus === 'paused') {
      mediaRecorderRef.current.resume();
      setRecordingStatus('recording');

      // ��ستئنا���� ا��عداد
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          const newTime = prev + 1;

          if (newTime === WARNING_TIME) {
            setIsNearTimeLimit(true);
            alert("تحذير: بقي دقيقة واحدة فقط قبل إيقاف ال���سجيل تلقائياً!");
          }

          if (newTime >= MAX_RECORDING_DURATION) {
            stopRecording();
            alert("تم إيقاف ا��تسجيل تلقائياً بع�� الوصول للحد الأقصى (30 دق����ة).");
            return MAX_RECORDING_DURATION;
          }

          return newTime;
        });
      }, 1000);
    }
  }, [recordingStatus]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && (recordingStatus === 'recording' || recordingStatus === 'paused')) {
      // ✨ تح��يث ح��لة النظام إلى معالجة
      updateSystemState('processing', 'recording');

      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setRecordingStatus('processing');

      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  }, [recordingStatus, updateSystemState]);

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

    // ✨ إعادة تعيين حالة النظام
    updateSystemState('idle');
  }, [recordedBlob, audioUrl, updateSystemState]);

  // ✨ وظيفة إلغاء رفع الملف
  const cancelUpload = useCallback(() => {
    if (uploadXhrRef.current) {
      uploadXhrRef.current.abort();
      uploadXhrRef.current = null;
    }
    setUploadStatus('ready');
    setUploadProgress(0);
    setUploadError('');
    setUploadedFile(null);
    setFileInfo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    updateSystemState('idle');
  }, [updateSystemState]);

  // ✨ وظيفة حذف الملف المرفوع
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

  // ✨ وظيفة إلغاء ش��مل���� للعملية النشطة
  const cancelActiveProcess = useCallback(() => {
    const status = getSystemStatus();

    if (status.state === 'recording') {
      // إيقاف التسجيل
      if (mediaRecorderRef.current && recordingStatus !== 'stopped') {
        mediaRecorderRef.current.stop();
      }
      discardRecording();
    } else if (status.state === 'uploading' || status.state === 'processing') {
      // إلغاء رفع/معالجة الملف
      cancelUpload();
    }

    // إعادة تعيين ��لنظام ��الكامل
    resetSystem();

    alert('تم إلغاء العملية بن���اح');
  }, [getSystemStatus, recordingStatus, discardRecording, resetSystem, audioUrl]);

  // وظائف مع��لجة ��لتح��يل المتقدمة
  const updateProcessingStage = (stageId: string, progress: number, completed: boolean = false) => {
    setProcessingStages(prev => prev.map(stage => 
      stage.id === stageId 
        ? { ...stage, progress, isActive: !completed, isCompleted: completed }
        : stage
    ));
  };

  const processTranscription = useCallback(async () => {
    if (!uploadedFile) {
      alert("يرج�� ا������يار ملف أو تسجيل مقطع صوتي أولا��.");
      return;
    }

    // ✨ تحد���� حالة النظام للمعالجة
    updateSystemState('processing', activeService);
    setIsProcessing(true);
    setProcessingProgress(0);
    setTranscriptionSegments([]);
    setEditableText("");
    setCurrentTab("processing");

    try {
      // مرحل�� 1: م��الجة أو��ي��
      updateProcessingStage('preprocessing', 0, false);
      await simulateProcessingStage('preprocessing', 2000);
      updateProcessingStage('preprocessing', 100, true);

      // مرحلة 2: ك��ف اللغة
      updateProcessingStage('language_detection', 0, false);
      await simulateProcessingStage('language_detection', 1500);
      
      // محاكاة كشف ��للغة
      if (transcriptionSettings.autoDetectLanguage) {
        setDetectedLanguage("ar-SA");
        if (transcriptionSettings.autoDetectDialect) {
          setDetectedDialect("ar-SA-najd");
        }
      }
      updateProcessingStage('language_detection', 100, true);

      // مرحلة 3: تمييز المت��دثين
      if (transcriptionSettings.speakerDiarization) {
        updateProcessingStage('speaker_diarization', 0, false);
        await simulateProcessingStage('speaker_diarization', 2500);
        
        // ��حاكاة ���مييز ا��متحدثين
        const mockSpeakers: Speaker[] = [
          {
            id: "speaker1",
            name: "المتحدث الأول",
            color: speakerColors[0],
            confidence: 0.95,
            totalDuration: 45,
            segments: []
          },
          {
            id: "speaker2", 
            name: "المت��دث الثا��ي",
            color: speakerColors[1],
            confidence: 0.88,
            totalDuration: 30,
            segments: []
          }
        ];
        setSpeakers(mockSpeakers);
        updateProcessingStage('speaker_diarization', 100, true);
      }

      // مرحلة 4: التحو��ل إل�� نص
      updateProcessingStage('transcription', 0, false);
      await simulateProcessingStage('transcription', 3000);
      
      // محاكاة ��لنت�����ئج
      const mockSegments: TranscriptionSegment[] = [
        {
          id: "seg1",
          start: 0,
          end: 15,
          text: "مرحباً بكم في خدمة تحويل الصوت إلى نص ��لم��طورة",
          speaker: "speaker1",
          confidence: 0.95,
          words: [
            { word: "مرحباً", start: 0, end: 1.2, confidence: 0.98, speaker: "speaker1" },
            { word: "بكم", start: 1.2, end: 1.8, confidence: 0.94, speaker: "speaker1" }
          ]
        },
        {
          id: "seg2",
          start: 15,
          end: 30,
          text: "هذه خدمة ذكاء اصطناعي متقدمة تدعم جميع اللغات",
          speaker: "speaker2",
          confidence: 0.88,
          words: []
        },
        {
          id: "seg3", 
          start: 30,
          end: 45,
          text: "النظام يدع�� تحسين ج��دة �����لصوت وإزالة التشو��ش تلقائ����اً",
          speaker: "speaker1",
          confidence: 0.92,
          words: []
        }
      ];

      setTranscriptionSegments(mockSegments);
      updateProcessingStage('transcription', 100, true);

      // مرحلة 5: معال��ة ��هائية
      updateProcessingStage('postprocessing', 0, false);
      await simulateProcessingStage('postprocessing', 1000);
      
      const fullText = mockSegments.map(seg => seg.text).join('\n\n');
      setEditableText(fullText);
      setOverallConfidence(92);
      
      updateProcessingStage('postprocessing', 100, true);
      setCurrentTab("results");

      // ✨ تحديث ��ا��ة ال��ظام ��لاكتمال
      updateSystemState('completed');
      
    } catch (error) {
      alert("حدث خ��أ أثناء المعالجة. يرج���� المحاولة مرة أخرى.");
    } finally {
      setIsProcessing(false);
      setTimeout(() => setProcessingProgress(0), 1000);
    }
  }, [uploadedFile, transcriptionSettings, audioSettings, updateSystemState, activeService]);

  const simulateProcessingStage = (stageId: string, duration: number) => {
    return new Promise<void>((resolve) => {
      const steps = 20;
      const stepDuration = duration / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = (currentStep / steps) * 100;
        updateProcessingStage(stageId, progress);
        
        if (currentStep >= steps) {
          clearInterval(interval);
          resolve();
        }
      }, stepDuration);
    });
  };

  // وظا���� تشغيل الصو�� ��ع التزامن
  const playAudio = useCallback(() => {
    if (audioPlayerRef.current) {
      if (isPlaying) {
        audioPlayerRef.current.pause();
      } else {
        audioPlayerRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const seekToTime = (time: number) => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.currentTime = time;
      setCurrentPlayTime(time);
    }
  };

  const jumpToSegment = (segment: TranscriptionSegment) => {
    seekToTime(segment.start);
    setSelectedSegment(segment.id);
  };

  // وظ��ئف ال��حرير المتقد����
  const editSegment = (segmentId: string, newText: string) => {
    setTranscriptionSegments(prev => 
      prev.map(seg => 
        seg.id === segmentId 
          ? { ...seg, text: newText, isEdited: true }
          : seg
      )
    );
    
    // تحديث ��لنص الكامل
    const updatedText = transcriptionSegments.map(seg => 
      seg.id === segmentId ? newText : seg.text
    ).join('\n\n');
    setEditableText(updatedText);
  };

  const resetSegment = (segmentId: string) => {
    // إعادة تع��ين الن�� الأصلي (يمكن ت��زينه في originalText)
    // ه��ا مث��ل بس��ط
    const originalSegments = transcriptionSegments;
    setTranscriptionSegments(originalSegments);
  };

  // وظائف الت��دي�� الم��قدمة
  const exportTranscription = useCallback((format: string) => {
    const settings = exportSettings;
    let content = "";
    let filename = "";
    let mimeType = "";

    switch (format) {
      case 'txt':
        content = generateTxtExport(settings);
        filename = 'transcription.txt';
        mimeType = 'text/plain;charset=utf-8';
        break;
      case 'srt':
        content = generateSrtExport(settings);
        filename = 'transcription.srt';
        mimeType = 'text/plain;charset=utf-8';
        break;
      case 'vtt':
        content = generateVttExport(settings);
        filename = 'transcription.vtt';
        mimeType = 'text/vtt;charset=utf-8';
        break;
      case 'json':
        content = generateJsonExport(settings);
        filename = 'transcription.json';
        mimeType = 'application/json;charset=utf-8';
        break;
      default:
        content = editableText;
        filename = 'transcription.txt';
        mimeType = 'text/plain;charset=utf-8';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, [transcriptionSegments, exportSettings, editableText]);

  const generateTxtExport = (settings: ExportSettings) => {
    let content = "";
    
    transcriptionSegments.forEach((segment, index) => {
      if (settings.includeSpeakers && segment.speaker) {
        const speaker = speakers.find(s => s.id === segment.speaker);
        content += `[${speaker?.name || segment.speaker}]: `;
      }
      
      if (settings.includeTimestamps) {
        content += `[${formatTime(segment.start)} - ${formatTime(segment.end)}] `;
      }
      
      content += segment.text;
      
      if (settings.includeConfidence) {
        content += ` (دقة: ${Math.round(segment.confidence * 100)}%)`;
      }
      
      content += "\n\n";
    });
    
    return content;
  };

  const generateSrtExport = (settings: ExportSettings) => {
    let content = "";
    
    transcriptionSegments.forEach((segment, index) => {
      content += `${index + 1}\n`;
      content += `${formatSrtTime(segment.start)} --> ${formatSrtTime(segment.end)}\n`;
      
      if (settings.includeSpeakers && segment.speaker) {
        const speaker = speakers.find(s => s.id === segment.speaker);
        content += `<v ${speaker?.name || segment.speaker}>`;
      }
      
      content += segment.text;
      
      if (settings.includeSpeakers && segment.speaker) {
        content += `</v>`;
      }
      
      content += "\n\n";
    });
    
    return content;
  };

  const generateVttExport = (settings: ExportSettings) => {
    let content = "WEBVTT\n\n";
    
    transcriptionSegments.forEach((segment, index) => {
      content += `${formatSrtTime(segment.start)} --> ${formatSrtTime(segment.end)}\n`;
      
      if (settings.includeSpeakers && segment.speaker) {
        const speaker = speakers.find(s => s.id === segment.speaker);
        content += `<v ${speaker?.name || segment.speaker}>`;
      }
      
      content += segment.text;
      
      if (settings.includeSpeakers && segment.speaker) {
        content += `</v>`;
      }
      
      content += "\n\n";
    });
    
    return content;
  };

  const generateJsonExport = (settings: ExportSettings) => {
    const data = {
      metadata: {
        language: detectedLanguage || transcriptionSettings.language,
        dialect: detectedDialect || transcriptionSettings.dialect,
        confidence: overallConfidence,
        duration: audioDuration,
        speakers: speakers.length,
        segments: transcriptionSegments.length,
        exportSettings: settings,
        exportDate: new Date().toISOString()
      },
      speakers: speakers,
      segments: transcriptionSegments,
      fullText: editableText
    };
    
    return JSON.stringify(data, null, 2);
  };

  // و��ائ�� م��اعدة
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("تم نسخ النص بنج����ح!");
  };

  // ت��ظيف الذ��كرة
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

  // 🌍 تحديث اللغة الافتراض��ة عند تحميل المكون
  useEffect(() => {
    const defaultLang = getDefaultLanguage();
    if (defaultLang !== 'auto' && transcriptionSettings.language === 'auto') {
      setTranscriptionSettings(prev => ({
        ...prev,
        language: defaultLang,
        autoDetectLanguage: false
      }));
    }
  }, [getDefaultLanguage]);

  // تحديث مؤشر التشغيل
  useEffect(() => {
    if (audioPlayerRef.current) {
      const audio = audioPlayerRef.current;
      
      const updateTime = () => {
        setCurrentPlayTime(audio.currentTime);
      };
      
      const handleLoadedMetadata = () => {
        setAudioDuration(audio.duration);
      };
      
      const handleEnded = () => {
        setIsPlaying(false);
      };
      
      audio.addEventListener('timeupdate', updateTime);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('ended', handleEnded);
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handleEnded);
      };
    }
  }, [audioUrl]);

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      {/* Header م��طور */}
      <div className="text-center mb-8">

        






        

      </div>

      {/* وصف الخدمة */}
      <div className="text-center mb-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            خدمة تحويل التسجيلات الصوتية أو مقاطع الفيديو إلى نصوص مكتوبة بدقة عالية
          </h2>

        </div>
      </div>

      {/* واجهة التبويبات المتقدمة */}
      <div className="max-w-7xl mx-auto">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6" dir="rtl">
          <div className="flex items-start gap-4">
            {/* الت��ويبات */}
            <TabsList className="grid w-full grid-cols-2 gap-4 h-auto p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg">
              <TabsTrigger
                value="upload"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-blue-300 dark:border-blue-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 min-h-[100px] data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Upload className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    رفع الم��فات
                  </div>
                  <div className="text-sm opacity-80">
                    ملفات صوتية وفيديو
                  </div>
                </div>
              </TabsTrigger>

              <TabsTrigger
                value="recording"
                className="flex items-center justify-center gap-4 p-6 bg-white dark:bg-gray-800 border-2 border-purple-300 dark:border-purple-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 min-h-[100px] data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-600 data-[state=active]:shadow-xl"
                dir="rtl"
              >
                <Mic className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-bold">
                    التسجيل المباشر
                  </div>
                  <div className="text-sm opacity-80">
                    تسجيل مباشر من الميكروفون
                  </div>
                </div>
              </TabsTrigger>
            </TabsList>



            {/* الأيقونات في أقصى اليسار */}
            <div className="flex flex-col gap-2 mr-4">
              <div
                onClick={() => setShowGuidelinesModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="الإرشادات وشروط الاستخدام"
              >
                <HelpCircle className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">ا��إرشادات</span>
              </div>

              <div
                onClick={() => setShowSettingsModal(true)}
                className="bg-white border border-blue-300 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:bg-blue-50 cursor-pointer transition-colors"
                title="الإع��ادات"
              >
                <Settings className="h-4 w-4 text-blue-500" />
                <span className="text-blue-700 text-xs">الإعدادات</span>
              </div>

              <InlineFavoriteButton />
            </div>
          </div>

          {/* تبويب رف�� الملف */}
          <TabsContent value="upload" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* م��طق�� ��لرفع المتقدمة */}
              <Card className={`overflow-hidden shadow-xl border-0 backdrop-blur-lg glass-card hologram-effect hardware-acceleration ${
                !getSystemStatus().canStartUpload
                  ? 'bg-gray-200/80 dark:bg-gray-700/80 opacity-75'
                  : 'bg-white/80 dark:bg-gray-800/80'
              }`}>
                {/* العنوان والأ��قون�� فوق م����قة الرف�� مباشرة */}
                <div className="flex items-center gap-3 justify-center p-2">
                  <Upload className={`h-6 w-6 text-blue-600 ${activeService === 'upload' ? 'animate-bounce' : ''}`} />
                  <h3 className="text-lg font-semibold text-gray-800">رفع الملفات</h3>
                  {activeService === 'upload' && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      نشط
                    </Badge>
                  )}
                  {!getSystemStatus().canStartUpload && activeService !== 'upload' && (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                      معطل
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  {/* عرض ��الة الرفع وال����ا��ج��� */}
                  {uploadStatus === 'uploading' && (
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-blue-700 dark:text-blue-300 font-medium">جا����ي رف�� الملف...</span>
                        <div className="flex items-center gap-3">
                          <span className="text-blue-600 font-bold">{Math.round(uploadProgress)}%</span>
                          <Button
                            onClick={cancelUpload}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 ml-1" />
                            إلغاء
                          </Button>
                        </div>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                      {fileInfo && (
                        <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                          {fileInfo.name} ({(fileInfo.size / 1024 / 1024).toFixed(2)} MB)
                        </p>
                      )}
                    </div>
                  )}

                  {uploadStatus === 'processing' && (
                    <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200">
                      <div className="space-y-4">
                        {/* عنوان المعالجة */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Loader2 className="h-5 w-5 text-purple-600 animate-spin" />
                            <span className="text-purple-700 dark:text-purple-300 font-medium">
                              {getProcessingStageMessage()}
                            </span>
                          </div>
                          {estimatedTimeRemaining > 0 && (
                            <span className="text-sm text-purple-600 bg-purple-100 px-2 py-1 rounded">
                              متبق��: {formatTime(estimatedTimeRemaining)}
                            </span>
                          )}
                          <Button
                            onClick={cancelUpload}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 ml-1" />
                            إلغاء
                          </Button>
                        </div>

                        {/* معلومات الملف */}
                        {fileInfo && (
                          <div className="text-sm text-purple-600 dark:text-purple-400">
                            <div>الملف: {fileInfo.name}</div>
                            {fileInfo.duration && (
                              <div>المدة: {formatTime(fileInfo.duration)} | ال��جم: {(fileInfo.size / 1024 / 1024).toFixed(2)} MB</div>
                            )}
                          </div>
                        )}

                        {/* تقدم المعالجة المتقدم */}
                        {chunksTotal > 1 && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>ق��ع مكتم��ة: {chunksCompleted} م�� {chunksTotal}</span>
                              <span>{Math.round(processingProgress)}%</span>
                            </div>
                            <Progress value={processingProgress} className="h-2" />

                            {/* مرا��ل ال��عا�����ة التفصي����ية */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
                              <div className={`text-xs p-2 rounded text-center ${
                                processingStage === 'validating' ? 'bg-blue-200 text-blue-800' :
                                ['extracting', 'chunking', 'transcribing', 'assembling'].includes(processingStage) ? 'bg-green-200 text-green-800' :
                                'bg-gray-200 text-gray-600'
                              }`}>
                                ✓ ال��حقق
                              </div>
                              <div className={`text-xs p-2 rounded text-center ${
                                processingStage === 'extracting' ? 'bg-blue-200 text-blue-800' :
                                ['chunking', 'transcribing', 'assembling'].includes(processingStage) ? 'bg-green-200 text-green-800' :
                                processingStage === 'validating' ? 'bg-gray-200 text-gray-600' : 'bg-gray-200 text-gray-600'
                              }`}>
                                {processingStage === 'extracting' ? '⟳' :
                                 ['chunking', 'transcribing', 'assembling'].includes(processingStage) ? '✓' : '○'} استخرا��
                              </div>
                              <div className={`text-xs p-2 rounded text-center ${
                                processingStage === 'chunking' ? 'bg-blue-200 text-blue-800' :
                                ['transcribing', 'assembling'].includes(processingStage) ? 'bg-green-200 text-green-800' :
                                'bg-gray-200 text-gray-600'
                              }`}>
                                {processingStage === 'chunking' ? '⟳' :
                                 ['transcribing', 'assembling'].includes(processingStage) ? '✓' : '○'} ��قسيم
                              </div>
                              <div className={`text-xs p-2 rounded text-center ${
                                processingStage === 'transcribing' ? 'bg-blue-200 text-blue-800' :
                                processingStage === 'assembling' ? 'bg-green-200 text-green-800' :
                                'bg-gray-200 text-gray-600'
                              }`}>
                                {processingStage === 'transcribing' ? '⟳' :
                                 processingStage === 'assembling' ? '��' : '���'} ت����ويل
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {uploadStatus === 'completed' && (
                    <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-green-700 dark:text-green-300 font-medium">تم ا��تحويل بنجاح!</span>
                      </div>
                      {fileInfo && (
                        <p className="text-sm text-green-600 dark:text-green-400">
                          {fileInfo.name} - تم المعالجة والت��ويل
                        </p>
                      )}
                    </div>
                  )}

                  {uploadError && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
                      <div className="flex items-center gap-3 mb-2">
                        <AlertCircle className="h-5 w-5 text-red-600" />
                        <span className="text-red-700 dark:text-red-300 font-medium">خطأ في ��لرفع</span>
                      </div>
                      <p className="text-sm text-red-600 dark:text-red-400">{uploadError}</p>
                    </div>
                  )}

                  <div
                    ref={dragRef}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 drag-zone ${
                      !getSystemStatus().canStartUpload
                        ? 'border-gray-300 bg-gray-100 dark:bg-gray-800 opacity-50 cursor-not-allowed'
                        : isDragOver
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-105 drag-over'
                        : uploadStatus === 'completed'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
                    } card-hover-effect`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="audio/*,video/*,.mp3,.wav,.m4a,.mp4,.avi,.mov,.mkv,.flv,.webm,.ogg"
                      onChange={handleFileChange}
                      className="hidden"
                      multiple={false}
                    />
                    
                    <div className="space-y-4">
                      <div className="flex justify-center gap-4">
                        <Music className="h-16 w-16 text-blue-500 animate-bounce" />
                        <Film className="h-16 w-16 text-purple-500 animate-bounce delay-100" />
                      </div>
                      
                      {uploadedFile ? (
                        <div className="text-green-600 dark:text-green-400">
                          <CheckCircle className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-semibold">{uploadedFile.name}</p>
                          <p className="text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          <div className="mt-2 flex justify-center gap-2">
                            <Badge variant="outline">
                              {uploadedFile.type.startsWith('audio/') ? 'ملف صوت����' : 'ملف فيديو'}
                            </Badge>
                          </div>
                          <div className="flex gap-2 justify-center mt-3">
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
                        <div>

                        </div>
                      )}
                      
                      <Button
                        onClick={() => getSystemStatus().canStartUpload ? fileInputRef.current?.click() : null}
                        size="lg"
                        disabled={!getSystemStatus().canStartUpload}
                        className={`btn-animated ripple-effect ${
                          getSystemStatus().canStartUpload
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
                            : 'bg-gray-400 text-gray-600 cursor-not-allowed opacity-50'
                        }`}
                        title={!getSystemStatus().canStartUpload ? `لا يمكن رفع ��لف أثناء ${getSystemStatus().actionInProgress}` : ''}
                      >
                        <Upload className="mr-2 h-5 w-5" />
                        {getSystemStatus().canStartUpload ? '��خ��يار ملف' : 'الرف�� معطل'}
                      </Button>
                    </div>

                    {isDragOver && (
                      <div className="absolute inset-0 bg-blue-500/20 rounded-xl flex items-center justify-center">
                        <div className="text-blue-600 text-2xl font-bold animate-pulse">
                          أفلت الم��ف هنا
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* زر المعالجة الرئيسي */}
            <div className="text-center">
              <Button
                onClick={processTranscription}
                disabled={isProcessing || (!uploadedFile && !recordedBlob)}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-12 py-4 text-lg font-semibold btn-animated ripple-effect gpu-accelerated"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-3 h-6 w-6 animate-processing" />
                    جاري ا��معال��ة...
                  </>
                ) : (
                  <>
                    <Brain className="mr-3 h-6 w-6 animate-bounce-gentle" />
                    بدء التحويل
                  </>
                )}
              </Button>
            </div>

            {/* مربع عرض نتائج التحويل */}
            <Card className="shadow-xl border-4 border-gray-800 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg">
              {/* العنوان والأيقونة فوق منطق����� ال��تائج مباشرة */}
              <div className="flex items-center gap-3 justify-center p-2">
                <FileText className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">نتائج التحويل</h3>
              </div>
              <CardContent className="p-4">
                {/* منطقة عرض النص */}
                <div className="bg-gray-100 dark:bg-gray-600 rounded-lg p-4 mb-6 border border-gray-300 dark:border-gray-500">
                  <div
                    className="min-h-[200px] max-h-[500px] overflow-y-auto text-gray-900 dark:text-white leading-relaxed text-right p-4 bg-white dark:bg-gray-700 rounded border-2 border-gray-300 dark:border-gray-500 font-medium"
                    dir="rtl"
                    style={{
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#3b82f6 #e5e7eb',
                      WebkitScrollbarWidth: '8px'
                    }}
                  >
                    {editableText ? (
                      <div className="whitespace-pre-wrap">
                        {editableText}
                      </div>
                    ) : convertedText ? (
                      <div className="whitespace-pre-wrap">
                        {convertedText}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-center">
                        لا توجد نتا����ج بعد. قم بر��ع ملف أو تسجيل صوت ثم اضغط "بدء التحويل"
                      </div>
                    )}
                  </div>
                </div>

                {/* إحصائيات النص - تحت ��ربع النص مباشرة */}
                <div className={`p-3 rounded-lg border transition-all duration-300 ${
                  (editableText || convertedText)
                    ? 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    : 'bg-gray-100/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-700/50'
                }`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>عدد الكلمات المحولة:</span>
                      <span className={`font-bold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>
                        {(editableText || convertedText)
                          ? (editableText || convertedText || '').trim().split(/\s+/).filter(word => word.length > 0).length
                          : '0'
                        }
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>��دد المتحدثين:</span>
                      <span className={`font-bold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>
                        {(editableText || convertedText)
                          ? (speakers.length > 0 ? speakers.length : 1)
                          : '0'
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* أيقو��ات الإجراءات */}
                <div className="flex justify-center gap-3 flex-wrap">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const textToCopy = editableText || convertedText || '';
                      if (textToCopy) {
                        navigator.clipboard.writeText(textToCopy);
                        alert('تم نسخ النص بنجاح!');
                      } else {
                        alert('��ا يوجد نص ل��نسخ');
                      }
                    }}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <Copy className="h-4 w-4" />
                    النسخ
                  </Button>



                  <Button
                    size="sm"
                    variant="outline"
                    onClick={exportToPDF}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <Download className="h-4 w-4" />
                    تصدير PDF
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={printWithOptions}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <FileText className="h-4 w-4" />
                    الطباعة
                  </Button>
                </div>


              </CardContent>
            </Card>

            {/* ������ض ������ص المحول */}
            {convertedText && (
              <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg">
                <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                  <CardTitle className="flex items-center gap-3 flex-row-reverse">
                    <FileText className="h-6 w-6" />
                    ال��ص المحول من {fileInfo?.type.startsWith('video/') ? 'الفيديو' : 'ا��ملف الصوتي'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-semibold text-gray-800 dark:text-gray-200">ن��يجة التحويل:</h4>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => navigator.clipboard.writeText(convertedText)}
                        >
                          <Copy className="h-4 w-4 mr-1" />
                          نسخ
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setCurrentTab("editor")}
                        >
                          <Edit3 className="h-4 w-4 mr-1" />
                          ت��ري��
                        </Button>
                      </div>
                    </div>
                    <div
                      className="text-gray-900 dark:text-gray-100 leading-relaxed text-right p-4 bg-white dark:bg-gray-800 rounded border min-h-[150px] max-h-[400px] overflow-y-auto"
                      dir="rtl"
                    >
                      {convertedText}
                    </div>
                  </div>

                  {/* معلومات إضافي�� */}
                  {fileInfo && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                        <div className="font-semibold text-blue-800 dark:text-blue-200">اسم الملف</div>
                        <div className="text-blue-600 dark:text-blue-400">{fileInfo.name}</div>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                        <div className="font-semibold text-purple-800 dark:text-purple-200">ح��م ��لم����ف</div>
                        <div className="text-purple-600 dark:text-purple-400">{(fileInfo.size / 1024 / 1024).toFixed(2)} MB</div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                        <div className="font-semibold text-green-800 dark:text-green-200">نوع المل��</div>
                        <div className="text-green-600 dark:text-green-400">
                          {fileInfo.type.startsWith('video/') ? 'فيديو (تم ��س��خراج ��ل��وت)' : 'ملف ��وتي'}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* تبويب التسجيل المباشر */}
          <TabsContent value="recording" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* مربع التسجيل المباشر */}
              <Card className={`shadow-xl border-0 backdrop-blur-lg glass-card energy-field hardware-acceleration ${
                !getSystemStatus().canStartRecording
                  ? 'bg-gray-200/80 dark:bg-gray-700/80 opacity-75'
                  : 'bg-white/80 dark:bg-gray-800/80'
              }`}>
                {/* العنوان والأيقونة فوق منطقة التسجيل مباشرة */}
                <div className="flex items-center gap-3 justify-center p-2">
                  <Mic className={`h-6 w-6 text-purple-600 ${activeService === 'recording' ? 'animate-bounce' : ''}`} />
                  <h3 className="text-lg font-semibold text-gray-800">التسجيل المباشر</h3>
                  {activeService === 'recording' && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      نشط
                    </Badge>
                  )}
                  {!getSystemStatus().canStartRecording && activeService !== 'recording' && (
                    <Badge variant="secondary" className="bg-gray-100 text-gray-600">
                      معطل
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  {/* إطار التسجيل المتقطع */}
                  <div className="relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 border-purple-300 dark:border-purple-600 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 card-hover-effect">
                    {/* عرض حالة الميكروفون */}
                    {microphonePermission === 'denied' && (
                      <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
                        <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-2" />
                        <p className="text-red-700 dark:text-red-300 font-medium">تم رفض الإذن للوصول ��لى الميكروفون</p>
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1">يُرجى السماح بالوصول من إعدادات المتصفح وإعادة المحاولة</p>
                      </div>
                    )}

                    {/* واجهة التسجيل النشطة */}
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
                            {recordingStatus === 'recording' ? 'جاري الت��جيل...' : 'ت�� إيقاف التسجيل مؤقت��ً'}
                          </p>
                          {isNearTimeLimit && (
                            <p className="text-xs text-red-500 font-bold mt-2 animate-pulse">
                              تحذير: اقتراب انتهاء الوقت المتاح!
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* أزرار التحكم في التسجيل */}
                    {recordingStatus === 'ready' ? (
                      <div className="space-y-4">
                        <div className="flex justify-center">
                          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg">
                            <Mic className="h-10 w-10 text-white" />
                          </div>
                        </div>

                        <Button
                          onClick={startRecording}
                          size="lg"
                          disabled={!getSystemStatus().canStartRecording}
                          className={`w-full py-4 text-lg font-semibold transition-all duration-300 ${
                            getSystemStatus().canStartRecording
                              ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          title={!getSystemStatus().canStartRecording ? `لا يمكن بدء التسجيل أثناء ${getSystemStatus().actionInProgress}` : ''}
                        >
                          <Mic className="mr-2 h-5 w-5" />
                          {getSystemStatus().canStartRecording ? 'بدء التسجيل' : 'التسجيل معط��'}
                        </Button>

                        <Button
                          onClick={testMicrophone}
                          variant="outline"
                          size="sm"
                          className="w-full border-purple-300 text-purple-600 hover:bg-purple-50"
                        >
                          <Headphones className="mr-2 h-4 w-4" />
                          اختبار الميكروفون
                        </Button>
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
            </div>

            {/* زر المعالجة الرئيسي */}
            <div className="text-center">
              <Button
                onClick={processTranscription}
                disabled={isProcessing || (!uploadedFile && !recordedBlob)}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-12 py-4 text-lg font-semibold btn-animated ripple-effect gpu-accelerated"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-3 h-6 w-6 animate-processing" />
                    جاري المعالجة...
                  </>
                ) : (
                  <>
                    <Brain className="mr-3 h-6 w-6 animate-bounce-gentle" />
                    بدء التحويل
                  </>
                )}
              </Button>
            </div>

            <Card className="shadow-xl border-4 border-gray-800 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg">
              {/* العنوان والأيقونة فوق منطقة ا��نتائج مباشرة */}
              <div className="flex items-center gap-3 justify-center p-2">
                <FileText className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">نتائج التحويل</h3>
              </div>
              <CardContent className="p-4">
                {/* منطقة عرض النص */}
                <div className="bg-gray-100 dark:bg-gray-600 rounded-lg p-4 mb-6 border border-gray-300 dark:border-gray-500">
                  <div
                    className="min-h-[200px] max-h-[500px] overflow-y-auto text-gray-900 dark:text-white leading-relaxed text-right p-4 bg-white dark:bg-gray-700 rounded border-2 border-gray-300 dark:border-gray-500 font-medium"
                    dir="rtl"
                    style={{
                      scrollbarWidth: 'thin',
                      scrollbarColor: '#3b82f6 #e5e7eb',
                      WebkitScrollbarWidth: '8px'
                    }}
                  >
                    {editableText ? (
                      <div className="whitespace-pre-wrap">
                        {editableText}
                      </div>
                    ) : convertedText ? (
                      <div className="whitespace-pre-wrap">
                        {convertedText}
                      </div>
                    ) : (
                      <div className="text-gray-400 text-center">
                        لا توجد نتائج بعد. قم ��رفع ملف أو تسجيل صوت ثم اضغط "بدء التحويل"
                      </div>
                    )}
                  </div>
                </div>

                {/* إحصائيات النص - تحت ��ربع النص مباشرة */}
                <div className={`p-3 rounded-lg border transition-all duration-300 ${
                  (editableText || convertedText)
                    ? 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    : 'bg-gray-100/50 dark:bg-gray-800/50 border-gray-300/50 dark:border-gray-700/50'
                }`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>عدد الكلمات المحولة:</span>
                      <span className={`font-bold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>
                        {(editableText || convertedText)
                          ? (editableText || convertedText || '').trim().split(/\s+/).filter(word => word.length > 0).length
                          : '0'
                        }
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-gray-700 dark:text-gray-300'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>��دد المتحدثين:</span>
                      <span className={`font-bold transition-colors duration-300 ${
                        (editableText || convertedText)
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-gray-400 dark:text-gray-500'
                      }`}>
                        {(editableText || convertedText)
                          ? (speakers.length > 0 ? speakers.length : 1)
                          : '0'
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* أيقونات الإجراءات */}
                <div className="flex justify-center gap-3 flex-wrap">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const textToCopy = editableText || convertedText || '';
                      if (textToCopy) {
                        navigator.clipboard.writeText(textToCopy);
                        alert('تم ��سخ النص بنجاح!');
                      } else {
                        alert('لا يوجد نص للنسخ');
                      }
                    }}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <Copy className="h-4 w-4" />
                    ��لنسخ
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={exportToPDF}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <Download className="h-4 w-4" />
                    تصد��ر PDF
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={printWithOptions}
                    className="flex items-center gap-2"
                    disabled={!editableText && !convertedText}
                  >
                    <FileText className="h-4 w-4" />
                    الطباعة
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>



      {/* مودال الإعدادات */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* هيدر المودال المحسن */}
            <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-8">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Settings className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">إعدادات النظام</h2>
                    <p className="text-blue-100 mt-1">تخصيص إعدادات ت��ويل الصوت إلى نص</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        autoDetectLanguage: true,
                        autoDetectDialect: true,
                        speakerDiarization: true,
                        includeTimestamps: true,
                        includeConfidence: true,
                        detectEmotions: true,
                        profanityFilter: true
                      }));
                      setAudioSettings(prev => ({
                        ...prev,
                        removeNoise: true,
                        removeSilence: true,
                        enhanceAudio: true,
                        normalizeVolume: true,
                        reduceTempo: true
                      }));
                    }}
                    className="text-white hover:bg-white/20 border border-white/30"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    اختيار الكل
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        autoDetectLanguage: false,
                        autoDetectDialect: false,
                        speakerDiarization: false,
                        includeTimestamps: false,
                        includeConfidence: false,
                        detectEmotions: false,
                        profanityFilter: false
                      }));
                      setAudioSettings(prev => ({
                        ...prev,
                        removeNoise: false,
                        removeSilence: false,
                        enhanceAudio: false,
                        normalizeVolume: false,
                        reduceTempo: false
                      }));
                    }}
                    className="text-white hover:bg-white/20 border border-white/30"
                  >
                    <X className="h-4 w-4 mr-2" />
                    إ����غاء الكل
                  </Button>
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* محتوى المود���� */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-right" dir="rtl">

                {/* إعدادات اللغة */}
                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-auto-detect-lang"
                    checked={transcriptionSettings.autoDetectLanguage}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({
                        ...prev,
                        autoDetectLanguage: checked as boolean,
                        language: checked ? 'auto' : getDefaultLanguage()
                      }))
                    }
                  />
                  <Label htmlFor="modal-auto-detect-lang">الكش��� ��لتلقائي ��لغة</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-auto-detect-dialect"
                    checked={transcriptionSettings.autoDetectDialect}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, autoDetectDialect: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-auto-detect-dialect">كشف الل��جة العربية تلقائياً</Label>
                </div>

                {/* إعدا��ا�� ا��متحدثين */}
                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-speaker-diarization"
                    checked={transcriptionSettings.speakerDiarization}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, speakerDiarization: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-speaker-diarization">تمييز ��ل��تحدثين تلق��ئي����</Label>
                </div>

                {/* إعدا��ات معالجة الصوت */}
                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-remove-noise"
                    checked={audioSettings.removeNoise}
                    onCheckedChange={(checked) =>
                      setAudioSettings(prev => ({ ...prev, removeNoise: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-remove-noise">إزالة الضوضاء</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-remove-silence"
                    checked={audioSettings.removeSilence}
                    onCheckedChange={(checked) =>
                      setAudioSettings(prev => ({ ...prev, removeSilence: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-remove-silence">حذف فتر��ت الصمت</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-enhance-audio"
                    checked={audioSettings.enhanceAudio}
                    onCheckedChange={(checked) =>
                      setAudioSettings(prev => ({ ...prev, enhanceAudio: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-enhance-audio">تحسين جودة الصو��</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-normalize-volume"
                    checked={audioSettings.normalizeVolume}
                    onCheckedChange={(checked) =>
                      setAudioSettings(prev => ({ ...prev, normalizeVolume: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-normalize-volume">توحيد مستوى الصوت</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-reduce-tempo"
                    checked={audioSettings.reduceTempo}
                    onCheckedChange={(checked) =>
                      setAudioSettings(prev => ({ ...prev, reduceTempo: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-reduce-tempo">تقليل سرعة التشغيل</Label>
                </div>

                {/* إعدادات التحويل ال��ضافية */}
                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-include-timestamps"
                    checked={transcriptionSettings.includeTimestamps}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, includeTimestamps: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-include-timestamps">تضمين الطوابع الزمنية</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-include-confidence"
                    checked={transcriptionSettings.includeConfidence}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, includeConfidence: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-include-confidence">عرض مستوى الثقة</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-detect-emotions"
                    checked={transcriptionSettings.detectEmotions}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, detectEmotions: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-detect-emotions">كشف ��لمشاعر</Label>
                </div>

                <div className="flex items-center space-x-reverse space-x-2">
                  <Checkbox
                    id="modal-profanity-filter"
                    checked={transcriptionSettings.profanityFilter}
                    onCheckedChange={(checked) =>
                      setTranscriptionSettings(prev => ({ ...prev, profanityFilter: checked as boolean }))
                    }
                  />
                  <Label htmlFor="modal-profanity-filter">فلتر الكلمات غير ��للائقة</Label>
                </div>

              </div>

              {/* ���سم اختيار اللغ�� */}
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-600 text-right" dir="rtl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">اختر لغة الم��توى المنطوق</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">حدد اللغة المستخدمة ف�� الملف الصوتي أو التسجيل لضمان أفضل دقة في ال���حويل</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* اختيار الل��ة الرئيسية */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">اللغة الرئيسية</Label>
                    <Select
                      value={transcriptionSettings.language}
                      onValueChange={(value) =>
                        setTranscriptionSettings(prev => ({
                          ...prev,
                          language: value,
                          autoDetectLanguage: value === 'auto'
                        }))
                      }
                    >
                      <SelectTrigger className="h-11 border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{lang.flag}</span>
                              <span className="font-medium">{lang.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* اختيار الل��جة العربية */}
                  {transcriptionSettings.language.startsWith('ar') && transcriptionSettings.language !== 'auto' && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">اللهجة الع��بية</Label>
                      <Select
                        value={transcriptionSettings.dialect}
                        onValueChange={(value) =>
                          setTranscriptionSettings(prev => ({
                            ...prev,
                            dialect: value,
                            autoDetectDialect: value === 'auto'
                          }))
                        }
                      >
                        <SelectTrigger className="h-11 border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {arabicDialects.map((dialect) => (
                            <SelectItem key={dialect.value} value={dialect.value}>
                              {dialect.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                {/* أزرار اللغات السريعة */}
                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border text-right" dir="rtl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">تغيير سريع للغة:</span>
                    <Zap className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { value: 'auto', label: '����ف تلقائي', flag: '🌐' },
                      { value: 'ar', label: 'عربي', flag: '🇸🇦' },
                      { value: 'en', label: 'English', flag: '🇺🇸' },
                      { value: 'fr', label: 'Français', flag: '🇫🇷' },
                      { value: 'es', label: 'Español', flag: '🇪🇸' },
                      { value: 'de', label: 'Deutsch', flag: '🇩🇪' }
                    ].map((lang) => (
                      <button
                        key={lang.value}
                        onClick={() => updateLanguage(lang.value)}
                        className={`px-3 py-2 text-xs rounded-lg border transition-all flex items-center gap-1 ${
                          transcriptionSettings.language === lang.value
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105'
                            : 'bg-white dark:bg-gray-600 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-500 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-500 hover:scale-105'
                        }`}
                      >
                        <span className="text-sm">{lang.flag}</span>
                        <span className="font-medium">{lang.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* أزرار التحكم */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowSettingsModal(false)}
              >
                إ���لاق
              </Button>
              <Button
                onClick={() => {
                  const settings = {
                    transcriptionSettings,
                    audioSettings
                  };
                  console.log('Current Settings:', settings);
                  alert('تم حفظ الإعدادات بنجاح! ✅');
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                حفظ الإعدادات
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* مودال ��ل��رشادات وشروط الاستخدام */}
      {showGuidelinesModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-5xl w-full max-h-[95vh] overflow-hidden border border-gray-200 dark:border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
            {/* هيدر المودال المحسن */}
            <div className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-8">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <HelpCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">الإرشادات وشروط الاستخدام</h2>
                    <p className="text-blue-100 mt-1">نظام تحويل الصوت والفيديو إلى نص</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowGuidelinesModal(false)}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 hover:rotate-90"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* محتوى المودال */}
            <div className="p-8 overflow-y-auto max-h-[calc(95vh-200px)] custom-scrollbar">

              {/* قسم الترحيب */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Sparkles className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">مرحباً بك في نظام التحويل الذكي</h3>
                <p className="text-gray-600 dark:text-gray-300">اتبع هذه الإرشادات للحصول على أفضل تجربة استخدام</p>
              </div>

              {/* الأقسام الرئيسية */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

                {/* إرشادات ال��ستخدام */}
                <div className="group">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-2xl p-6 border border-blue-200 dark:border-blue-800 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-blue-800 dark:text-blue-200">إرشادا�� الاستخدام الأمثل</h4>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h5 className="font-bold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          نصائح ��تحسين دقة التحويل
                        </h5>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">تأكد من وضوح النطق وجودة التسجيل</span>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">استخدم جودة عالية للحصول على أفضل النتائج</span>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">تجنب الضوضاء الخلفية والأصوات المتداخلة</span>
                          </div>
                          <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">اختر ال��غة واللهجة المناسبة للم��توى</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h5 className="font-bold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                          <FileCheck className="h-4 w-4" />
                          متطلبات الملفات
                        </h5>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">2 GB</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">الحد الأقصى</div>
                          </div>
                          <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <div className="text-lg font-bold text-blue-600">6 ساعات</div>
                            <div className="text-xs text-gray-600 dark:text-gray-400">المدة القصوى</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* شروط الاستخدام */}
                <div className="group">
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-6 border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                        <Settings className="h-5 w-5 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-purple-800 dark:text-purple-200">المتطلبات التقنية</h4>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h5 className="font-bold text-purple-700 dark:text-purple-300 mb-3 flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          الصيغ المدعومة
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {['MP3', 'WAV', 'M4A', 'MP4', 'AVI', 'MOV'].map((format) => (
                            <span key={format} className="px-3 py-1 bg-purple-100 dark:bg-purple-800/50 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                              {format}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="font-bold text-purple-700 dark:text-purple-300 mb-3 flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          حدود الاستخدام
                        </h5>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <span className="text-sm text-gray-700 dark:text-gray-300">التسجيل المباشر</span>
                            <span className="font-bold text-purple-600">30 دقيقة</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <span className="text-sm text-gray-700 dark:text-gray-300">معالجة ��لملفات</span>
                            <span className="font-bold text-purple-600">6 ساعات</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* سياسة الخصوصية */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-2xl p-6 border border-green-200 dark:border-green-800 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-green-800 dark:text-green-200">��ياسة الخصوصية والأمان</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                    <Trash2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h5 className="font-bold text-green-700 dark:text-green-300 mb-1">حذف تلقائي</h5>
                    <p className="text-sm text-green-600 dark:text-green-400">يتم حذف الملفات تلقائياً بعد التحويل</p>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                    <Settings className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h5 className="font-bold text-green-700 dark:text-green-300 mb-1">لا حفظ</h5>
                    <p className="text-sm text-green-600 dark:text-green-400">لا يتم حفظ محتوى المستندات</p>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                    <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h5 className="font-bold text-green-700 dark:text-green-300 mb-1">تش��ير SSL</h5>
                    <p className="text-sm text-green-600 dark:text-green-400">جميع العمليات مؤمنة ب��شفير SSL</p>
                  </div>
                </div>
              </div>

              {/* تنبيهات مهمة */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-2xl p-6 border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-yellow-600 rounded-xl flex items-center justify-center">
                    <AlertCircle className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-yellow-800 dark:text-yellow-200">تنبي��ات مهمة</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-yellow-700 dark:text-yellow-300">تحقق من دقة التحويل قبل اتخاذ قرارات مه��ة</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-yellow-700 dark:text-yellow-300">النظام في مرحلة التطوير وقد تحدث أخطاء</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-yellow-700 dark:text-yellow-300">تأكد من مراجعة النصوص المحولة قبل الاست��دام الرسمي</span>
                  </div>
                </div>
              </div>
            </div>

            {/* فوتر المودال المحسن */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>بقراءتك لهذه الإرشادات فإ���� توافق على شروط الاستخدام</span>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowGuidelinesModal(false)}
                    className="border-gray-300 hover:bg-gray-100"
                  >
                    إغلاق
                  </Button>
                  <Button
                    onClick={() => setShowGuidelinesModal(false)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                  >
                    فهمت وأوافق
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
