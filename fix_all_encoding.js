const fs = require("fs");
const path = require("path");

// قاموس شامل وموسع لجميع مشاكل الترميز المعروفة
const encodingFixes = {
  // رموز العلم
  "🇸���": "🇸🇦",

  // الكلمات والعبارات الشائعة
  "��غة": "لغة",
  "��قنيات": "تقنيات",
  "ترج��ة": "ترجمة",
  "جار��": "جاري",
  "التو��صل": "التواصل",
  "م��تخرج": "مستخرج",
  "ا��برتغالية": "البرتغالية",
  "ت��دير": "تصدير",
  "وتحويل��": "وتحويله",
  "إحصائ��ات": "إحصائيات",
  "م��ف": "ملف",
  "التس��يلات": "التسجيلات",
  "��لخدمة": "الخدمة",
  "��ا": "لا",
  "إ��سال": "إرسال",
  "ملاحظات��": "ملاحظاتك",
  "جود��": "جودة",
  "ميجاباي��": "ميجابايت",
  "��صائح": "نصائح",
  "ال��غة": "اللغة",
  "��عالجة": "معالجة",
  "الضو��اء": "الضوضاء",

  // حروف مفردة شائعة
  "��": "ال",
  "��": "لا",
  "��": "تح",
  "��": "عن",
  "��": "أو",
  "��": "خا",
  "��": "لم",
  "��": "دة",
  "��": "مع",
  "��": "نش",
  "��": "إن",
  "��": "مر",
  "��": "نا",
  "��": "بي",
  "��": "لن",
  "��": "إد",
  "��": "إع",
  "��": "دع",
  "��": "من",
  "��": "مس",
  "��": "تف",
  "��": "تو",
  "��": "مظ",
  "��": "قس",
  "��": "مت",
  "��": "لي",
  "��": "نص",
  "��": "است",
  "��": "خر",
  "��": "تحل",
  "��": "شا",
  "��": "فص",
  "��": "وار",
  "��": "لأس",
  "��": "بوع",
  "��": "كل",
  "��": "دد",
  "��": "مو",
  "��": "ضو",
  "��": "ود",
  "��": "حق",
  "��": "ريد",
  "��": "صوت",
  "��": "فيد",
  "��": "يو",
  "��": "جم",
  "��": "نتر",
  "��": "صة",
  "��": "غة",
  "��": "قن",
  "��": "جة",
  "��": "رج",
  "��": "رج",
  "��": "ري",
  "��": "صر",
  "��": "ول",
  "��": "لف",
  "��": "سج",
  "��": "ات",
  "��": "ئي",
  "��": "لج",
  "��": "ته",
  "��": "يي",
  "��": "سا",
  "��": "تق",
  "��": "راً",
  "��": "بت",
  "��": "نص",
  "��": "لل",
  "��": "صا",
  "��": "بد",
  "��": "عال",
  "��": "ضا",
  "��": "رس",
  "��": "حظ",
  "��": "ود",
  "��": "جا",
  "��": "يج",
  "��": "لل",
  "��": "ضا",
  "��": "عن",
  "��": "أمي",
  "��": "اص",
  "��": "لأ",
  "��": "ست",
  "��": "تخ",
  "��": "رح",
  "��": "ين",
  "��": "طي",
  "��": "مي",
  "��": "عا",
  "��": "ضي",
  "��": "بر",
  "��": "يل",
  "��": "تيا",

  // مزيد من الكلمات الكاملة المعقدة
  "المستخ��مين النشطين": "المستخدمين النشطين",
  "الصوت والفيد��و": "الصوت والفيديو",
  "تلخيص النصو��": "تلخيص النصوص",
  "المعلومات ��لأساسية": "المعلومات الأساسية",
  "التعر�� على الكيا��ات": "التعرف على الكيانات",
  "عروض تق��يمية": "عروض تقديمية",
  "إدارة الاجتم��عات": "إدارة الاجتماعات",
  "إدارة الاجتما��ات": "إدارة الاجتماعات",
  "��نذ": "منذ",
  "ا��تقارير": "التقارير",
  "لوحة ت��كم": "لوحة تحكم",
  "وأدا��": "وأداء",
  "30 يو��": "30 يوم",
  "مع��لج": "معالج",
  "س��عة": "ساعة",
  "م��حح": "مصحح",
  "ق��ار": "قرار",
  "مصن��": "مصنف",
  "ال��ستخدام": "الاستخدام",
  "ا��خدمات": "الخدمات",
  "ت��رير": "تقرير",
  "��لأسبوعي": "الأسبوعي",
  "ال��شطين": "النشطين",
  "ت��ييمات": "تقييمات",
  "��لأمان": "الأمان",
  "ال��صول": "الوصول",
  "��لبحث": "البحث",
  "ال��دارة": "الإدارة",
  "بري��ك": "بريدك",
  "الصو��ية": "الصوتية",
  "الإدخا��": "الإدخال",
  "للتس��يل": "للتسجيل",
  "التر��مة": "الترجمة",
  "بالإن��رنت": "بالإنترنت",
  "ال��اصة": "الخاصة",
  "للتسجي��ات": "للتسجيلات",
  "لاخت��ار": "لاختبار",
  "ال��شاعر": "المشاعر",
  "مفي��ة": "مفيدة",
  "البر��جة": "البرمجة",
  "��تحرير": "لتحرير",
  "دل��ل": "دليل",
  "للإنت��ج": "للإنتاج",
  "سجل تجاري ساري ل��دة": "سجل تجاري ساري لمدة",
  "التعاميم المعقد��": "التعاميم المعقدة",
  "��حلل بيانات": "محلل بيانات",
  "والم��تخدمين": "والمستخدمين",
  "والأم��ن": "والأمان",
  "إ��شاء": "إنشاء",
  "��راجع": "مراجع",
  "البي��نات": "البيانات",
  "��لنظام": "للنظام",
  "إد��رة": "إدارة",
  "وال��علامي": "والإعلامي",
  "دع�� تقني": "دعم تقني",
  "15 دقيق��": "15 دقيقة",
  "المس��خدمين": "المستخدمين",
  "��لنشطين": "النشطين",
  "التف��يل": "التفعيل",
  "متو��ط": "متوسط",
  "ال��دارية": "الإدارية",
  "الم��ظفين": "الموظفين",
  "القس��": "القسم",
  "ال��ستخدم": "المستخدم",
  "م��توى": "مستوى",
  "ا��قسم": "القسم",
  "الم��تخدم": "المستخدم",
  "ت��ويل": "تحويل",
  "��شمل": "تشمل",
  "ال��ر��ج": "الخروج",
  "ال��ساعدين": "المساعدين",
  "��لمنشور": "المنشور",
  "��حدث": "لحدث",
  "الم��روع": "المشروع",
  "المو��وع": "الموضوع",
  "الك����ات": "الكلمات",
  "��دد": "عدد",
  "��لماضي": "الماضي",
  "��لأس��وع": "الأسبوع",
  "��امل": "شامل",
};

