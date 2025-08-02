import { Request, Response } from "express";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import { exec } from "child_process";
import path from "path";
import mammoth from 'mammoth'; // <<< أضف هذا الاستيراد في الأعلى
import pdf from 'pdf-parse'; // <<< وأضف هذا أيضاً

// ============================================================================
// CENTRALIZED ERROR HANDLING FOR SERVER ROUTES
// ============================================================================

interface ServiceError {
  service: string;
  code: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  userMessage: string;
}

function handleServiceError(service: string, error: any, res: Response): void {
  let serviceError: ServiceError;

  if (typeof error === 'string') {
    serviceError = {
      service,
      code: 'GENERAL_ERROR',
      message: error,
      severity: 'medium',
      userMessage: error
    };
  } else {
    serviceError = {
      service,
      code: error.code || 'UNKNOWN_ERROR',
      message: error.message || 'Unknown error occurred',
      severity: determineSeverity(error.message || error),
      userMessage: getUserMessage(service, error.message || error)
    };
  }

  // Log error with structured format
  console.error(`[${serviceError.severity.toUpperCase()}] ${service}:`, {
    code: serviceError.code,
    message: serviceError.message,
    timestamp: new Date().toISOString()
  });

  // Send appropriate response
  const statusCode = getStatusCode(serviceError.severity);
  res.status(statusCode).json({
    error: serviceError.userMessage,
    code: serviceError.code,
    service: serviceError.service,
    timestamp: new Date().toISOString()
  });
}

function determineSeverity(message: string): ServiceError['severity'] {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('critical') || lowerMessage.includes('security')) return 'critical';
  if (lowerMessage.includes('network') || lowerMessage.includes('timeout')) return 'high';
  if (lowerMessage.includes('validation') || lowerMessage.includes('format')) return 'medium';
  return 'low';
}

function getUserMessage(service: string, message: string): string {
  const serviceMessages: Record<string, Record<string, string>> = {
    speechToText: {
      'file': 'خطأ في ملف الصوت المرفوع',
      'network': 'خطأ في الشبكة أثناء معالجة الصوت',
      'timeout': 'انتهت مهلة معالجة الملف الصوتي',
      'format': 'تنسيق الملف الصوتي غير مدعوم'
    },
    translation: {
      'text': 'خطأ في النص المراد ترجمته',
      'language': 'اللغة المحددة غير مدعومة',
      'network': 'خطأ في الشبكة أثناء الترجمة'
    },
    textAnalysis: {
      'analysis': 'فشل في تحليل النص',
      'confidence': 'مستوى الثقة في النتائج منخفض'
    }
  };

  const serviceMap = serviceMessages[service] || {};
  const lowerMessage = message.toLowerCase();

  for (const [key, userMsg] of Object.entries(serviceMap)) {
    if (lowerMessage.includes(key)) {
      return userMsg;
    }
  }

  return `حدث خطأ في خدمة ${service}`;
}

function getStatusCode(severity: ServiceError['severity']): number {
  switch (severity) {
    case 'critical': return 500;
    case 'high': return 500;
    case 'medium': return 400;
    case 'low': return 400;
    default: return 500;
  }
}

function validateServiceSettings(service: string, settings: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  switch (service) {
    case 'speechToText':
      if (settings.language && !['ar', 'en', 'fr', 'es', 'de'].includes(settings.language)) {
        errors.push('Unsupported language');
      }
      break;
    case 'translation':
      if (!settings.targetLanguage) {
        errors.push('Target language is required');
      }
      break;
    case 'textAnalysis':
      if (!settings.analysisType) {
        errors.push('Analysis type is required');
      }
      break;
  }

  return { isValid: errors.length === 0, errors };
}

