// خدمة API متقدمة لتحويل الصوت إلى نص مع دعم متعدد المزودين

export interface AudioFile {
  file: File | Blob;
  name: string;
  type: string;
  size: number;
  duration?: number;
}

export interface TranscriptionSettings {
  language: string;
  dialect?: string;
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

export interface AudioProcessingSettings {
  removeNoise: boolean;
  removeSilence: boolean;
  enhanceAudio: boolean;
  normalizeVolume: boolean;
  reduceTempo: boolean;
  amplifyVolume: number;
}

export interface WordTimestamp {
  word: string;
  start: number;
  end: number;
  confidence: number;
  speaker?: string;
}

export interface TranscriptionSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  speaker?: string;
  confidence: number;
  words: WordTimestamp[];
  emotions?: Array<{
    emotion: string;
    confidence: number;
  }>;
}

export interface Speaker {
  id: string;
  name: string;
  color: string;
  confidence: number;
  totalDuration: number;
  segments: TranscriptionSegment[];
}

export interface TranscriptionResult {
  id: string;
  status: 'processing' | 'completed' | 'error';
  progress: number;
  segments: TranscriptionSegment[];
  speakers: Speaker[];
  detectedLanguage?: string;
  detectedDialect?: string;
  overallConfidence: number;
  processingTime: number;
  metadata: {
    audioFormat: string;
    audioDuration: number;
    audioSize: number;
    wordCount: number;
    speakerCount: number;
    processingStages: ProcessingStage[];
  };
}

export interface ProcessingStage {
  id: string;
  name: string;
  description: string;
  progress: number;
  isActive: boolean;
  isCompleted: boolean;
  startTime?: number;
  endTime?: number;
  error?: string;
}

export interface APIProvider {
  id: string;
  name: string;
  type: 'cloud' | 'local';
  isAvailable: boolean;
  capabilities: {
    languages: string[];
    dialects: string[];
    speakerDiarization: boolean;
    emotions: boolean;
    realtime: boolean;
    maxFileSize: number;
    maxDuration: number;
  };
}

class SpeechToTextAPIService {
  private providers: APIProvider[] = [
    {
      id: 'local',
      name: 'المعالج المحلي',
      type: 'local',
      isAvailable: true,
      capabilities: {
        languages: ['ar', 'en'],
        dialects: ['ar-SA', 'ar-EG'],
        speakerDiarization: true,
        emotions: false,
        realtime: false,
        maxFileSize: 500 * 1024 * 1024, // 500MB
        maxDuration: 21600 // 6 hours
      }
    },
    {
      id: 'azure',
      name: 'Microsoft Azure Speech',
      type: 'cloud',
      isAvailable: false,
      capabilities: {
        languages: ['ar', 'en', 'fr', 'es', 'de'],
        dialects: ['ar-SA', 'ar-EG', 'ar-AE'],
        speakerDiarization: true,
        emotions: true,
        realtime: true,
        maxFileSize: 1024 * 1024 * 1024, // 1GB
        maxDuration: 36000 // 10 hours
      }
    },
    {
      id: 'google',
      name: 'Google Cloud Speech-to-Text',
      type: 'cloud',
      isAvailable: false,
      capabilities: {
        languages: ['ar', 'en', 'fr', 'es', 'de', 'ja', 'ko', 'zh'],
        dialects: ['ar-SA', 'ar-EG', 'ar-AE', 'ar-KW'],
        speakerDiarization: true,
        emotions: false,
        realtime: true,
        maxFileSize: 1024 * 1024 * 1024, // 1GB
        maxDuration: 57600 // 16 hours
      }
    },
    {
      id: 'whisper',
      name: 'OpenAI Whisper',
      type: 'local',
      isAvailable: false,
      capabilities: {
        languages: ['ar', 'en', 'fr', 'es', 'de', 'it', 'ja', 'ko', 'zh', 'hi', 'ru', 'pt', 'tr', 'ur'],
        dialects: [],
        speakerDiarization: false,
        emotions: false,
        realtime: false,
        maxFileSize: 25 * 1024 * 1024, // 25MB
        maxDuration: 3600 // 1 hour
      }
    }
  ];

  private currentProvider: string = 'local';
  private baseURL: string = '';
  private apiKey: string = '';
  private onlineMode: boolean = true;

  constructor(config?: {
    baseURL?: string;
    apiKey?: string;
    onlineMode?: boolean;
    preferredProvider?: string;
  }) {
    if (config) {
      this.baseURL = config.baseURL || '';
      this.apiKey = config.apiKey || '';
      this.onlineMode = config.onlineMode ?? true;
      this.currentProvider = config.preferredProvider || 'local';
    }
  }

  // إدارة المزودين
  getAvailableProviders(): APIProvider[] {
    return this.providers.filter(p => 
      this.onlineMode ? true : p.type === 'local'
    );
  }

