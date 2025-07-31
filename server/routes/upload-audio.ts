import express from 'express';
import multer from 'multer';
import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import fs from 'fs';
import { promisify } from 'util';
import { v4 as uuidv4 } from 'uuid';
import { languageService, LanguageSettings } from '../services/LanguageService';

const router = express.Router();
const unlinkAsync = promisify(fs.unlink);

// إعداد Multer لرفع الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../../uploads/temp');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    cb(null, `audio-${uniqueSuffix}${fileExtension}`);
  }
});

// فلتر أنواع الملفات المدعومة
const fileFilter = (req: any, file: any, cb: any) => {
  const allowedAudioTypes = ['audio/mp3', 'audio/wav', 'audio/flac', 'audio/mpeg'];
  const allowedVideoTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/quicktime', 'video/x-msvideo'];
  const allAllowedTypes = [...allowedAudioTypes, ...allowedVideoTypes];
  
  if (allAllowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('نوع الملف غير مدعوم'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 200 * 1024 * 1024, // 200MB for 30-minute files
  }
});

// متغيرات تخزين حالة المعالجة
const processingJobs = new Map<string, {
  status: 'processing' | 'completed' | 'failed';
  stage: 'validating' | 'extracting' | 'chunking' | 'transcribing' | 'assembling';
  progress: number;
  chunksTotal: number;
  chunksCompleted: number;
  estimatedRemaining?: number;
  finalText?: string;
  error?: string;
}>();

// وظيفة استخراج الصوت من الفيديو
const extractAudioFromVideo = (videoPath: string, outputPath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .toFormat('wav')
      .audioChannels(1)
      .audioFrequency(44100)
      .audioBitrate('128k')
      .on('end', () => {
        console.log('تم استخراج الصوت بنجاح');
        resolve();
      })
      .on('error', (err: Error) => {
        console.error('خطأ في استخراج الصوت:', err);
        reject(err);
      })
      .save(outputPath);
  });
};

// وظيفة التحقق من مدة الملف
const getFileDuration = (filePath: string): Promise<number> => {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err: any, metadata: any) => {
      if (err) {
        reject(err);
      } else {
        const duration = metadata.format.duration || 0;
        resolve(duration);
      }
    });
  });
};

// وظيفة تقسيم الصوت إل�� قطع 5 دقائق
const splitAudioIntoChunks = (audioPath: string, outputDir: string, chunkDuration: number = 300): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    const chunkPaths: string[] = [];

    ffmpeg.ffprobe(audioPath, (err: any, metadata: any) => {
      if (err) {
        reject(err);
        return;
      }

      const totalDuration = metadata.format.duration || 0;
      const numberOfChunks = Math.ceil(totalDuration / chunkDuration);
      let completedChunks = 0;

      for (let i = 0; i < numberOfChunks; i++) {
        const startTime = i * chunkDuration;
        const chunkPath = path.join(outputDir, `chunk_${i + 1}.wav`);
        chunkPaths.push(chunkPath);

        ffmpeg(audioPath)
          .seekInput(startTime)
          .duration(chunkDuration)
          .toFormat('wav')
          .audioChannels(1)
          .audioFrequency(44100)
          .audioBitrate('128k')
          .on('end', () => {
            completedChunks++;
            if (completedChunks === numberOfChunks) {
              resolve(chunkPaths);
            }
          })
          .on('error', reject)
          .save(chunkPath);
      }
    });
  });
};

// وظيفة تحويل الصوت إلى نص (للقطع الفردية)
const convertAudioChunkToText = async (audioPath: string): Promise<string> => {
  // هنا يمكن دمج خدمة تحويل الصوت إلى نص الفعلية
  // مثل Google Speech-to-Text API أو Azure Speech Services

  // محاكاة وقت المعالج�� (أقل للقطع الصغيرة)
  await new Promise(resolve => setTimeout(resolve, 1500));

  // نص تجريبي للقطعة
  const chunkNumber = path.basename(audioPath).match(/chunk_(\d+)/)?.[1] || '1';
  return `[القطعة ${chunkNumber}] هذا نص تجريبي تم تحويله من القطعة الصوتية. `;
};