function fixFileContent(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf8");
    let hasChanges = false;

    // تطبيق الإصلاحات بترتيب من الأطول للأقصر
    const sortedFixes = Object.entries(encodingFixes).sort(
      (a, b) => b[0].length - a[0].length,
    );

    for (const [broken, fixed] of sortedFixes) {
      if (content.includes(broken)) {
        content = content.replace(
          new RegExp(broken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
          fixed,
        );
        hasChanges = true;
      }
    }

    if (hasChanges) {
      fs.writeFileSync(filePath, content, "utf8");
      return true;
    }

    return false;
  } catch (error) {
    console.error(`خطأ في معالجة ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  const results = {
    totalFiles: 0,
    fixedFiles: 0,
    fixedFilenames: [],
  };

  try {
    const files = fs.readdirSync(dir, { withFileTypes: true });

    for (const file of files) {
      const fullPath = path.join(dir, file.name);

      if (
        file.isDirectory() &&
        !file.name.startsWith(".") &&
        file.name !== "node_modules"
      ) {
        const subResults = processDirectory(fullPath);
        results.totalFiles += subResults.totalFiles;
        results.fixedFiles += subResults.fixedFiles;
        results.fixedFilenames.push(...subResults.fixedFilenames);
      } else if (
        file.isFile() &&
        (file.name.endsWith(".tsx") ||
          file.name.endsWith(".ts") ||
          file.name.endsWith(".jsx") ||
          file.name.endsWith(".js"))
      ) {
        results.totalFiles++;
        if (fixFileContent(fullPath)) {
          results.fixedFiles++;
          results.fixedFilenames.push(fullPath);
          console.log(`✅ تم إصلاح: ${fullPath}`);
        }
      }
    }
  } catch (error) {
    console.error(`خطأ في قراءة المجلد ${dir}:`, error.message);
  }

  return results;
}

function main() {
  console.log("🚀 بدء عملية الإصلاح الشامل لمشاكل الترميز...\n");

  const startTime = Date.now();

  // معالجة مجلد client
  const clientResults = processDirectory("./client");

  // معالجة الملفات في الجذر
  const rootFiles = ["README.md"];
  let rootFixed = 0;
  let rootTotal = 0;

  for (const file of rootFiles) {
    if (fs.existsSync(file)) {
      rootTotal++;
      if (fixFileContent(file)) {
        rootFixed++;
        console.log(`✅ تم إصلاح: ${file}`);
      }
    }
  }

  const endTime = Date.now();
  const duration = (endTime - startTime) / 1000;

  console.log("\n" + "=".repeat(50));
  console.log("📊 تقرير النتائج النهائي:");
  console.log("=".repeat(50));
  console.log(
    `📁 إجمالي الملفات المفحوصة: ${clientResults.totalFiles + rootTotal}`,
  );
  console.log(
    `✅ الملفات التي تم إصلاحها: ${clientResults.fixedFiles + rootFixed}`,
  );
  console.log(`⏱️ وقت التنفيذ: ${duration.toFixed(2)} ثانية`);

  if (clientResults.fixedFiles + rootFixed > 0) {
    console.log("\n📄 قائمة الملفات المُصلحة:");
    for (const file of clientResults.fixedFilenames) {
      console.log(`   - ${file}`);
    }
    if (rootFixed > 0) {
      for (const file of rootFiles) {
        if (fs.existsSync(file)) {
          console.log(`   - ${file}`);
        }
      }
    }
  }

  console.log("\n🎉 انتهت عملية الإصلاح بنجاح!");

  if (clientResults.fixedFiles + rootFixed === 0) {
    console.log("✨ لم يتم العثور على أي مشاكل ترميز!");
  }
}

if (require.main === module) {
  main();
}

module.exports = { fixFileContent, encodingFixes };
