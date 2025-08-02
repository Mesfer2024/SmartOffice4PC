#!/usr/bin/env node

/**
 * أداة شاملة لإصلاح مشاكل ترميز الأحرف العربية
 * Comprehensive Arabic Character Encoding Fix Tool
 * 
 * تحل جميع مشاكل ترميز UTF-8 وتضمن عرض النصوص العربية بشكل صحيح
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// خريطة إصلاح الأحرف التالفة
const ENCODING_FIXES = {
  // رموز UTF-8 المعطوبة الشائعة
  'Ã¢â‚¬â€œ': '–',
  'Ã¢â‚¬â€': '"',
  'Ã¢â‚¬Â': '"',
  'Ã¢â‚¬Å"': '"',
  'Ã¢â‚¬': "'",
  'â€™': "'",
  'â€œ': '"',
  'â€': '"',
  'â€"': '–',
  'â€"': '—',
  'â€¢': '•',
  
  // أحرف عربية معطوبة
  'Ø§': 'ا',
  'Ø¨': 'ب', 
  'Øª': 'ت',
  'Ø«': 'ث',
  'Ø¬': 'ج',
  'Ø­': 'ح',
  'Ø®': 'خ',
  'Ø¯': 'د',
  'Ø°': 'ذ',
  'Ø±': 'ر',
  'Ø²': 'ز',
  'Ø³': '��',
  'Ø´': 'ش',
  'Øµ': 'ص',
  'Ø¶': 'ض',
  'Ø·': 'ط',
  'Ø¸': 'ظ',
  'Ø¹': 'ع',
  'Øº': 'غ',
  'Ù': 'ف',
  'Ù‚': 'ق',
  'Ùƒ': 'ك',
  'Ù„': 'ل',
  'Ù…': 'م',
  'Ù†': 'ن',
  'Ù‡': 'ه',
  'Ùˆ': 'و',
  'ÙŠ': 'ي',
  'Ø©': 'ة',
  'Ø¡': 'ء',
  'Ø¢': 'آ',
  'Ø£': 'أ',
  'Ø¤': 'ؤ',
  'Ø¦': 'ئ',
  'Ù‰': 'ى',
  
  // علامات التشكيل المعطوبة
  'ÙŽ': 'َ', // فتحة
  'Ù': 'ِ', // كسرة  
  'Ù'': 'ُ', // ضمة
  'Ù'': 'ّ', // شدة
  'Ù†': 'ْ', // سكون
  'Ù‹': 'ً', // تنوين فتح
  'Ù': 'ٍ', // تنوين كسر
  'Ù'': 'ٌ', // تنوين ضم
  
  // أرقام عربية معطوبة
  'Ù ': '٠',
  'Ù¡': '١',
  'Ù¢': '٢',
  'Ù£': '٣',
  'Ù¤': '٤',
  'Ù¥': '٥',
  'Ù¦': '٦',
  'Ù§': '٧',
  'Ù¨': '٨',
  'Ù©': '٩',
  
  // علامات ترقيم عربية
  'ØŒ': '،', // فاصلة عربية
  'Ø›': '؛', // فاصلة منقوطة عربية
  'Ø؟': '؟', // علامة استفهام عربية
  
  // رموز غريبة أخرى
  '���': '',
  'ï»¿': '', // BOM
  'â€Ž': '', // Left-to-right mark
  'â€': '', // Right-to-left mark
  'â€ª': '', // Right-to-left embedding
  'â€¬': '', // Pop directional formatting
  
  // أحرف لاتينية مختلطة
  'Ã': 'أ',
  'Ã ': 'à',
  'Ã¡': 'á',
  'Ã¢': 'â',
  'Ã£': 'ã',
  'Ã¤': 'ä',
  'Ã¥': 'å',
};

// أنماط لاكتشاف النصوص المعطوبة
const BROKEN_PATTERNS = [
  /[Ø-Ù][^a-zA-Z0-9\s\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF][\x80-\xFF]/g,
  /â€[œ""]/g,
  /Ã[€-ÿ]/g,
  /[���]+/g,
  /[\uFFFD\uFEFF]/g,
];

// مجلدات للفحص
const DIRECTORIES_TO_CHECK = [
  'client',
  'server',
  'shared',
  'public'
];

// أنواع الملفات للفحص
const FILE_EXTENSIONS = [
  '.tsx', '.ts', '.js', '.jsx',
  '.css', '.scss', '.sass', '.less',
  '.html', '.htm', '.xml',
  '.json', '.md', '.txt',
  '.vue', '.svelte'
];

class EncodingFixer {
  constructor() {
    this.fixedFiles = [];
    this.errorFiles = [];
    this.totalIssues = 0;
    this.statistics = {
      filesChecked: 0,
      filesFixed: 0,
      issuesFound: 0,
      issuesFixed: 0
    };
  }

  /**
   * تشغيل عملية الإصلاح الشاملة
   */
  async run() {
    console.log('🔧 بدء عملية إصلاح ترميز الأحرف...\n');
    
    try {
      // فحص وإصلاح الملفات
      for (const dir of DIRECTORIES_TO_CHECK) {
        if (fs.existsSync(dir)) {
          await this.processDirectory(dir);
        }
      }
      
      // إنشاء تقرير النتائج
      this.generateReport();
      
    } catch (error) {
      console.error('❌ خطأ في عملية الإصلاح:', error.message);
      process.exit(1);
    }
  }

  /**
   * معالجة مجلد
   */
  async processDirectory(dirPath) {
    const items = fs.readdirSync(dirPath);
    
    for (const item of items) {
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // تجاهل مجلدات node_modules والمجلدات المخفية
        if (!item.startsWith('.') && item !== 'node_modules' && item !== 'dist' && item !== 'build') {
          await this.processDirectory(fullPath);
        }
      } else if (stat.isFile()) {
        const ext = path.extname(item);
        if (FILE_EXTENSIONS.includes(ext)) {
          await this.processFile(fullPath);
        }
      }
    }
  }

  /**
   * معالجة ملف واحد
   */
  async processFile(filePath) {
    try {
      this.statistics.filesChecked++;
      
      // قراءة الملف مع ترميز UTF-8
      let content;
      try {
        content = fs.readFileSync(filePath, 'utf8');
      } catch (error) {
        // محاولة قراءة بترميز latin1 ثم تحويل
        content = fs.readFileSync(filePath, 'latin1');
        content = Buffer.from(content, 'latin1').toString('utf8');
      }
      
      const originalContent = content;
      let hasIssues = false;
      let issueCount = 0;
      
      // اكتشاف المشاكل
      for (const pattern of BROKEN_PATTERNS) {
        const matches = content.match(pattern);
        if (matches) {
          hasIssues = true;
          issueCount += matches.length;
        }
      }
      
      // إصلاح النصوص المعطوبة
      for (const [broken, fixed] of Object.entries(ENCODING_FIXES)) {
        if (content.includes(broken)) {
          content = content.replace(new RegExp(broken, 'g'), fixed);
          hasIssues = true;
          issueCount++;
        }
      }
      
      // إزالة BOM إذا وجد
      if (content.charCodeAt(0) === 0xFEFF) {
        content = content.slice(1);
        hasIssues = true;
        issueCount++;
      }
      
      // تطبيع النصوص العربية
      content = this.normalizeArabicText(content);
      
      // حفظ الملف إذا تم إجراء تغييرات
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        this.fixedFiles.push({
          path: filePath,
          issues: issueCount
        });
        this.statistics.filesFixed++;
        this.statistics.issuesFixed += issueCount;
        
        console.log(`✅ تم إصلاح: ${filePath} (${issueCount} مشكلة)`);
      }
      
      if (hasIssues) {
        this.statistics.issuesFound += issueCount;
      }
      
    } catch (error) {
      this.errorFiles.push({
        path: filePath,
        error: error.message
      });
      console.error(`❌ خطأ في معالجة ${filePath}:`, error.message);
    }
  }

  /**
   * تطبيع النصوص العربية
   */
  normalizeArabicText(text) {
    // إزالة الرموز غير المرئية
    text = text.replace(/[\u200B-\u200F\u202A-\u202E]/g, '');
    
    // تطبيع الهمزات
    text = text.replace(/[أإآ]/g, 'ا');
    text = text.replace(/[ؤ]/g, 'و');
    text = text.replace(/[ئ]/g, 'ي');
    text = text.replace(/[ى]/g, 'ي');
    
    // تطبيع التاء المربوطة والهاء
    text = text.replace(/[ة]/g, 'ة');
    
    // إزالة التشكيل الزائد
    text = text.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
    
    return text;
  }

  /**
   * إنش��ء تقرير النتائج
   */
  generateReport() {
    const report = {
      timestamp: new Date().toISOString(),
      statistics: this.statistics,
      fixedFiles: this.fixedFiles,
      errorFiles: this.errorFiles
    };
    
    // حفظ التقرير
    fs.writeFileSync(
      'encoding-fix-report.json',
      JSON.stringify(report, null, 2),
      'utf8'
    );
    
    // طباعة ملخص
    console.log('\n📊 تقرير إصلاح الترميز:');
    console.log('========================');
    console.log(`📁 الملفات المفحوصة: ${this.statistics.filesChecked}`);
    console.log(`🔧 الملفات المُصلحة: ${this.statistics.filesFixed}`);
    console.log(`🔍 المشاكل المكتشفة: ${this.statistics.issuesFound}`);
    console.log(`✅ المشاكل المُصلحة: ${this.statistics.issuesFixed}`);
    console.log(`❌ الملفات مع أخطاء: ${this.errorFiles.length}`);
    
    if (this.fixedFiles.length > 0) {
      console.log('\n📝 الملفات المُصلحة:');
      this.fixedFiles.forEach(file => {
        console.log(`   ✅ ${file.path} (${file.issues} مشكلة)`);
      });
    }
    
    if (this.errorFiles.length > 0) {
      console.log('\n❌ الملفات مع أخطاء:');
      this.errorFiles.forEach(file => {
        console.log(`   ❌ ${file.path}: ${file.error}`);
      });
    }
    
    console.log(`\n📄 تقرير مفصل محفوظ في: encoding-fix-report.json`);
    console.log('✨ تم الانتهاء من عملية إصلاح الترميز!');
  }
}

// تشغيل الأداة
if (require.main === module) {
  const fixer = new EncodingFixer();
  fixer.run().catch(error => {
    console.error('❌ فشل في تشغيل أداة الإصلاح:', error);
    process.exit(1);
  });
}

module.exports = EncodingFixer;