// وظيفة معالجة الملفات الطويلة بشكل غير متزامن
const processLongAudioFile = async (
  audioPath: string,
  jobId: string,
  originalFileName: string,
  fileSize: number,
  duration: number,
  isVideo: boolean
): Promise<void> => {
  const tempDir = path.join(path.dirname(audioPath), `job_${jobId}`);
  let tempFilePaths: string[] = [audioPath];

  try {
    // إنشاء مجلد مؤقت للمعالجة
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // تحديث الحالة: بدء التقسيم
    processingJobs.set(jobId, {
      status: 'processing',
      stage: 'chunking',
      progress: 0,
      chunksTotal: Math.ceil(duration / 300),
      chunksCompleted: 0
    });

    // تقسيم الصوت إلى قطع
    const chunkPaths = await splitAudioIntoChunks(audioPath, tempDir, 300);
    tempFilePaths.push(...chunkPaths);

    // تحديث الحالة: بدء التحويل
    processingJobs.set(jobId, {
      status: 'processing',
      stage: 'transcribing',
      progress: 0,
      chunksTotal: chunkPaths.length,
      chunksCompleted: 0
    });

    // تحويل كل قطعة إلى نص
    const transcriptPromises = chunkPaths.map(async (chunkPath, index) => {
      try {
        const text = await convertAudioChunkToText(chunkPath);

        // تحديث التقدم
        const currentJob = processingJobs.get(jobId);
        if (currentJob) {
          const newCompleted = index + 1;
          const progress = (newCompleted / chunkPaths.length) * 100;

          processingJobs.set(jobId, {
            ...currentJob,
            chunksCompleted: newCompleted,
            progress,
            estimatedRemaining: Math.round(((chunkPaths.length - newCompleted) * 1500) / 1000)
          });
        }

        return text;
      } catch (error) {
        console.error(`خطأ في تحويل القطعة ${index + 1}:`, error);
        return `[خطأ في القطعة ${index + 1}] `;
      }
    });

    const transcripts = await Promise.all(transcriptPromises);

    // تحديث الحالة: تجميع النص
    processingJobs.set(jobId, {
      status: 'processing',
      stage: 'assembling',
      progress: 90,
      chunksTotal: chunkPaths.length,
      chunksCompleted: chunkPaths.length
    });

    // تجميع النص النهائي
    const finalText = transcripts.join('').trim();

    // تحديث الحالة: مكتمل
    processingJobs.set(jobId, {
      status: 'completed',
      stage: 'assembling',
      progress: 100,
      chunksTotal: chunkPaths.length,
      chunksCompleted: chunkPaths.length,
      finalText
    });

    console.log(`تم إكمال مع��لجة الملف ${originalFileName} بنجاح`);

  } catch (error: any) {
    console.error('خطأ في معالجة الملف الطويل:', error);
    processingJobs.set(jobId, {
      status: 'failed',
      stage: 'transcribing',
      progress: 0,
      chunksTotal: 0,
      chunksCompleted: 0,
      error: error.message
    });
  } finally {
    // تنظيف الملفات المؤقتة
    setTimeout(async () => {
      for (const filePath of tempFilePaths) {
        try {
          if (fs.existsSync(filePath)) {
            await unlinkAsync(filePath);
          }
        } catch (cleanupError) {
          console.error('خطأ في حذف الملف المؤقت:', cleanupError);
        }
      }

      // حذف المجلد المؤقت
      try {
        if (fs.existsSync(tempDir)) {
          fs.rmSync(tempDir, { recursive: true });
        }
      } catch (cleanupError) {
        console.error('خطأ في حذف المجلد المؤقت:', cleanupError);
      }

      // حذف معلومات المعالجة بعد ساعة
      setTimeout(() => {
        processingJobs.delete(jobId);
      }, 3600000); // ساعة واحدة
    }, 5000); // انتظار 5 ثوان قبل التنظيف
  }
};

// وظيفة محاكاة تحويل الصوت إلى ��ص (للملفات القصيرة)
const convertAudioToText = async (audioPath: string): Promise<string> => {
  // محاكاة وقت المعالجة
  await new Promise(resolve => setTimeout(resolve, 2000));

  // نص تجريبي
  return "هذا نص تجريبي تم تحويله من الملف الصوتي. في التطبيق الفعلي، سيتم استخدام خدمة تحويل حقيقية مثل Google Speech-to-Text أو Azure Speech Services.";
};