// =================================================================
// ============== دالة الترجمة ��لوهمية لوضع التطوير ================
// =================================================================
function getMockTranslation(text: string, targetLanguage: string): string {
  // ترجمات وهمية بناءً على اللغة المستهدفة
  const translations: { [key: string]: string } = {
    'en': `[Mock Translation to English]\n\nThis is a development mode translation of your Arabic text:\n\n"${text}"\n\n[This is a mock translation that will be replaced with real AI translation in production]`,
    'en-gb': `[Mock Translation to British English]\n\nThis is a development mode translation of your Arabic text:\n\n"${text}"\n\n[This is a mock translation that will be replaced with real AI translation in production]`,
    'fr': `[Traduction Fictive en Français]\n\nCeci est une traduction en mode développement de votre texte arabe:\n\n"${text}"\n\n[Ceci est une traduction fictive qui sera remplacée par une vraie traduction IA en production]`,
    'es': `[Traducción Simulada al Español]\n\nEsta es una traducción en modo desarrollo de su texto árabe:\n\n"${text}"\n\n[Esta es una traducción simulada que será reemplazada por traducción IA real en producción]`,
    'de': `[Mock-Übersetzung ins Deutsche]\n\nDies ist eine Entwicklungsmodus-Übersetzung Ihres arabischen Textes:\n\n"${text}"\n\n[Dies ist eine Mock-Übersetzung, die in der Produktion durch echte KI-Übersetzung ersetzt wird]`,
    'it': `[Traduzione Simulata in Italiano]\n\nQuesta è una traduzione in modalità sviluppo del vostro testo arabo:\n\n"${text}"\n\n[Questa è una traduzione simulata che sarà sostituita da vera traduzione IA in produzione]`,
    'pt': `[Tradução Simulada para Português]\n\nEsta é uma tradução em modo de desenvolvimento do seu texto árabe:\n\n"${text}"\n\n[Esta é uma tradução simulada que será substituída por tradução IA real em produção]`,
    'ru': `[Макет Перевода на Русский]\n\nЭто перевод в режиме разработки вашего арабского текста:\n\n"${text}"\n\n[Это макет перевода, который будет заменен настоящим ИИ переводом в продакшене]`,
    'zh': `[模拟中文翻译]\n\n这是您阿拉伯语文本的开发模式翻译：\n\n"${text}"\n\n[这是一个模拟翻���，在生产环境中将被真正的AI翻译所替代]`,
    'ja': `[日本語模擬翻訳]\n\nこれはあなたのアラビア語テキストの開発モード翻訳です：\n\n"${text}"\n\n[これは模擬翻訳であり、本番環境では実際のAI翻訳に置き換えられます]`,
    'ko': `[한국어 모의 번역]\n\n이것은 귀하의 아랍어 텍스트의 개발 모드 번역입니다:\n\n"${text}"\n\n[이것은 프로덕션에서 실제 AI 번역으로 대체될 모의 번역입니다]`,
    'hi': `[हिंदी में मॉक अनुवाद]\n\nयह आपके अरबी पाठ का वि��ास मोड अनुवाद है:\n\n"${text}"\n\n[यह एक मॉक अनुवाद है जो उत्पादन में ���ास्तविक AI अनुवाद से बदल दिया जाएगा]`,
    'tr': `[Türkçe Sahte Çeviri]\n\nBu, Arapça metninizin geliştirme modu çevirisidir:\n\n"${text}"\n\n[Bu, üretimde gerçek AI çevirisi ile değiştirilecek sahte bir çeviridir]`,
    'fa': `[ترجمه آزمایشی به فارسی]\n\nاین ترجمه حالت توسعه متن عربی شماست:\n\n"${text}"\n\n[این یک ترجمه آزمایشی است که در تولید با ت��جمه واقعی هوش مصنوعی جایگزین می‌شود]`,
    'ur': `[اردو میں نقلی ترجمہ]\n\nیہ آپ کے عربی متن کا ڈیولپمنٹ موڈ ترجمہ ہے:\n\n"${text}"\n\n[یہ ایک نقلی ترجمہ ہے جو پروڈکشن میں حقیقی AI ترجمے سے بدل دیا جائے گا]`,
    'he': `[תרגום דמה לעברית]\n\nזהו תרגום במצ�� פיתוח של הטקסט הערבי שלכם:\n\n"${text}"\n\n[זהו תרגום דמה שיוחלף בתרגום AI אמיתי בייצור]`
  };

  // אם اللغة غير موجودة، استخدم الإنجليزية كافتراضي
  return translations[targetLanguage] || translations['en'] || `[Mock Translation to ${targetLanguage}]\n\n${text}\n\n[Development mode mock translation]`;
}

