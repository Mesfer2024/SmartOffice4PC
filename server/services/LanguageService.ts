// Using inline language configuration to avoid importing from client in server
const languages = {
  'ar-SA': { name: 'العربية (السعودية)', nativeName: 'العربية (السعودية)', code: 'ar-SA' },
  'en-US': { name: 'English (US)', nativeName: 'English (US)', code: 'en-US' },
  'fr-FR': { name: 'French (France)', nativeName: 'Français (France)', code: 'fr-FR' }
};

const arabicDialects = [
  { code: 'ar-SA', name: 'السعودية', flag: '🇸🇦' },
  { code: 'ar-EG', name: 'مصر', flag: '🇪🇬' },
  { code: 'ar-AE', name: 'الإمارات', flag: '🇦🇪' }
];

export interface LanguageSettings {
  language: string;
  languageCode: string;
  autoDetect: boolean;
  dialect?: string;
  includeTimestamps: boolean;
  speakerDiarization: boolean;
  detectEmotions: boolean;
}

export interface ProcessingResponse {
  success: boolean;
  data?: {
    originalFileName: string;
    fileSize: number;
    isVideo: boolean;
    duration: number;
    jobId?: string;
    totalChunks?: number;
    convertedText?: string;
    detectedLanguage?: string;
    detectedDialect?: string;
    languageError?: string;
  };
  error?: string;
}

export class LanguageService {
  private static instance: LanguageService;
  
  private constructor() {}
  
  public static getInstance(): LanguageService {
    if (!LanguageService.instance) {
      LanguageService.instance = new LanguageService();
    }
    return LanguageService.instance;
  }

  /**
   * التحقق من دعم اللغة المختارة
   */
  public validateLanguage(languageCode: string): { isSupported: boolean; error?: string } {
    // قائمة اللغات المدعومة من الخدمة الخارجية
    const supportedLanguages = [
      'auto', 'ar-SA', 'ar-EG', 'ar-AE', 'ar-KW', 'ar-LB', 'ar-MA', 'ar-JO',
      'en-US', 'en-GB', 'en-AU', 'fr-FR', 'fr-CA', 'es-ES', 'es-MX',
      'de-DE', 'it-IT', 'pt-BR', 'pt-PT', 'ru-RU', 'zh-CN', 'zh-TW',
      'ja-JP', 'ko-KR', 'hi-IN', 'th-TH', 'vi-VN', 'tr-TR', 'ur-PK',
      'fa-IR', 'he-IL', 'id-ID', 'ms-MY'
    ];

    if (languageCode === 'auto') {
      return { isSupported: true };
    }

    if (!supportedLanguages.includes(languageCode)) {
      return {
        isSupported: false,
        error: `اللغة "${languageCode}" غير مدعومة حال��اً من خدمة التحويل الخارجية`
      };
    }

    return { isSupported: true };
  }

  /**
   * تحضير معاملات اللغة للخدمة الخارجية
   */
  public prepareLanguageParameters(settings: LanguageSettings): Record<string, any> {
    const params: Record<string, any> = {
      language: settings.autoDetect ? 'auto' : settings.languageCode,
      include_timestamps: settings.includeTimestamps,
      speaker_diarization: settings.speakerDiarization,
      detect_emotions: settings.detectEmotions
    };

    // إضافة معاملات اللهجة العربية
    if (settings.dialect && settings.language.startsWith('ar') && settings.dialect !== 'auto') {
      params.dialect = settings.dialect;
    }

    // إضافة معاملات محددة حسب اللغة
    if (settings.languageCode.startsWith('en')) {
      params.accent = 'auto'; // كشف اللكنة تلقائياً للإنجليزية
    }

    if (settings.languageCode.startsWith('zh')) {
      params.variant = settings.languageCode === 'zh-CN' ? 'simplified' : 'traditional';
    }

    return params;
  }

  /**
   * كشف اللغة من محتوى الملف (محاكاة)
   */
  public async detectLanguageFromAudio(audioBuffer: Buffer): Promise<{ language: string; confidence: number; dialect?: string }> {
    // هذه محاكاة - في التطبيق الحقيقي سيتم استخدام خدمة كشف اللغة
    await new Promise(resolve => setTimeout(resolve, 100));

    // محاكاة الكشف بناءً على خصائص الملف
    const detectionResults = [
      { language: 'ar-SA', confidence: 0.95, dialect: 'ar-SA-najd' },
      { language: 'en-US', confidence: 0.88 },
      { language: 'fr-FR', confidence: 0.82 }
    ];

    return detectionResults[0]; // إرجاع أعلى نتيجة
  }