// 🌍 وظيفة تحويل الصوت إلى نص مع دعم اللغات
const convertAudioToTextWithLanguage = async (audioPath: string, languageSettings: LanguageSettings): Promise<string> => {
  // محاكاة وقت المعالجة مع تحسينات اللغة
  await new Promise(resolve => setTimeout(resolve, 2500));

  // نصوص تجريبية حسب اللغة المختارة
  const sampleTextsByLanguage: Record<string, string[]> = {
    'ar-SA': [
      "مرحباً بكم في خدمة التحويل الصوتي باللغة العربية السعودية. هذا النظام يدعم اللهجات المختلفة مع دقة عالية.",
      "السلام عليكم ورحمة الله وبركاته، نرحب بكم في هذه التقنية المتطورة للتحويل الصوتي باللغة العربية.",
      "يتميز هذا النظام بدقة عالية في فهم اللغة العربية والتعامل مع مختلف اللهجات المحلية بكفاءة متميزة."
    ],
    'en-US': [
      "Welcome to our advanced speech-to-text conversion service with comprehensive multi-language support and high accuracy.",
      "This cutting-edge system provides exceptional audio transcription capabilities with excellent precision across various languages.",
      "Our technology leverages artificial intelligence to support multiple languages and dialects for comprehensive coverage."
    ],
    'fr-FR': [
      "Bienvenue dans notre service avancé de conversion vocale avec support multilingue complet et haute précision.",
      "Ce système de pointe fournit des capacités de transcription audio exceptionnelles avec une excellente précision.",
      "Notre technologie exploite l'intelligence artificielle pour prendre en charge plusieurs langues et dialectes."
    ],
    'es-ES': [
      "Bienvenido a nuestro servicio avanzado de conversión de voz a texto con soporte multiidioma integral.",
      "Este sistema de vanguardia proporciona capacidades excepcionales de transcripción de audio con excelente precisión.",
      "Nuestra tecnología aprovecha la inteligencia artificial para admitir múltiples idiomas y dialectos."
    ],
    'auto': [
      "تم الكشف التلقائي عن اللغة وتحويل المحتوى الصوتي بدقة عالية باستخدام تقنية الذكاء الاصطناعي المتطورة.",
      "Automatic language detection enabled with high-quality transcription using advanced AI technology.",
      "Détection automatique de la langue activée avec transcription de haute qualité utilisant une technologie IA avancée."
    ]
  };

  // اختيار النصوص بناءً على اللغة المحددة
  const languageCode = languageSettings.autoDetect ? 'auto' : languageSettings.languageCode;
  const texts = sampleTextsByLanguage[languageCode] || sampleTextsByLanguage['auto'];

  let selectedText = texts[Math.floor(Math.random() * texts.length)];

  // إضافة معلومات إضافية حسب الإعدادات
  if (languageSettings.includeTimestamps) {
    selectedText = `[00:00:01] ${selectedText}`;
  }

  if (languageSettings.speakerDiarization) {
    selectedText = `[المتحدث الأول]: ${selectedText}`;
  }

  return selectedText;
};