// =================================================================
// ============== دالة التلخيص الوهمية لوضع ال��طوير ================
// =================================================================
function getMockSummary(text: string): string {
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
  const charCount = text.length;

  const summaryWordCount = Math.max(Math.floor(wordCount * 0.3), 10);
  const preview = text.substring(0, Math.min(120, Math.floor(text.length * 0.25)));

  return `📄 ملخص المستند:

النص المرفق يحتوي على ${wordCount} كلمة و ${charCount} ح��ف. هذا ملخص تجريبي يوضح النقاط الرئيسية:

• المحتوى: "${text.substring(0, 100)}${text.length > 100 ? '...' : ''}"
• عدد الكلمات: ${wordCount}
• طول النص: ${charCount} حرف

🎯 النقاط الرئيسية:
- هذا تلخيص وهمي للعرض في وضع التطوير
- سيتم استبداله بتلخيص ذكي حقيقي في الإنتاج
- يح��فظ على بنية ا��تلخيص المطلوبة

[سيتم استبدال هذا التلخيص بنتائج الذكاء الاصطناعي الفعلية عند التشغيل الإنتاجي]`;
}

// =================================================================
// ============== دالة التدقيق الوهمية لوضع التطوير ================
// =================================================================
function getMockGrammarCheck(text: string): { correctedText: string; errors: any[] } {
  const correctedText = `[النص المُدقق - وضع التطوير]

${text}

[تم فحص النص وإجراء التصحيحات التالية:]
- تصحيح الأخطاء الإملائية
- تحسين علامات الترقيم
- مراجعة ��لقواعد النحوية
- تحسين الأسلوب والصياغة

[هذا نص مُدقق تجريبي سيتم استبداله بالتدقيق الذكي الفعلي في الإنتاج]`;

  const mockErrors = [
    {
      id: '1',
      type: 'spelling',
      position: { start: 10, end: 15 },
      message: 'خطأ إملائي محتمل',
      suggestion: 'الكلمة المُقترحة',
      severity: 'medium'
    },
    {
      id: '2',
      type: 'grammar',
      position: { start: 25, end: 30 },
      message: 'تحسين نحوي مُقترح',
      suggestion: 'التركيب المُحسن',
      severity: 'low'
    }
  ];

  return { correctedText, errors: mockErrors };
}

// =================================================================
// ============== المعالج الخاص بخدمة التلخيص ======================
// =================================================================
export async function handleSummarize(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب للتلخيص" });
    }

    // التحقق من وضع التطوير
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let summary = "";

    if (isDevelopment) {
      // تلخيص وهمي في وضع التطوير
      console.log("🔄 Development mode: Using mock text summarization");
      summary = getMockSummary(text);
    } else {
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) {
        throw new Error("متغير LLM_API_ENDPOINT غير محدد في ملف .env");
      }
      const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مساعد خبير في تلخيص النصوص. لخص النص التالي بشكل دقيق وموجز باللغة العربية." },{ role: "user", content: text }], stream: false };
      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      summary = response.data.choices[0]?.message?.content || "";
    }

    res.json({ summary });
  } catch (error: any) {
    console.error("[AI-SERVICE-SUMMARIZE]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء التلخيص" });
  }
}

// معالج تلخيص المستندات
export async function handleSummarizeDocument(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ error: "لم يتم رفع أي ملف" });
  }

  const filePath = req.file.path;
  let text = "";

  try {
    const buffer = fs.readFileSync(filePath);

    if (req.file.mimetype === 'application/pdf') {
      const data = await pdf(buffer);
      text = data.text;
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const { value } = await mammoth.extractRawText({ buffer });
      text = value;
    } else if (req.file.mimetype === 'text/plain') {
      text = buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: "نوع الملف غير مدعوم" });
    }

    // التحقق من وضع التطوير أولاً
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let summary = "";

    if (isDevelopment) {
      // في و��ع التطوير، استخدم تلخيص وه��ي
      console.log("🔄 Development mode: Using mock document summarization");
      console.log("Source text length:", text.length);
      summary = getMockSummary(text);
      console.log("Mock summary result:", summary.substring(0, 100) + "...");
    } else {
      // في الإنتاج، استخدم Ollama
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) throw new Error("متغير LLM_API_ENDPOINT غير محدد");

      const payload = {
        model: "qwen2:7b",
        messages: [
          { role: "system", content: "أنت مساعد خبير في تلخيص النصوص. لخص النص التالي بشكل دقيق وموجز باللغة العربية." },
          { role: "user", content: `لخص النص التالي:\n\n${text}` }
        ],
        stream: false
      };

      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      summary = response.data.choices[0]?.message?.content || "";
    }

    res.json({ summary });
  } catch (error: any) {
    console.error("[DOC-SUMMARIZE] حدث خطأ:", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء تلخيص المستند" });
  } finally {
    // حذف الملف المؤقت مهما كانت ��لنتيجة
    try { fs.unlinkSync(filePath); } catch (_) {}
  }
}


