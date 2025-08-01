import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// إنشاء مجلد التخزين إذا لم يكن موجوداً
const createUploadDirs = () => {
  const basePath = path.join(process.cwd(), 'uploads', 'hr-documents');
  const categories = ['policies', 'procedures', 'forms', 'regulations', 'general'];
  
  if (!fs.existsSync(basePath)) {
    fs.mkdirSync(basePath, { recursive: true });
  }
  
  categories.forEach(category => {
    const categoryPath = path.join(basePath, category);
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath, { recursive: true });
    }
  });
};

// تهيئة multer للرفع
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    createUploadDirs();
    const category = req.body.category || 'general';
    const uploadPath = path.join(process.cwd(), 'uploads', 'hr-documents', category);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const safeName = file.originalname
      .replace(/[^a-zA-Z0-9.-\u0600-\u06FF]/g, '_')
      .replace(/_{2,}/g, '_');
    cb(null, `${timestamp}_${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
    const ext = path.extname(file.originalname).toLowerCase();
    
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('نوع الملف غير مدعوم. الأنواع المدعومة: PDF, DOC, DOCX, TXT'));
    }
  }
});

// تصنيف الملفات تلقائياً
const categorizeFile = (filename: string, content?: string): string => {
  const name = filename.toLowerCase();
  
  // تصنيف بناءً على اسم الملف
  if (name.includes('إجازة') || name.includes('leave') || name.includes('vacation')) {
    return 'إجازات';
  }
  if (name.includes('راتب') || name.includes('salary') || name.includes('wage')) {
    return 'رواتب';
  }
  if (name.includes('توظيف') || name.includes('hire') || name.includes('recruit')) {
    return 'توظيف';
  }
  if (name.includes('تقييم') || name.includes('performance') || name.includes('evaluation')) {
    return 'تقييم الأداء';
  }
  if (name.includes('لائحة') || name.includes('سياسة') || name.includes('policy')) {
    return 'سياسات';
  }
  if (name.includes('إجراء') || name.includes('procedure') || name.includes('process')) {
    return 'إجراءات';
  }
  if (name.includes('نموذج') || name.includes('form') || name.includes('template')) {
    return 'نماذج';
  }
  
  return 'عام';
};

// API لرفع الملفات
router.post('/upload', upload.array('documents', 10), (req, res) => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'لم يتم رفع أي ملفات' 
      });
    }

    const uploadedFiles = req.files.map((file: any) => {
      const category = categorizeFile(file.originalname);
      
      return {
        id: Date.now() + Math.random(),
        originalName: file.originalname,
        filename: file.filename,
        path: file.path,
        size: file.size,
        mimetype: file.mimetype,
        category,
        uploadDate: new Date(),
        status: 'uploaded'
      };
    });

    // حفظ معلومات الملفات في قاعدة البيانات (يمكن إضافة MongoDB هنا لاحقاً)
    console.log('📁 تم رفع الملفات:', uploadedFiles.map(f => f.originalName));

    res.json({
      success: true,
      message: `تم رفع ${uploadedFiles.length} ملف بنجاح`,
      files: uploadedFiles
    });

  } catch (error) {
    console.error('خطأ في رفع الملفات:', error);
    res.status(500).json({
      success: false,
      message: 'حدث خطأ أثناء رفع الملفات'
    });
  }
});

// API لاسترجاع قائمة الملفات
router.get('/list', (req, res) => {
  try {
    const basePath = path.join(process.cwd(), 'uploads', 'hr-documents');
    const categories = ['policies', 'procedures', 'forms', 'regulations', 'general'];
    
    const allFiles: any[] = [];
    
    categories.forEach(category => {
      const categoryPath = path.join(basePath, category);
      if (fs.existsSync(categoryPath)) {
        const files = fs.readdirSync(categoryPath);
        files.forEach(file => {
          const filePath = path.join(categoryPath, file);
          const stats = fs.statSync(filePath);
          
          allFiles.push({
            name: file,
            originalName: file.split('_').slice(1).join('_'), // إزالة timestamp
            category,
            size: stats.size,
            uploadDate: stats.birthtime,
            path: `/api/hr-documents/download/${category}/${file}`
          });
        });
      }
    });

    res.json({
      success: true,
      files: allFiles.sort((a, b) => 
        new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
      )
    });

  } catch (error) {
    console.error('خطأ في جلب قائمة الملفات:', error);
    res.status(500).json({
      success: false,
      message: 'حدث خطأ أثناء جلب قائمة الملفات'
    });
  }
});

// API لتحميل الملفات
router.get('/download/:category/:filename', (req, res) => {
  try {
    const { category, filename } = req.params;
    const filePath = path.join(process.cwd(), 'uploads', 'hr-documents', category, filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'الملف غير موجود'
      });
    }

    res.download(filePath);
    
  } catch (error) {
    console.error('خطأ في تحميل الملف:', error);
    res.status(500).json({
      success: false,
      message: 'حدث خطأ أثناء تحميل الملف'
    });
  }
});

export default router;
