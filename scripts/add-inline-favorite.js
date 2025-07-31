const fs = require('fs');
const path = require('path');

// قائمة صفحات الخدمات المتبقية التي تحتاج إضافة InlineFavoriteButton
const servicePages = [
  'ServiceEvaluation.tsx',
  'OCR.tsx',
  'GrammarCheck.tsx',
  'ContentGeneration.tsx',
  'PresentationCreator.tsx',
  'MeetingManagement.tsx',
  'CommitteeManagement.tsx',
  'SmartClassification.tsx',
  'EntityRecognition.tsx',
  'DigitalAssistant.tsx',
  'Analytics.tsx',
  'UserManagement.tsx',
  'Reports.tsx'
];

const pagesDir = path.join(__dirname, '..', 'client', 'pages');

// وظيفة لإضافة الاستيراد إذا لم يكن موجوداً
function addImportIfNotExists(content, importStatement) {
  if (content.includes("import { InlineFavoriteButton }")) {
    return content;
  }
  
  // البحث عن آخر import من lucide-react
  const lucideImportMatch = content.match(/} from "lucide-react";/);
  if (lucideImportMatch) {
    const importIndex = content.indexOf(lucideImportMatch[0]) + lucideImportMatch[0].length;
    return content.slice(0, importIndex) + '\n' + importStatement + content.slice(importIndex);
  }
  
  return content;
}

// وظيفة لإضافة InlineFavoriteButton بعد زر الإعدادات
function addInlineFavoriteButton(content) {
  // البحث عن نمط زر الإعدادات
  const settingsButtonPattern = /<span className="text-blue-700 text-xs">الإعدادات<\/span>\s*<\/div>\s*<\/div>/;
  const match = content.match(settingsButtonPattern);
  
  if (match && !content.includes('<InlineFavoriteButton />')) {
    const replacement = match[0].replace(
      '</div>\n            </div>',
      '</div>\n\n              <InlineFavoriteButton />\n            </div>'
    );
    return content.replace(match[0], replacement);
  }
  
  return content;
}

// معالجة كل صفحة
servicePages.forEach(pageFile => {
  const filePath = path.join(pagesDir, pageFile);
  
  if (fs.existsSync(filePath)) {
    try {
      let content = fs.readFileSync(filePath, 'utf8');
      
      // إضافة الاستيراد
      content = addImportIfNotExists(content, "import { InlineFavoriteButton } from '@/components/InlineFavoriteButton';");
      
      // إضافة المكون
      content = addInlineFavoriteButton(content);
      
      // كتابة الملف المحدث
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ تم تحديث ${pageFile}`);
      
    } catch (error) {
      console.error(`❌ خطأ في معالجة ${pageFile}:`, error.message);
    }
  } else {
    console.log(`⚠️  الملف غير موجود: ${pageFile}`);
  }
});

console.log('\n🎉 تم الانتهاء من إضافة InlineFavoriteButton لجميع صفحات الخدمات!');
