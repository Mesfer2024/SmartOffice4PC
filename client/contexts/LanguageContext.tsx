import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "ar" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const translations = {
  ar: {
    // Navigation
    smart_office: "المكتب الذكي",
    main_page: "الرئيسية",
    speech_to_text: "تحويل الصوت و��لفيديو إلى نص",
    summarization: "التلخيص",
    translation: "الترجمة",
    ocr: "التعرف الضوئي على النصوص",
    grammar_check: "المدقق اللغوي",
    content_generation: "توليد المحتوى",

    analytics: "تقييم الخدمات",

    reports: "عرض التقارير",
    user_management: "إدارة صلاحيات المستخدمين",
    settings: "الإعدادات",
    support: "الدعم الفني",

    // Common
    welcome: "أهلاً بك في المكتب الذكي",
    description: "منصة متكاملة للخدمات الذكية المدعومة بالذكاء الاصطناعي",
    statistics: "��ل��حصائيات",
    email: "البريد الإلكتروني",
    appearance: "المظهر",
    day_mode: "مظهر نها��ي",
    night_mode: "مظهر ليلي",
    language_toggle: "العربية / English",
    logout: "تسجيل الخروج",
    copyright:
      "جميع الحقوق محفوظة للإدارة العامة للاتصالات وتقنية المعلومات - ٢٠٢٥م",

    // Service Evaluation
    service_evaluation: "تقييم الخدمة",
    accuracy_question: "ما رأيك في دقة نتائج الخدمة؟",
    ease_question: "ما رأيك في سهولة استخدام الخدمة؟",
    satisfaction_question: "ما مدى رضاك بشكل عام عن الخدمة؟",
    improvement_question: "��ل لديك اقتراحات لتحسين أداء الخدمة؟",
    yes: "نعم",
    no: "لا",
    submit_evaluation: "إرسال التقييم",
    thank_you_feedback:
      "شكراً لتقييمك! ملاحظاتك تساعدنا في تحسين جودة خدماتنا.",

    // Actions
    copy: "نسخ",
    save: "حفظ",
    print: "طباعة",
    export: "تصدير",
    share: "مشاركة",
    upload: "رفع ملف",
    select_file: "اختيار ملف",
    terms_conditions: "شروط الاستخدام",
    agree: "موا��ق",
    cancel: "إلغاء",
    processing: "جاري ا��معالجة...",
    completed: "مكتمل",
  },
  en: {
    // Navigation
    smart_office: "Smart Office",
    main_page: "Home",
    speech_to_text: "Speech & Video to Text",
    summarization: "Summarization",
    translation: "Translation",
    ocr: "Optical Character Recognition",
    grammar_check: "Grammar Checker",
    content_generation: "Content Generation",
    text_analysis: "Text Analysis",

    analytics: "Service Analytics",
    optical_text_recognition: "Optical Text Recognition",
    reports: "Reports",
    user_management: "User Permissions Management",
    settings: "Settings",
    support: "Technical Support",

    // Common
    welcome: "Welcome to Smart Office",
    description: "Integrated platform for AI-powered smart services",
    statistics: "Statistics",
    email: "Email",
    appearance: "Appearance",
    day_mode: "Day Mode",
    night_mode: "Night Mode",
    language_toggle: "English / العربية",
    logout: "Logout",
    copyright:
      "All rights reserved to General Administration of Communications and Information Technology - 2025",

    // Service Evaluation
    service_evaluation: "Service Evaluation",
    accuracy_question:
      "What do you think about the accuracy of service results?",
    ease_question: "What do you think about the ease of using the service?",
    satisfaction_question: "How satisfied are you overall with the service?",
    improvement_question:
      "Do you have suggestions to improve service performance?",
    yes: "Yes",
    no: "No",
    submit_evaluation: "Submit Evaluation",
    thank_you_feedback:
      "Thank you for your feedback! Your comments help us improve our service quality.",

    // Actions
    copy: "Copy",
    save: "Save",
    print: "Print",
    export: "Export",
    share: "Share",
    upload: "Upload File",
    select_file: "Select File",
    terms_conditions: "Terms & Conditions",
    agree: "Agree",
    cancel: "Cancel",
    processing: "Processing...",
    completed: "Completed",
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    // Set document direction and language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return (
      translations[language][
        key as keyof (typeof translations)[typeof language]
      ] || key
    );
  };

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language;
    if (savedLang && (savedLang === "ar" || savedLang === "en")) {
      setLanguage(savedLang);
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