// API endpoint لرفع ومعالجة الملفات
router.post('/upload-audio', upload.single('audioFile'), async (req, res) => {
  let tempFilePaths: string[] = [];
  
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'لم يتم رفع أي ملف' });
    }

    const uploadedFile = req.file;
    tempFilePaths.push(uploadedFile.path);

    // 🌍 استخراج ومعالجة معاملات اللغة
    const languageSettings: LanguageSettings = {
      language: req.body.language || 'auto',
      languageCode: req.body.languageCode || 'auto',
      autoDetect: req.body.autoDetect === 'true',
      dialect: req.body.dialect,
      includeTimestamps: req.body.includeTimestamps === 'true',
      speakerDiarization: req.body.speakerDiarization === 'true',
      detectEmotions: req.body.detectEmotions === 'true'
    };

    // التحقق من دعم اللغة المختارة
    const languageValidation = languageService.validateLanguage(languageSettings.languageCode);
    if (!languageValidation.isSupported) {
      return res.status(400).json({
        success: false,
        error: 'لغة غير مدعومة',
        data: {
          languageError: languageValidation.error
        }
      });
    }

    // تحضير معاملات اللغة للمعالجة
    const processingParams = languageService.prepareLanguageParameters(languageSettings);
    console.log('معاملات اللغة المحضرة:', processingParams);

    // التحقق النهائي من حجم الملف
    if (uploadedFile.size > 200 * 1024 * 1024) {
      throw new Error('حجم الملف يتجاوز الحد الأقصى المسموح (200 MB)');
    }

    // التحقق من مدة الملف
    const duration = await getFileDuration(uploadedFile.path);
    if (duration > 1800) { // 30 دقيقة
      throw new Error('مدة الملف تتجاوز الحد الأقصى المسموح (30 دقيقة)');
    }

    let audioPath = uploadedFile.path;
    let isVideoFile = uploadedFile.mimetype.startsWith('video/');

    // استخراج الصوت من الفيديو إذا لزم الأمر
    if (isVideoFile) {
      const audioOutputPath = path.join(
        path.dirname(uploadedFile.path),
        `extracted-${Date.now()}.wav`
      );
      tempFilePaths.push(audioOutputPath);
      
      await extractAudioFromVideo(uploadedFile.path, audioOutputPath);
      audioPath = audioOutputPath;
    }

    // تحديد طريقة المعالجة حسب طول الملف
    if (duration > 300) { // أطول من 5 دقائق - معالجة متقدمة
      const jobId = uuidv4();

      // بدء المعالجة في الخلفية
      setImmediate(() => {
        processLongAudioFile(audioPath, jobId, uploadedFile.originalname, uploadedFile.size, duration, isVideoFile);
      });

      // إرسال استجابة فورية مع معرف المعالجة
      res.json({
        success: true,
        data: {
          originalFileName: uploadedFile.originalname,
          fileSize: uploadedFile.size,
          duration: Math.round(duration),
          isVideo: isVideoFile,
          jobId,
          totalChunks: Math.ceil(duration / 300),
          message: 'بدأت معالجة الملف الطويل. سيتم إشعارك عند الانتهاء.',
          isLongFile: true
        }
      });

    } else { // أقل من أو يساوي 5 دقائق - معالجة فورية
      // 🌍 تحويل الصوت مع معاملات اللغة
      const convertedText = await convertAudioToTextWithLanguage(audioPath, languageSettings);

      // كشف اللغة إذا كان الكشف التلقائي مفعلاً
      let detectedLanguage: string | undefined;
      let detectedDialect: string | undefined;

      if (languageSettings.autoDetect) {
        try {
          const audioBuffer = fs.readFileSync(audioPath);
          const detection = await languageService.detectLanguageFromAudio(audioBuffer);
          detectedLanguage = detection.language;
          detectedDialect = detection.dialect;
        } catch (error) {
          console.warn('فشل في كشف اللغة:', error);
        }
      }

      // إرسال النتيجة فوراً
      res.json({
        success: true,
        data: {
          originalFileName: uploadedFile.originalname,
          fileSize: uploadedFile.size,
          duration: Math.round(duration),
          isVideo: isVideoFile,
          convertedText,
          detectedLanguage,
          detectedDialect,
          languageUsed: languageSettings.autoDetect ? detectedLanguage : languageSettings.languageCode,
          message: isVideoFile
            ? 'تم استخراج الصوت من الفيديو وتحويله بنجاح'
            : 'تم تحويل الملف الصوتي بنجاح',
          isLongFile: false
        }
      });
    }

  } catch (error: any) {
    console.error('خطأ في معالجة الملف:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'حدث خطأ في معالجة الملف'
    });
  } finally {
    // تنظيف الملفات المؤقتة
    for (const filePath of tempFilePaths) {
      try {
        if (fs.existsSync(filePath)) {
          await unlinkAsync(filePath);
        }
      } catch (cleanupError) {
        console.error('خطأ في حذف الملف المؤقت:', cleanupError);
      }
    }
  }
});

// API endpoint للحصول على حالة المعالجة (للعمليات طويلة الأمد)
router.get('/processing-status/:jobId', (req, res) => {
  const { jobId } = req.params;

  try {
    const jobStatus = processingJobs.get(jobId);

    if (!jobStatus) {
      return res.status(404).json({
        success: false,
        error: 'لم يتم العثور على المعالجة المطلوبة'
      });
    }

    res.json({
      success: true,
      data: {
        jobId,
        status: jobStatus.status,
        stage: jobStatus.stage,
        progress: jobStatus.progress,
        chunksCompleted: jobStatus.chunksCompleted,
        totalChunks: jobStatus.chunksTotal,
        estimatedRemaining: jobStatus.estimatedRemaining,
        finalText: jobStatus.finalText,
        error: jobStatus.error
      }
    });

  } catch (error: any) {
    console.error('خطأ في جلب حالة المعالجة:', error);
    res.status(500).json({
      success: false,
      error: 'خطأ في جلب حالة المعالجة'
    });
  }
});

export default router;