  setProvider(providerId: string): boolean {
    const provider = this.providers.find(p => p.id === providerId);
    if (provider && provider.isAvailable) {
      this.currentProvider = providerId;
      return true;
    }
    return false;
  }

  getCurrentProvider(): APIProvider | undefined {
    return this.providers.find(p => p.id === this.currentProvider);
  }

  // فحص الإمكانيات
  validateFile(file: AudioFile): { valid: boolean; error?: string } {
    const provider = this.getCurrentProvider();
    if (!provider) {
      return { valid: false, error: 'لم يتم العثور على مزود متاح' };
    }

    if (file.size > provider.capabilities.maxFileSize) {
      return { 
        valid: false, 
        error: `حجم الملف يتجاوز الحد المسموح (${provider.capabilities.maxFileSize / 1024 / 1024} MB)`
      };
    }

    if (file.duration && file.duration > provider.capabilities.maxDuration) {
      return { 
        valid: false, 
        error: `مدة الملف تتجاوز الحد المسموح (${provider.capabilities.maxDuration / 3600} ساعة)`
      };
    }

    return { valid: true };
  }

  // معالجة الملفات الصوتية
  async processAudio(
    audioFile: AudioFile,
    settings: TranscriptionSettings,
    audioSettings: AudioProcessingSettings,
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<TranscriptionResult> {
    const validation = this.validateFile(audioFile);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const provider = this.getCurrentProvider();
    if (!provider) {
      throw new Error('لم يتم العثور على مزود متاح');
    }

    // إنشاء معرف فريد للطلب
    const requestId = `transcription_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // مراحل المعالجة
    const stages: ProcessingStage[] = [
      {
        id: 'upload',
        name: 'رفع الملف',
        description: 'تحميل الملف الصوتي',
        progress: 0,
        isActive: false,
        isCompleted: false
      },
      {
        id: 'preprocessing',
        name: 'معالجة أولية',
        description: 'تحسين جودة الصوت وإزالة التشويش',
        progress: 0,
        isActive: false,
        isCompleted: false
      },
      {
        id: 'language_detection',
        name: 'كشف اللغة',
        description: 'تحديد اللغة واللهجة المستخدمة',
        progress: 0,
        isActive: false,
        isCompleted: false
      },
      {
        id: 'speaker_diarization',
        name: 'تمييز المتحدثين',
        description: 'فصل وتمييز أصوات المتحدثين',
        progress: 0,
        isActive: false,
        isCompleted: false
      },
      {
        id: 'transcription',
        name: 'التحويل إلى نص',
        description: 'تحويل الصوت إلى نص مكتوب',
        progress: 0,
        isActive: false,
        isCompleted: false
      },
      {
        id: 'postprocessing',
        name: 'معالجة نهائية',
        description: 'تنظيف وتحسين النص النهائي',
        progress: 0,
        isActive: false,
        isCompleted: false
      }
    ];

    try {
      return await this.processWithProvider(
        provider,
        audioFile,
        settings,
        audioSettings,
        stages,
        onProgress
      );
    } catch (error) {
      // في حالة فشل المزود الحالي، جرب مزود آخر
      if (this.onlineMode) {
        const fallbackProvider = this.providers.find(p => 
          p.id !== this.currentProvider && p.isAvailable && p.type === 'local'
        );
        
        if (fallbackProvider) {
          console.warn(`فشل في استخدام ${provider.name}، التبديل إلى ${fallbackProvider.name}`);
          return await this.processWithProvider(
            fallbackProvider,
            audioFile,
            settings,
            audioSettings,
            stages,
            onProgress
          );
        }
      }
      
      throw error;
    }
  }

  private async processWithProvider(
    provider: APIProvider,
    audioFile: AudioFile,
    settings: TranscriptionSettings,
    audioSettings: AudioProcessingSettings,
    stages: ProcessingStage[],
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<TranscriptionResult> {
    const startTime = Date.now();

    // معالجة محلية أو خارجية
    if (provider.type === 'local') {
      return await this.processLocally(
        audioFile,
        settings,
        audioSettings,
        stages,
        onProgress
      );
    } else {
      return await this.processWithCloudAPI(
        provider,
        audioFile,
        settings,
        audioSettings,
        stages,
        onProgress
      );
    }
  }

  private async processLocally(
    audioFile: AudioFile,
    settings: TranscriptionSettings,
    audioSettings: AudioProcessingSettings,
    stages: ProcessingStage[],
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<TranscriptionResult> {
    const startTime = Date.now();

    // مرحلة 1: رفع الملف
    await this.updateStage(stages, 'upload', 100, true, onProgress);

    // مرحلة 2: معالجة أولية
    await this.simulateProcessingStage(stages, 'preprocessing', 2000, onProgress);

    // مرحلة 3: كشف اللغة
    await this.simulateProcessingStage(stages, 'language_detection', 1500, onProgress);
    const detectedLanguage = settings.autoDetectLanguage ? 'ar-SA' : settings.language;
    const detectedDialect = settings.autoDetectDialect ? 'ar-SA-najd' : settings.dialect;

    // مرحلة 4: تمييز المتحدثين
    const speakers: Speaker[] = [];
    if (settings.speakerDiarization) {
      await this.simulateProcessingStage(stages, 'speaker_diarization', 2500, onProgress);
      
      // محاكاة المتحدثين
      speakers.push(
        {
          id: 'speaker1',
          name: 'المتحدث الأول',
          color: '#3B82F6',
          confidence: 0.95,
          totalDuration: 45,
          segments: []
        },
        {
          id: 'speaker2',
          name: 'المتحدث الثاني',
          color: '#EF4444',
          confidence: 0.88,
          totalDuration: 30,
          segments: []
        }
      );
    }

    // مرحلة 5: التحويل إلى نص
    await this.simulateProcessingStage(stages, 'transcription', 3000, onProgress);
    
    // محاكاة النتائج
    const segments: TranscriptionSegment[] = [
      {
        id: 'seg1',
        start: 0,
        end: 15,
        text: 'مرحباً بكم في خدمة تحويل الصوت إلى نص المتطورة',
        speaker: speakers.length > 0 ? 'speaker1' : undefined,
        confidence: 0.95,
        words: [
          { word: 'مرحباً', start: 0, end: 1.2, confidence: 0.98, speaker: 'speaker1' },
          { word: 'بكم', start: 1.2, end: 1.8, confidence: 0.94, speaker: 'speaker1' },
          // ... المزيد من الكلمات
        ]
      },
      {
        id: 'seg2',
        start: 15,
        end: 30,
        text: 'هذه خدمة ذكاء اصطناعي متقدمة تدعم جميع اللغات والتقنيات الحديثة',
        speaker: speakers.length > 1 ? 'speaker2' : undefined,
        confidence: 0.88,
        words: []
      },
      {
        id: 'seg3',
        start: 30,
        end: 45,
        text: 'النظام يدعم تحسين جودة الصوت وإزالة التشويش تلقائياً مع دقة عالية',
        speaker: speakers.length > 0 ? 'speaker1' : undefined,
        confidence: 0.92,
        words: []
      }
    ];

    // مرحلة 6: معالجة نهائية
    await this.simulateProcessingStage(stages, 'postprocessing', 1000, onProgress);

    const endTime = Date.now();
    const processingTime = (endTime - startTime) / 1000;

    return {
      id: `local_${Date.now()}`,
      status: 'completed',
      progress: 100,
      segments,
      speakers,
      detectedLanguage,
      detectedDialect,
      overallConfidence: 92,
      processingTime,
      metadata: {
        audioFormat: audioFile.type,
        audioDuration: audioFile.duration || 75,
        audioSize: audioFile.size,
        wordCount: segments.reduce((count, seg) => count + seg.text.split(' ').length, 0),
        speakerCount: speakers.length,
        processingStages: stages
      }
    };
  }

  private async processWithCloudAPI(
    provider: APIProvider,
    audioFile: AudioFile,
    settings: TranscriptionSettings,
    audioSettings: AudioProcessingSettings,
    stages: ProcessingStage[],
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<TranscriptionResult> {
    // إعداد البيانات للإرسال
    const formData = new FormData();
    formData.append('audio', audioFile.file);
    formData.append('settings', JSON.stringify(settings));
    formData.append('audioSettings', JSON.stringify(audioSettings));
    formData.append('provider', provider.id);

    try {
      // رفع الملف
      await this.updateStage(stages, 'upload', 50, false, onProgress);

      const response = await fetch(`${this.baseURL}/api/speech-to-text`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Provider': provider.id
        },
        body: formData
      });

      await this.updateStage(stages, 'upload', 100, true, onProgress);

      if (!response.ok) {
        throw new Error(`خطأ في API: ${response.statusText}`);
      }

      // متابعة حالة المعالجة
      const result = await response.json();
      
      if (result.jobId) {
        return await this.pollJobStatus(result.jobId, stages, onProgress);
      } else {
        // معالجة فورية
        return result;
      }
    } catch (error) {
      console.error('خطأ في API:', error);
      throw new Error(`فشل في الاتصال بـ ${provider.name}: ${error.message}`);
    }
  }

  private async pollJobStatus(
    jobId: string,
    stages: ProcessingStage[],
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<TranscriptionResult> {
    const maxAttempts = 60; // 5 دقائق
    let attempts = 0;

    while (attempts < maxAttempts) {
      try {
        const response = await fetch(`${this.baseURL}/api/speech-to-text/status/${jobId}`, {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`
          }
        });

        if (!response.ok) {
          throw new Error(`خطأ في فحص الحالة: ${response.statusText}`);
        }

        const status = await response.json();

        // تحديث مراحل المعالجة
        if (status.currentStage && onProgress) {
          const stage = stages.find(s => s.id === status.currentStage);
          if (stage) {
            await this.updateStage(stages, status.currentStage, status.progress, status.completed, onProgress);
          }
        }

        if (status.status === 'completed') {
          return status.result;
        } else if (status.status === 'error') {
          throw new Error(status.error);
        }

        // انتظار 5 ثوان قبل المحاولة التالية
        await new Promise(resolve => setTimeout(resolve, 5000));
        attempts++;
      } catch (error) {
        console.error('خطأ في فحص حالة المهمة:', error);
        attempts++;
        
        if (attempts >= maxAttempts) {
          throw new Error('انتهت مهلة انتظار المعالجة');
        }
        
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }

    throw new Error('انتهت مهلة انتظار المعالجة');
  }

  private async simulateProcessingStage(
    stages: ProcessingStage[],
    stageId: string,
    duration: number,
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<void> {
    const steps = 20;
    const stepDuration = duration / steps;

    for (let i = 0; i <= steps; i++) {
      const progress = (i / steps) * 100;
      const isCompleted = i === steps;
      await this.updateStage(stages, stageId, progress, isCompleted, onProgress);
      
      if (!isCompleted) {
        await new Promise(resolve => setTimeout(resolve, stepDuration));
      }
    }
  }

  private async updateStage(
    stages: ProcessingStage[],
    stageId: string,
    progress: number,
    completed: boolean,
    onProgress?: (stage: ProcessingStage) => void
  ): Promise<void> {
    const stage = stages.find(s => s.id === stageId);
    if (stage) {
      stage.progress = progress;
      stage.isActive = !completed && progress > 0;
      stage.isCompleted = completed;
      
      if (stage.isActive && !stage.startTime) {
        stage.startTime = Date.now();
      }
      
      if (completed && !stage.endTime) {
        stage.endTime = Date.now();
      }

      if (onProgress) {
        onProgress({ ...stage });
      }
    }
  }

  // اختبار الاتصال
  async testConnection(): Promise<{ success: boolean; provider: string; latency: number; error?: string }> {
    const provider = this.getCurrentProvider();
    if (!provider) {
      return { success: false, provider: 'none', latency: 0, error: 'لا يوجد مزود متاح' };
    }

    const startTime = Date.now();

    try {
      if (provider.type === 'local') {
        // اختبار محلي
        await new Promise(resolve => setTimeout(resolve, 100));
        return { 
          success: true, 
          provider: provider.name, 
          latency: Date.now() - startTime 
        };
      } else {
        // اختبار API خارجي
        const response = await fetch(`${this.baseURL}/api/speech-to-text/health`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'X-Provider': provider.id
          }
        });

        if (response.ok) {
          return { 
            success: true, 
            provider: provider.name, 
            latency: Date.now() - startTime 
          };
        } else {
          return { 
            success: false, 
            provider: provider.name, 
            latency: Date.now() - startTime,
            error: `خطأ في الاتصال: ${response.statusText}`
          };
        }
      }
    } catch (error) {
      return { 
        success: false, 
        provider: provider.name, 
        latency: Date.now() - startTime,
        error: error.message
      };
    }
  }

  // إدارة الكاش
  private cache = new Map<string, TranscriptionResult>();

  private getCacheKey(audioFile: AudioFile, settings: TranscriptionSettings): string {
    const settingsHash = btoa(JSON.stringify(settings)).substring(0, 16);
    const fileHash = `${audioFile.name}_${audioFile.size}_${audioFile.type}`;
    return `${fileHash}_${settingsHash}`;
  }

  getCachedResult(audioFile: AudioFile, settings: TranscriptionSettings): TranscriptionResult | null {
    const key = this.getCacheKey(audioFile, settings);
    return this.cache.get(key) || null;
  }

  setCachedResult(audioFile: AudioFile, settings: TranscriptionSettings, result: TranscriptionResult): void {
    const key = this.getCacheKey(audioFile, settings);
    this.cache.set(key, result);
    
    // تنظيف الكاش (الاحتفاظ بآخر 10 نتائج)
    if (this.cache.size > 10) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
  }

  clearCache(): void {
    this.cache.clear();
  }
}

// إنشاء instance مفرد
export const speechToTextAPI = new SpeechToTextAPIService({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000',
  apiKey: process.env.REACT_APP_API_KEY || '',
  onlineMode: true,
  preferredProvider: 'local'
});

export default speechToTextAPI;
