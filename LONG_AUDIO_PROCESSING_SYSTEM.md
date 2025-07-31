# نظام معالجة الملفات الصوتية الطويلة (30 دقيقة)

## نظرة عامة

تم تطوير نظام متقدم لمعالجة الملفات الصوتية والمرئية حتى 30 دقيقة مع تقسيم ذكي إلى قطع 5 دقائق للتوافق مع قيود خدمة التحويل الخارجية.

## الميزات الجديدة

### 1. دعم الملفات الطويلة
- **الحد الأقصى للتسجيل:** 30 دقيقة (1800 ثانية)
- **الحد الأقصى لرفع الملفات:** 30 دقيقة / 200 ميجابايت
- **التقسيم الذكي:** تلقائياً إلى قطع 5 دقائق
- **معالجة غير متزامنة:** لا تحجب الخادم

### 2. واجهة المستخدم المحسنة

#### ✅ تسجيل محسن
```typescript
const MAX_RECORDING_DURATION = 1800; // 30 دقيقة
const WARNING_TIME = 1740; // تحذير عند 29 دقيقة
```

#### ✅ مؤشرات التقدم المتقدمة
- تقدم الرفع العام
- تقدم المعالجة بالقطع
- مراحل المعالجة التفصيلية:
  - التحقق من الملف
  - استخراج الصوت
  - تقسيم الملف
  - تحويل القطع
  - تجميع النص

#### ✅ عرض الحالة التفاعلي
```jsx
{chunksTotal > 1 && (
  <div>
    <span>قطع مكتملة: {chunksCompleted} من {chunksTotal}</span>
    <Progress value={processingProgress} />
    
    {/* مراحل المعالجة المرئية */}
    <div className="grid grid-cols-4 gap-2">
      <div className={getStageStatus('validating')}>✓ التحقق</div>
      <div className={getStageStatus('extracting')}>⟳ استخراج</div>
      <div className={getStageStatus('chunking')}>○ تقسيم</div>
      <div className={getStageStatus('transcribing')}>○ تحويل</div>
    </div>
  </div>
)}
```

### 3. معالجة خلفية متقدمة

#### ✅ تقسيم الملفات
```typescript
const splitAudioIntoChunks = (audioPath: string, outputDir: string, chunkDuration: number = 300): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(audioPath, (err, metadata) => {
      const totalDuration = metadata.format.duration || 0;
      const numberOfChunks = Math.ceil(totalDuration / chunkDuration);
      
      for (let i = 0; i < numberOfChunks; i++) {
        const startTime = i * chunkDuration;
        const chunkPath = path.join(outputDir, `chunk_${i + 1}.wav`);
        
        ffmpeg(audioPath)
          .seekInput(startTime)
          .duration(chunkDuration)
          .toFormat('wav')
          .audioChannels(1)
          .audioFrequency(44100)
          .audioBitrate('128k')
          .save(chunkPath);
      }
    });
  });
};
```

#### ✅ معالجة متوازية
```typescript
const transcriptPromises = chunkPaths.map(async (chunkPath, index) => {
  const text = await convertAudioChunkToText(chunkPath);
  
  // تحديث التقدم
  const progress = ((index + 1) / chunkPaths.length) * 100;
  updateProcessingProgress(jobId, progress, index + 1);
  
  return text;
});

const transcripts = await Promise.all(transcriptPromises);
const finalText = transcripts.join('').trim();
```

#### ✅ إدارة الحالة المتقدمة
```typescript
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
```

## سير العمل المحدث

### 1. للملفات القصيرة (≤ 5 دقائق)
```mermaid
graph LR
    A[رفع الملف] --> B[التحقق]
    B --> C[استخراج الصوت*]
    C --> D[تحويل فوري]
    D --> E[إرسال النتيجة]
```

### 2. للملفات الطويلة (> 5 دقائق)
```mermaid
graph TD
    A[رفع الملف] --> B[التحقق والتحليل]
    B --> C[إنشاء معرف المعالجة]
    C --> D[إرسال استجابة فورية]
    D --> E[معالجة خلفية]
    
    E --> F[استخراج الصوت*]
    F --> G[تقسيم إلى قطع 5 دقائق]
    G --> H[معالجة متوازية للقطع]
    H --> I[تجميع النص النهائي]
    I --> J[تحديث الحالة: مكتمل]
    
    K[العميل] --> L[مراقبة الحالة]
    L --> M{مكتمل؟}
    M -->|لا| L
    M -->|نعم| N[عرض النص النهائي]
```

## APIs المحدثة

### 1. رفع الملف - POST /api/upload-audio

#### Request
```javascript
const formData = new FormData();
formData.append('audioFile', file); // حتى 200MB, 30 دقيقة

fetch('/api/upload-audio', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData
});
```

#### Response - ملف قصير
```json
{
  "success": true,
  "data": {
    "originalFileName": "short_audio.mp3",
    "fileSize": 8388608,
    "duration": 180,
    "isVideo": false,
    "convertedText": "النص المحول...",
    "isLongFile": false
  }
}
```

#### Response - ملف طويل
```json
{
  "success": true,
  "data": {
    "originalFileName": "long_video.mp4",
    "fileSize": 157286400,
    "duration": 1200,
    "isVideo": true,
    "jobId": "550e8400-e29b-41d4-a716-446655440000",
    "totalChunks": 4,
    "isLongFile": true,
    "message": "بدأت معالجة الملف الطويل. سيتم إشعارك عند الانتهاء."
  }
}
```

### 2. مراقبة الحالة - GET /api/processing-status/:jobId