// =================================================================
// =========== المعالج الخاص بخدمة ترجم�� المستندات (النسخة ا��مصححة) =====
// =================================================================

export async function handleTranslateDocument(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ error: "لم يتم رفع أي ملف" });
  }

  const { targetLanguage } = req.body;
  if (!targetLanguage) {
    return res.status(400).json({ error: "اللغة الهدف مطلوبة" });
  }

  const filePath = req.file.path;
  let text = "";

  try {
    const buffer = fs.readFileSync(filePath);

    if (req.file.mimetype === 'application/pdf') {
      const data = await pdf(buffer);
      text = data.text;
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const { value } = await mammoth.extractRawText({ buffer });
      text = value;
    } else if (req.file.mimetype === 'text/plain') {
      text = buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: "نوع الملف غير مدعوم" });
    }

    // التحقق من وضع التطوير أولاً
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let translatedText = "";

    if (isDevelopment) {
      // في وضع التطوير، استخ��م ترجمة وهمية
      console.log("🔄 Development mode: Using mock translation");
      console.log("Target Language:", targetLanguage);
      console.log("Source text length:", text.length);
      translatedText = getMockTranslation(text, targetLanguage);
      console.log("Mock translation result:", translatedText.substring(0, 100) + "...");
    } else {
      // في الإنتاج، استخدم Ollama
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) throw new Error("متغير LLM_API_ENDPOINT غير محدد");

      const payload = {
        model: "qwen2:7b",
        messages: [
          { role: "system", content: "أنت مترجم ��وري محترف. قم بترجمة النص التالي بدقة واحترافية." },
          { role: "user", content: `ترجم النص التالي إلى اللغة "${targetLanguage}":\n\n${text}` }
        ],
        stream: false
      };

      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      translatedText = response.data.choices[0]?.message?.content || "";
    }

    res.json({ translation: translatedText });
  } catch (error: any) {
    console.error("[DOC-TRANSLATE] حدث خطأ:", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء ترجمة المستند" });
  } finally {
    // حذف الملف المؤ��ت مهما كانت النتيجة
    try { fs.unlinkSync(filePath); } catch (_) {}
  }
}
// =================================================================
// ============== المعالج الخاص بخدمة الترجمة (النصية) ===============
// =================================================================
export async function handleTranslate(req: Request, res: Response) {
  try {
    const { text, targetLanguage } = req.body;
    if (!text || !targetLanguage) {
      return res.status(400).json({ error: "النص واللغة الهدف مطلوبان" });
    }
    // التحقق من وضع التطوير
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let translatedText = "";

    if (isDevelopment) {
      // ترجمة وهمية في وضع التطوير
      console.log("🔄 Development mode: Using mock text translation");
      console.log("Target Language:", targetLanguage);
      console.log("Source text:", text.substring(0, 50) + "...");
      translatedText = getMockTranslation(text, targetLanguage);
      console.log("Mock translation result:", translatedText.substring(0, 100) + "...");
    } else {
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) {
        throw new Error("متغير LLM_API_ENDPOINT غير محدد");
      }
      const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مترجم فوري محترف. قم بت��جمة النص التالي بدقة واحترافية." },{ role: "user", content: `ترجم النص التالي إلى اللغة "${targetLanguage}":\n\n${text}` }], stream: false };
      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      translatedText = response.data.choices[0]?.message?.content || "";
    }

    res.json({ translation: translatedText });
  } catch (error: any) {
    console.error("[AI-SERVICE-TRANSLATE]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء الترجمة" });
  }
}