  /**
   * تحضير النص المحول مع معلومات اللغة
   */
  public formatTranscriptionResult(text: string, languageInfo: { language: string; dialect?: string; confidence: number }): {
    text: string;
    metadata: {
      detectedLanguage: string;
      detectedDialect?: string;
      confidence: number;
      languageLabel: string;
    };
  } {
    const languageEntry = this.findLanguageByCode(languageInfo.language);
    
    return {
      text,
      metadata: {
        detectedLanguage: languageInfo.language,
        detectedDialect: languageInfo.dialect,
        confidence: languageInfo.confidence,
        languageLabel: languageEntry?.label || 'غير معروف'
      }
    };
  }

  /**
   * البحث عن لغة بالكود
   */
  private findLanguageByCode(code: string): { value: string; label: string; flag: string; code: string } | undefined {
    // في التطبيق الحقيقي، يجب استيراد قائمة اللغات من مكان مشترك
    const mockLanguages = [
      { value: "ar", label: "العربية (فصحى)", flag: "🇸🇦", code: "ar-SA" },
      { value: "en", label: "الإنجليزية (أمريكية)", flag: "🇺🇸", code: "en-US" },
      { value: "fr", label: "الفرنسية", flag: "🇫🇷", code: "fr-FR" }
      // ... باقي اللغات
    ];

    return mockLanguages.find(lang => lang.code === code || lang.value === code);
  }

  /**
   * تقسيم الملف مع الحفاظ على إعدادات اللغة
   */
  public async processFileWithLanguageConsistency(
    audioBuffer: Buffer, 
    settings: LanguageSettings,
    maxChunkDuration: number = 300 // 5 دقائق
  ): Promise<{
    chunks: Buffer[];
    languageSettings: LanguageSettings[];
    totalDuration: number;
  }> {
    // محاكاة تقسيم الملف
    const chunks: Buffer[] = [];
    const languageSettings: LanguageSettings[] = [];
    
    // تقسيم الملف إلى قطع مع الحفاظ على إعدادات اللغة ��لموحدة
    const chunkCount = Math.ceil(audioBuffer.length / (maxChunkDuration * 1000)); // تقريبي
    
    for (let i = 0; i < chunkCount; i++) {
      const start = i * maxChunkDuration * 1000;
      const end = Math.min(start + maxChunkDuration * 1000, audioBuffer.length);
      
      chunks.push(audioBuffer.slice(start, end));
      languageSettings.push({ ...settings }); // نفس الإعدادات لكل قطعة
    }

    return {
      chunks,
      languageSettings,
      totalDuration: audioBuffer.length / 1000 // تقريبي
    };
  }

  /**
   * دمج النصوص من قطع متعددة مع الحفاظ على سياق اللغة
   */
  public mergeTranscriptionResults(results: Array<{
    text: string;
    language: string;
    startTime: number;
    endTime: number;
  }>): {
    finalText: string;
    languageConsistency: {
      dominant: string;
      variations: string[];
      confidence: number;
    };
  } {
    const finalText = results.map(result => result.text).join(' ');
    
    // تحليل تناسق اللغة عبر القطع
    const languages = results.map(r => r.language);
    const dominantLanguage = this.getMostFrequent(languages);
    const variations = [...new Set(languages)];
    const confidence = languages.filter(l => l === dominantLanguage).length / languages.length;

    return {
      finalText,
      languageConsistency: {
        dominant: dominantLanguage,
        variations,
        confidence
      }
    };
  }

  private getMostFrequent(array: string[]): string {
    const frequency: Record<string, number> = {};
    let maxCount = 0;
    let mostFrequent = array[0];

    for (const item of array) {
      frequency[item] = (frequency[item] || 0) + 1;
      if (frequency[item] > maxCount) {
        maxCount = frequency[item];
        mostFrequent = item;
      }
    }

    return mostFrequent;
  }
}

export const languageService = LanguageService.getInstance();