#### Response - جاري المعالجة
```json
{
  "success": true,
  "data": {
    "jobId": "550e8400-e29b-41d4-a716-446655440000",
    "status": "processing",
    "stage": "transcribing",
    "progress": 75,
    "chunksCompleted": 3,
    "totalChunks": 4,
    "estimatedRemaining": 45
  }
}
```

#### Response - مكتمل
```json
{
  "success": true,
  "data": {
    "jobId": "550e8400-e29b-41d4-a716-446655440000",
    "status": "completed",
    "stage": "assembling",
    "progress": 100,
    "chunksCompleted": 4,
    "totalChunks": 4,
    "finalText": "النص الكامل المحول من جميع القطع..."
  }
}
```

## التكوين المطلوب

### 1. متغيرات البيئة
```env
# حدود الملفات المحدثة
MAX_FILE_SIZE=209715200          # 200MB
MAX_DURATION=1800                # 30 دقيقة
CHUNK_DURATION=300               # 5 دقائق لكل قطعة
CHUNK_SIZE_LIMIT=10485760        # 10MB لكل قطعة

# معلومات FFmpeg
FFMPEG_PATH=/usr/bin/ffmpeg
TEMP_DIR=/tmp/audio_processing

# خدمة التحويل الخارجية
STT_API_ENDPOINT=https://api.speechtotext.com
STT_API_KEY=your_api_key_here
```

### 2. متطلبات النظام
```bash
# ذاكرة كافية للمعالجة المتوازية
RAM: 4GB+ مفضل

# مساحة تخزين مؤقت
STORAGE: 1GB+ للملفات المؤقتة

# FFmpeg مع ترميز محسن
ffmpeg -version
# ffmpeg version 4.4.2 أو أحدث
```

### 3. أداء الخادم
```typescript
// تحسين معالجة متعددة العمليات
const maxConcurrentJobs = 3; // حد أقصى 3 ملفات متزامنة
const chunkProcessingTimeout = 30000; // 30 ثانية لكل قطعة
const jobCleanupInterval = 3600000; // تنظيف كل ساعة
```

## مراقبة الأداء

### 1. مقاييس النجاح
- **معدل نجاح التحويل:** > 95%
- **وقت المعالجة:** < 2x مدة الملف الأصلي
- **دقة التقسيم:** 100% (لا فقدان للمحتوى)
- **استهلاك الذاكرة:** < 500MB لكل ملف

### 2. تسجيل الأداء
```javascript
console.log(`معالجة ${originalFileName}: ${chunksTotal} قطع في ${processingTime}ms`);
console.log(`متوسط الوقت لكل قطعة: ${avgTimePerChunk}ms`);
console.log(`دقة التجميع: ${assemblyAccuracy}%`);
```

### 3. إنذارات الأخطاء
```typescript
// إنذار عند فشل معالجة أكثر من 10% من الملفات
if (failureRate > 0.1) {
  console.error('تحذير: معدل فشل عالي في معالجة الملفات');
  // إرسال إشعار للمطورين
}

// إنذار عند امتلاء التخزين المؤقت
if (tempStorageUsage > 0.8) {
  console.warn('تحذير: مساحة التخزين المؤقت ممتلئة');
  // تشغيل تنظيف طارئ
}
```

## الاستكشاف وحل المشاكل

### 1. مشاكل شائعة

#### خطأ: "File too large"
```bash
# زيادة حد Multer
limits: { fileSize: 200 * 1024 * 1024 }

# تحقق من مساحة القرص
df -h /tmp
```

#### خطأ: "FFmpeg segmentation failed"
```bash
# تحقق من صيغة الملف
ffprobe input_file.mp4

# تحقق من أذونات الكتابة
chmod 755 /tmp/audio_processing
```

#### خطأ: "Job not found"
```typescript
// تحقق من انتهاء صلاحية المعالجة
if (!processingJobs.has(jobId)) {
  return res.status(404).json({
    error: 'انتهت صلاحية معرف المعالجة أو لم يتم العثور عليه'
  });
}
```

### 2. مراقبة الحالة
```bash
# مراقبة استهلاك الذاكرة
top -p $(pgrep node)

# مراقبة مساحة التخزين
watch df -h /tmp

# مراقبة عمليات FFmpeg
ps aux | grep ffmpeg
```

## فوائد النظام المحدث

### 1. للمستخدمين
- ✅ **مرونة أكبر:** رفع ملفات حتى 30 دقيقة
- ✅ **شفافية كاملة:** مراقبة مرحلة المعالجة لحظياً
- ✅ **تجربة غير محجوبة:** يمكن استخدام التطبيق أثناء المعالجة
- ✅ **دقة عالية:** نفس جودة التحويل للملفات الطويلة

### 2. للنظام
- ✅ **كفاءة الموارد:** معالجة متوازية ذكية
- ✅ **قابلية التوسع:** يمكن معالجة ملفات متعددة متزامنة
- ✅ **مرونة التكامل:** يعمل مع أي خدمة تحويل 5 دقائق
- ✅ **استقرار عالي:** تنظيف تلقائي للموارد

### 3. للمطورين
- ✅ **API واضح:** نفس الواجهة للملفات القصيرة والطويلة
- ✅ **مراقبة متقدمة:** تتبع تفصيلي لكل مرحلة
- ✅ **قابلية الصيانة:** كود منظم ومعلق
- ✅ **توثيق شامل:** دليل كامل للاستخدام والتكوين

---

النظام الآن يدعم ملفات 30 دقيقة مع الحفاظ على قيود 5 دقائق للخدمة الخارجية من خلال تقسيم ذكي وإعادة تجميع سلسة للنتائج.