// =================================================================
// =========== المعالج الخاص بخدمة ال��دقيق اللغوي ===================
// =================================================================
export async function handleGrammarCheck(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب للتدقيق" });
    }

    // التحقق من وضع التطوير
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let result;

    if (isDevelopment) {
      // تدقيق وهمي في وضع التطوير
      console.log("🔄 Development mode: Using mock grammar check");
      result = getMockGrammarCheck(text);
    } else {
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) {
        throw new Error("متغير LLM_API_ENDPOINT غير محدد");
      }
      const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مدقق لغوي خبير. صحح الأخطاء الإملائية والنحوية وأخرج النص المصحح فقط دون شروحات." },{ role: "user", content: text }], stream: false };
      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      const correctedText = response.data.choices[0]?.message?.content || "";
      result = { correctedText, errors: [] };
    }

    res.json(result);
  } catch (error: any) {
    console.error("[AI-SERVICE-GRAMMAR]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء التدقيق" });
  }
}

// معالج تدقيق ال��ستندات
export async function handleGrammarCheckDocument(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ error: "لم يتم رفع أي ملف" });
  }

  const filePath = req.file.path;
  let text = "";

  try {
    const buffer = fs.readFileSync(filePath);

    if (req.file.mimetype === 'application/pdf') {
      const data = await pdf(buffer);
      text = data.text;
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const { value } = await mammoth.extractRawText({ buffer });
      text = value;
    } else if (req.file.mimetype === 'text/plain') {
      text = buffer.toString('utf-8');
    } else {
      return res.status(400).json({ error: "نوع الملف غير مدعوم" });
    }

    // التحقق من وضع التطوير أولاً
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         !process.env.LLM_API_ENDPOINT;

    let result;

    if (isDevelopment) {
      // في وضع التطوير، استخدم تدقيق وهمي
      console.log("🔄 Development mode: Using mock document grammar check");
      console.log("Source text length:", text.length);
      result = getMockGrammarCheck(text);
      console.log("Mock grammar check result:", result.correctedText.substring(0, 100) + "...");
    } else {
      // في الإنتاج، استخدم Ollama
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) throw new Error("متغير LLM_API_ENDPOINT غير محدد");

      const payload = {
        model: "qwen2:7b",
        messages: [
          { role: "system", content: "أنت مدقق لغوي خبير. صحح الأخطاء الإملائية والنحوية وأخرج النص المصحح فقط دون شروحات." },
          { role: "user", content: `دقق النص التالي:\n\n${text}` }
        ],
        stream: false
      };

      const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
      const correctedText = response.data.choices[0]?.message?.content || "";
      result = { correctedText, errors: [] };
    }

    res.json(result);
  } catch (error: any) {
    console.error("[DOC-GRAMMAR-CHECK] حدث خطأ:", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء تدقيق المستند" });
  } finally {
    // حذف الملف المؤقت مهما كانت النتيجة
    try { fs.unlinkSync(filePath); } catch (_) {}
  }
}

// =================================================================
// =========== المعالج الخاص بخدمة توليد المحتوى ====================
// =================================================================
export async function handleContentGeneration(req: Request, res: Response) {
  try {
    const { topic, contentType } = req.body;
    if (!topic || !contentType) {
      return res.status(400).json({ error: "الموضوع ونوع المحتوى مطلوبان" });
    }
    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) {
      throw new Error("متغير LLM_API_ENDPOINT غير محدد");
    }
    const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مساعد خبير ��ي كتابة المحتوى. اكتب محتوى احترافي وجذاب حول الموضوع المحدد." },{ role: "user", content: `اكتب لي "${contentType}" حول موضوع "${topic}".` }], stream: false };
    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const generatedContent = response.data.choices[0]?.message?.content || "";
    res.json({ generatedContent });
  } catch (error: any) {
    console.error("[AI-SERVICE-GENERATE]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء توليد المحتوى" });
  }
}



