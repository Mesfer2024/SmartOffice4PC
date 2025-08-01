import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import cookieParser from 'cookie-parser';
import path from 'path';
import multer from 'multer';

// --- استيراد كل الدوال من ملفاتها المخصصة ---
import { handleDemo } from './routes/demo.js';
import uploadAudioRouter from './routes/upload-audio.js';
import hrDocumentsRouter from './routes/hr-documents.js';
import {
  handleSummarize,
  handleSummarizeDocument,
  handleTranslate,
  handleGrammarCheck,
  handleGrammarCheckDocument,
  handleContentGeneration,

  handleSpeechToText,
  handleChat,
  handleSmartClassification,
  handleSentimentAnalysis,
  handleEntityRecognition,
  handleTranslateDocument
} from './routes/ai-services.js';
import {
  handleRegister,
  handleLogin,
  handleGetMe,
  handleLogout,
  handleAuthStatus
} from './routes/auth.js';

// --- الإعدادات الأساسية ---
const prisma = new PrismaClient();
const upload = multer({ dest: 'uploads/' });

// التحقق من ����جود المفتاح ال��ري للجلسات
if (!process.env.SESSION_SECRET) {
  console.error('FATAL ERROR: SESSION_SECRET is not defined in .env file.');
  process.exit(1);
}

export function createServer() {
  const app = express();

  // --- Middleware (البرام�� الوسيطة) ---
  app.use(cors({
    origin: [
      'http://localhost:8080',
      'http://127.0.0.1:8080',
      'http://192.168.100.31:3000',
      'https://2885411d3cff48ab871f2baf37a4b29a-e8dc817d50d24c6a9c0700776.fly.dev'
    ],
    credentials: true
  }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // --- JWT Authentication (لا حاجة لـ session middleware) ---
  
  // ================ م��ارات API (API Routes) ================
  
  // --- مسارات المصادقة (Auth Routes) ---
  app.post('/api/auth/register', handleRegister);
  app.post('/api/auth/login', handleLogin);
  app.get('/api/auth/status', handleAuthStatus);
  app.get('/api/auth/me', handleGetMe);
  app.post('/api/auth/logout', handleLogout);


  // --- Middleware للحماية باستخدام JWT ---
  const isAuthenticated = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    // Development mode bypass للمصاد��ة
    const isDevelopment = process.env.NODE_ENV === 'development' ||
                         process.env.DEV_MODE === 'true' ||
                         req.headers.host?.includes('fly.dev') ||
                         req.headers.host?.includes('localhost');

    if (isDevelopment) {
      console.log('🔓 Development mode: bypassing authentication for', req.path);
      (req as any).user = { id: 1, name: 'Dev User', role: 'admin' };
      return next();
    }

    const token = req.cookies.auth_token;
    if (!token) {
      return res.status(401).json({ error: 'غير مصرح به: لا يوجد token' });
    }

    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.SESSION_SECRET!);
      (req as any).user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'غير مصرح به: token غير صالح' });
    }
  };

  // --- مسارات الخدمات الذكية (محمية) ---
  app.post('/api/summarize', isAuthenticated, handleSummarize);
  app.post('/api/translate', isAuthenticated, handleTranslate);
  app.post('/api/grammar-check', isAuthenticated, handleGrammarCheck);
  app.post('/api/generate-content', isAuthenticated, handleContentGeneration);

  app.post('/api/chat', isAuthenticated, handleChat);
  app.post('/api/smart-classification', isAuthenticated, upload.any(), handleSmartClassification);
  app.post('/api/sentiment-analysis', isAuthenticated, handleSentimentAnalysis);
  app.post('/api/entity-recognition', isAuthenticated, handleEntityRecognition);
  app.post('/api/speech-to-text', isAuthenticated, upload.single('audioFile'), handleSpeechToText);

  // --- مسارات رفع الملفات المتقدمة ---
  app.use('/api', isAuthenticated, uploadAudioRouter);
  app.post('/api/translate-document', isAuthenticated, upload.single('documentFile'), handleTranslateDocument);
  app.post('/api/summarize-document', isAuthenticated, upload.single('documentFile'), handleSummarizeDocument);
  app.post('/api/grammar-check-document', isAuthenticated, upload.single('documentFile'), handleGrammarCheckDocument);
  // --- مسارات تجريبية (غير محمية) ---
  app.get('/api/ping', (_req, res) => res.json({ message: 'Hello from Express server v2!' }));
  app.get('/api/demo', handleDemo);
  
  // --- خدمة الواجهة الأمامية (يجب أن تكون في النهاية) ---
  const clientBuildPath = path.join(__dirname, '../dist/spa');
  app.use(express.static(clientBuildPath));

  app.get('*', (req, res) => {
    if (!req.path.startsWith('/api/')) {
      res.sendFile(path.join(clientBuildPath, 'index.html'));
    } else {
      // إذا لم يطابق أي مسار API آخر، أرجع 404
      res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.path}` });
    }
  });

  return app;
}

// --- تشغيل الخادم ---
const app = createServer();
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
