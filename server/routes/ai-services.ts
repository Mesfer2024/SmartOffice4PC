import { Request, Response } from "express";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import { exec } from "child_process";
import path from "path";
import mammoth from 'mammoth'; // <<< أضف هذا الاستيراد في الأعلى
import pdf from 'pdf-parse'; // <<< وأضف هذا أيضاً
// =================================================================
// ============== المعالج الخاص بخدمة التلخيص ======================
// =================================================================
export async function handleSummarize(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب للتلخيص" });
    }
    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) {
      throw new Error("متغير LLM_API_ENDPOINT غير محدد في ملف .env");
    }
    const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مساعد خبير في تلخيص النصوص. لخص النص التالي بشكل دقيق وموجز باللغة العربية." },{ role: "user", content: text }], stream: false };
    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const summary = response.data.choices[0]?.message?.content || "";
    res.json({ summary });
  } catch (error: any) {
    console.error("[AI-SERVICE-SUMMARIZE]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء التلخيص" });
  }
}


// =================================================================
// =========== المعالج الخاص بخدمة ترجمة المستندات (النسخة المصححة) =====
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
      translatedText = `[ترجمة تجريبية إلى ${targetLanguage}]\n\n${text}\n\n[تم إنشاء هذا النص في وضع التطوير - سيتم استبداله بترجمة حقيقية في الإنتاج]`;
    } else {
      // في الإنتاج، استخدم Ollama
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) throw new Error("متغير LLM_API_ENDPOINT غير محدد");

      const payload = {
        model: "qwen2:7b",
        messages: [
          { role: "system", content: "أنت مترجم فوري محترف. قم بترجمة النص التالي بدقة واحترافية." },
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
    // حذف الملف المؤقت مهما كانت النتيجة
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
      translatedText = `[ترجمة تجريبية إلى ${targetLanguage}]\n\n${text}\n\n[هذا نص تجريبي في وضع التطوير]`;
    } else {
      const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
      if (!ollamaEndpoint) {
        throw new Error("متغير LLM_API_ENDPOINT غير محدد");
      }
      const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مترجم فوري محترف. قم بترجمة النص التالي بدقة واحترافية." },{ role: "user", content: `ترجم النص التالي إلى اللغة "${targetLanguage}":\n\n${text}` }], stream: false };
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
// =========== المعالج الخاص بخدمة التدقيق اللغوي ===================
// =================================================================
export async function handleGrammarCheck(req: Request, res: Response) {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "النص مطلوب للتدقيق" });
    }
    const ollamaEndpoint = process.env.LLM_API_ENDPOINT;
    if (!ollamaEndpoint) {
      throw new Error("متغير LLM_API_ENDPOINT غير محدد");
    }
    const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مدقق لغوي خبير. صحح الأخطاء الإملائية والنحوية وأخرج النص المصحح فقط دون شروحات." },{ role: "user", content: text }], stream: false };
    const response = await axios.post(`${ollamaEndpoint}/chat/completions`, payload);
    const correctedText = response.data.choices[0]?.message?.content || "";
    res.json({ correctedText, errors: [] });
  } catch (error: any) {
    console.error("[AI-SERVICE-GRAMMAR]", error.message);
    res.status(500).json({ error: "حدث خطأ أثناء التدقيق" });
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
    const payload = { model: "qwen2:7b", messages: [{ role: "system", content: "أنت مساعد خبير في كتابة المحتوى. اكتب محتوى احترافي وجذاب حول الموضوع المحدد." },{ role: "user", content: `اكتب لي "${contentType}" حول موضوع "${topic}".` }], stream: false };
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
  if (!req.file) {
    return res.status(400).json({ error: "لم يتم رفع أي ملف صوتي" });
  }

  const originalPath = path.resolve(req.file.path);
  const convertedPath = path.resolve(`${req.file.path}.wav`);

  const command = `./convert.sh "${originalPath}" "${convertedPath}"`;

  exec(command, { timeout: 60000 }, async (error, stdout, stderr) => {
    if (error) {
      console.error(`[CONVERT-SCRIPT-ERROR]`, error.message);
      try { fs.unlinkSync(originalPath); } catch (_) {}
      return res.status(500).json({ error: "فشل في معالجة الملف الصوتي" });
    }

    if (!fs.existsSync(convertedPath) || fs.statSync(convertedPath).size < 1024) {
      console.error("[FFMPEG-ERROR] الملف المحول غير موجود أو فارغ!");
      try { fs.unlinkSync(originalPath); } catch (_) {}
      try { fs.unlinkSync(convertedPath); } catch (_) {}
      return res.status(500).json({ error: "فشل في تحويل الملف الصوتي" });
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
      res.status(500).json({ error: "حدث خطأ في الخادم أثناء تحويل الصوت" });
    } finally {
      try { fs.unlinkSync(originalPath); } catch (_) {}
      try { fs.unlinkSync(convertedPath); } catch (_) {}
    }
  });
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
         systemPrompt = "أنت خبير أمن سيبراني ومعلومات متخصص. قدم نصائح وإرشادات دقيقة حول أمن المعلومات، الحماية ��ن الفيروسات، الممارسات الآمنة، حماية البيانات، والأمن الرقمي. أجب فقط على الأسئلة المتعلقة بالأمن السيبراني باللغة العربية.";
         break;
       case "tech-support":
         systemPrompt = "أنت مساعد دعم فني متخصص وخبير. ساعد المستخدمين في حل مشاكلهم التقنية المتعلقة بالبرامج، الأجهزة، الشبكات، أنظمة التشغيل، والتطبيقات. قدم حلول عملية وخطوات واضحة باللغة العربية.";
         break;
       case "regulations":
         systemPrompt = "أنت مساعد قانوني ولوائح متخصص. ساعد في الاستفسارات المتعلقة بالقوانين، اللوائح، الأنظمة الحكومية، والإجراءات القانونية. قدم معلومات دقيقة ومفصلة باللغة العربية مع التأكيد على ضرورة استشارة محامي مختص للحالات المعقدة.";
         break;
       case "strategic-planning":
         systemPrompt = "أنت مستشار تخطيط استراتيجي وإداري خبير. ساعد في وضع الخطط الاستراتيجية، تحليل البيانات، اتخاذ القرارات، إدارة المشاريع، والتطوير المؤسسي. قدم نصائح عم��ية ومنهجية باللغة العربية.";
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

    const systemPrompt = `أنت نظام تصنيف ذكي. مهمتك تصنيف النص التالي إلى إحدى الفئات التالية: ${classificationCategories.join("، ")}.
يجب ��ن يكون ردك صيغة JSON فقط بدون أي نص إضافي:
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

    // ✅ =====  الخطوة 1: تبسيط الـ Prompt بشكل كبير  =====
    const systemPrompt = `مهمتك هي استخراج الكيانات المسماة من النص التالي.
أرجع قائمة بالكيانات بصيغة JSON فقط.
يجب أن يحتوي الـ JSON على مفتاح "entities".
كل كائن في مصفوفة "entities" يجب أن يحتوي على مفتاحين فقط:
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

      // ✅ =====  الخطوة 2: الكود يقوم بالجزء الصعب (حساب المؤشرات)  =====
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
      res.status(500).json({ error: "فشل الخادم في تحليل رد النموذج." });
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

    const systemPrompt = `أنت محلل مشاعر خبير. قم بتحليل المشاعر في النص التالي وأعط النتيجة بصيغة JSON ��قط:
{
  "sentiment": "إيجابية" أو "سلبية" أو "محايدة",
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