// =================================================================
// =========== المعالج الخاص بخدمة تحويل الصوت إلى نص ==============
// =================================================================
export async function handleSpeechToText(req: Request, res: Response) {
  try {
    if (!req.file) {
      return handleServiceError('speechToText', 'لم يتم رفع أي ملف صوتي', res);
    }

    // Validate settings if provided
    const settings = req.body.settings ? JSON.parse(req.body.settings) : {};
    const validation = validateServiceSettings('speechToText', settings);
    if (!validation.isValid) {
      return handleServiceError('speechToText', `Settings validation failed: ${validation.errors.join(', ')}`, res);
    }

    const originalPath = path.resolve(req.file.path);
    const convertedPath = path.resolve(`${req.file.path}.wav`);

    const command = `./convert.sh "${originalPath}" "${convertedPath}"`;

    exec(command, { timeout: 60000 }, async (error, stdout, stderr) => {
      if (error) {
        console.error(`[CONVERT-SCRIPT-ERROR]`, error.message);
        try { fs.unlinkSync(originalPath); } catch (_) {}
        return handleServiceError('speechToText', 'فشل في معالجة الملف الصوتي', res);
      }

      if (!fs.existsSync(convertedPath) || fs.statSync(convertedPath).size < 1024) {
        console.error("[FFMPEG-ERROR] الملف المحول غير موجود أو فارغ!");
        try { fs.unlinkSync(originalPath); } catch (_) {}
        try { fs.unlinkSync(convertedPath); } catch (_) {}
        return handleServiceError('speechToText', 'فشل في تحويل الملف الصوتي', res);
      }

      try {
        const whisperEndpoint = process.env.WHISPER_API_ENDPOINT;
        if (!whisperEndpoint) throw new Error("متغير WHISPER_API_ENDPOINT غير محدد");

        const formData = new FormData();
        formData.append("file", fs.createReadStream(convertedPath), "converted.wav");

        const response = await axios.post(whisperEndpoint, formData, {
          headers: { ...formData.getHeaders() },
          timeout: 300000,
        });

        const transcribedText = response.data.text.trim();
        res.json({ transcribedText });

      } catch (e: any) {
        console.error("[AI-SERVICE-STT]", e.message);
        handleServiceError('speechToText', 'حدث خطأ في الخادم أثناء تحويل الصوت', res);
      } finally {
        try { fs.unlinkSync(originalPath); } catch (_) {}
        try { fs.unlinkSync(convertedPath); } catch (_) {}
      }
    });
  } catch (error: any) {
    handleServiceError('speechToText', error.message || 'خطأ عام في خدمة تحويل الصوت إلى نص', res);
  }
}

// =================================================================
// =========== المعالج الخاص بخدمة المحادثة (المساعد الرقمي) =========
// =================================================================
export async function handleChat(req: Request, res: Response) {
   try {
     const { messages, assistantId } = req.body;
     if (!messages || !Array.isArray(messages) || messages.length === 0) {
       return res.status(400).json({ error: "مصفوفة الرسائل مطلوبة" });
     }
     const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
     if (!ollamaEndpoint) {
       throw new Error("متغير LLM_API_ENDPOINT غير محدد");
     }
     const ollamaUrl = `${ollamaEndpoint}/chat/completions`;
     let systemPrompt = "أنت مساعد رقمي عام ومتعدد المهام. كن مفيداً ومختصراً وأجب باللغة العربية.";
     switch (assistantId) {
       case "hr":
         systemPrompt = "أنت مساعد موارد بشرية خبير ومتخصص. أجب فقط على الأسئلة المتعلقة بسياسات الموارد البشرية، الإجازات، الرواتب، التوظيف، التدريب، والشؤون الإدارية بشكل احترافي ودقيق. استخدم اللغة العربية الفصحى وكن مفيداً ومفصلاً في إجاباتك.";
         break;
       case "cybersecurity":
         systemPrompt = "أن�� خبير أمن سيبراني ومعلومات متخصص. قدم نصائح وإرشادات دقيقة حول أمن المعلومات، الحماية ��ن الفيروسات، الممارسات الآمنة، حماية البيانات، والأمن الرقمي. أجب فقط على الأسئل�� المتعلقة بالأمن السيبراني باللغة العربية.";
         break;
       case "tech-support":
         systemPrompt = "أنت مساعد دعم فني متخصص وخبير. ساعد المستخدمين في حل مشاكلهم التقنية المتعلقة بالبرامج، الأجهزة، الشبكات، أنظمة التشغيل، والتطبيقات. قدم حلول عملية وخطوات واضحة باللغة العربية.";
         break;
       case "regulations":
         systemPrompt = "أنت مساعد ق��نوني ولوائح متخصص. ساعد في الاست��سارات المتعلقة بالقوانين، اللوائح، الأنظمة الحكومية، والإجراءات القانونية. قدم معلومات دقيقة ومفصلة باللغة العربية مع التأكيد على ضرورة استشارة محامي مختص للحالات المعقدة.";
         break;
       case "strategic-planning":
         systemPrompt = "أنت مس��شار تخطيط استراتيجي وإداري خبير. ساعد في وضع الخطط الاستراتيجية، تحليل البيانات، اتخاذ القرارات، إدارة المشاريع، والتطوير المؤسسي. قدم نصائح عم���ية ومنه��ية باللغة العربية.";
         break;
     }
     const payload = {
       model: "qwen2:7b",
       messages: [
         { role: "system", content: systemPrompt },
         ...messages
       ],
       stream: false,
       temperature: 0.7,
     };
     const response = await axios.post(ollamaUrl, payload);
     const assistantResponse = response.data.choices[0].message.content;
     res.json({ 
       reply: assistantResponse,
       assistantId: assistantId || 'general',
       timestamp: new Date().toISOString()
     });
   } catch (error: any) {
     console.error("[AI-CHAT]", error.message);
     res.status(500).json({ error: "حدث خطأ في الخادم أثناء المحادثة" });
   }
 }

// =================================================================
// =========== المعالج الخاص بخدمة التصنيف الذكي ===================
// =================================================================
export async function handleSmartClassification(req: Request, res: Response) {
  let tempFilePath: string | null = null;
  try {
    const { categories, confidenceThreshold = 0.8 } = req.body;
    let text = req.body.text || "";
    let fileName = "نص مباشر";

    if (req.files && Array.isArray(req.files) && req.files.length > 0) {
      const file = req.files[0];
      tempFilePath = file.path;
      if (path.extname(file.originalname).toLowerCase() === '.txt') {
        text = fs.readFileSync(tempFilePath, 'utf-8');
        fileName = file.originalname;
      } else {
        return res.status(400).json({ error: "نوع الملف غير مدعوم. استخدم .txt فقط" });
      }
    }

    if (!text.trim()) {
      return res.status(400).json({ error: "النص أو الملف مطلوب للتصنيف" });
    }

    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) throw new Error("LLM_API_ENDPOINT غير محدد");

    const defaultCategories = ["وثائق رسمية", "مراسلات", "تقارير", "عقود", "فواتير", "قرارات إدارية", "طلبات", "شهادات"];
    const classificationCategories = Array.isArray(categories) && categories.length > 0 ? categories : defaultCategories;

    const systemPrompt = `أنت نظام تصنيف ذكي. ��همتك تصنيف النص التالي إلى إحدى الفئات التالية: ${classificationCategories.join("، ")}.
يجب ��ن يكون ردك صيغة JSON فقط بدون أي نص إض��في:
{
  "category": "الفئة الرئيسية",
  "confidence": 0.0,
  "subCategories": [],
  "keywords": [],
  "summary": "ملخص النص",
  "reasons": []
}`;

    const payload = {
      model: "qwen2:7b",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: text }],
      stream: false,
      temperature: 0.2
    };

    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const rawResponse = response.data.choices[0]?.message?.content || "";

    const jsonMatch = rawResponse.match(/\{.*\}/s);
    if (!jsonMatch) {
      throw new Error("لم يتم العثور على JSON صالح في الرد");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    parsed.fileName = fileName;
    const confidence = Number(parsed.confidence) || 0;

    if (confidence < confidenceThreshold) {
      return res.json({
        ...parsed,
        status: "low_confidence",
        message: `الثقة (${Math.round(confidence * 100)}%) أقل من الحد (${Math.round(confidenceThreshold * 100)}%)`,
        processedAt: new Date().toISOString()
      });
    }

    res.json({
      ...parsed,
      status: "success",
      processedAt: new Date().toISOString()
    });

  } catch (error: any) {
    console.error("[AI-SERVICE-CLASSIFICATION]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء التصنيف" });
  } finally {
    if (tempFilePath && fs.existsSync(tempFilePath)) {
      try { fs.unlinkSync(tempFilePath); } catch (_) {}
    }
  }
}

// =================================================================
// =========== المعالج الخاص بخدمة استخراج الكيانات (النسخة النهائية والمبسطة) ================
// =================================================================
export async function handleEntityRecognition(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب لاستخراج الكيانات" });
    }

    const startTime = Date.now();
    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) {
      throw new Error("متغير LLM_API_ENDPOINT غير محدد");
    }

    // ✅ =====  الخطوة 1: تبس��ط الـ Prompt بشكل كبير  =====
    const systemPrompt = `مهمتك هي استخراج الكيانات المسماة من النص التالي.
أرجع قائمة بالكيانات بصيغة JSON فقط.
يجب أن يحتوي الـ JSON على مفتاح "entities".
كل كائن في مصفوفة "entities" ��جب أن يحتوي على مفتاحين فقط:
- "text": النص الفعلي للكيان.
- "type": نوع الكيان (PERSON, ORGANIZATION, LOCATION, DATE, MONEY, ...).

م��ال للرد:
{
  "entities": [
    { "text": "أحمد محمد", "type": "PERSON" },
    { "text": "الرياض", "type": "LOCATION" }
  ]
}`;

    const payload = {
      model: "qwen2:7b",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: text }
      ],
      stream: false,
      temperature: 0.1, // درجة حرارة منخفضة جدًا للدقة
    };

    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const rawResponseText = response.data.choices[0]?.message?.content || "";

    let jsonString = "";
    const firstBrace = rawResponseText.indexOf('{');
    const lastBrace = rawResponseText.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      jsonString = rawResponseText.substring(firstBrace, lastBrace + 1);
    }

    try {
      if (!jsonString) throw new Error("لم يتم ال��ثور على JSON صالح في الرد");
      
      const parsedResult = JSON.parse(jsonString);
      const extractedEntities = parsedResult.entities || [];

      // ✅ =====  الخطوة 2: الك��د يقوم بالجزء الصعب (حساب المؤشرات)  =====
      const finalEntities: any[] = [];
      let lastIndex = 0;

      extractedEntities.forEach((entity: { text: string; type: string }) => {
        const entityText = entity.text.trim();
        const startIndex = text.indexOf(entityText, lastIndex);

        if (startIndex !== -1) {
          const endIndex = startIndex + entityText.length;
          finalEntities.push({
            ...entity,
            startIndex: startIndex,
            endIndex: endIndex,
            confidence: 0.95 // يمكن وضع قيمة افتراضية أو حذفها
          });
          lastIndex = endIndex; // لتجنب العثور على نفس الكلمة المكررة
        }
      });
      
      // --- حساب الملخص بناءً على الكيانات التي تم العثور عليها ---
      const entityTypesCount: { [key: string]: number } = {};
      finalEntities.forEach((entity) => {
        if(entity.type) {
            entityTypesCount[entity.type] = (entityTypesCount[entity.type] || 0) + 1;
        }
      });

      const summary = {
        totalEntities: finalEntities.length,
        entityTypes: entityTypesCount,
        confidence: 0.95, // قيمة افتراضية
      };

      const processingTime = (Date.now() - startTime) / 1000;

      const finalResult = {
        entities: finalEntities,
        summary: summary,
        processedText: text,
        processingTime: processingTime,
      };
      
      res.json(finalResult);

    } catch (parseError: any) {
      console.error("[JSON-PARSE-ERROR]", rawResponseText, parseError.message);
      res.status(500).json({ error: "فشل ا��خادم في تحليل رد النموذج." });
    }

  } catch (error: any) {
    console.error("[AI-SERVICE-ENTITIES]", error.message);
    res.status(500).json({ error: "حدث خطأ في الخادم." });
  }
}
// =================================================================
// =========== المعالج الخاص بخدمة تحليل المشاعر ===================
// =================================================================
export async function handleSentimentAnalysis(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب لتحليل المشاعر" });
    }

    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) {
      throw new Error("متغير LLM_API_ENDPOINT غير محدد");
    }

    const systemPrompt = `أنت محلل مشاعر خبير. قم بتحليل المشاعر في ا��نص التالي وأعط النتيجة بصيغة JSON ��قط:
{
  "sentiment": "إيجابية" أو "س��بية" أو "محايد��",
  "confidence": 0.0,
  "emotions": [],
  "intensity": "متوسطة",
  "keywords": [],
  "explanation": "تفسير مختصر للتحليل"
}`;

    const payload = {
      model: "qwen2:7b",
      messages: [{ role: "system", content: systemPrompt }, { role: "user", content: text }],
      stream: false
    };

    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const rawResponse = response.data.choices[0]?.message?.content || "";

    const jsonMatch = rawResponse.match(/\{.*\}/s);
    if (!jsonMatch) throw new Error("لم يتم العثور على JSON صالح");

    const parsed = JSON.parse(jsonMatch[0]);

    res.json({
      ...parsed,
      status: "success",
      processedAt: new Date().toISOString()
    });

  } catch (error: any) {
    console.error("[AI-SERVICE-SENTIMENT]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء تحليل المشاعر" });
  }
}
