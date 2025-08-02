import "./global.css";
import "./styles/balanced-anti-flicker.css";
import "./styles/layout-fix.css";
import React from 'react';
import { registerServiceWorker, initializePWA } from "./utils/sw-register";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { FavoritesProvider } from "./contexts/FavoritesContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { setupAutoTextCleaning } from "./utils/arabic-typography-enhancer";
import "./utils/instant-cache-clear";

// استيراد المكونات والصفحات
import MainLayout from "./components/MainLayout";
import LoginPage from "./pages/Login";
import Homepage from "./pages/Homepage";
import Dashboard from "./pages/Dashboard";
import Translation from "./pages/Translation";


import Analytics from "./pages/Analytics";
import SpeechToText from "./pages/SpeechToText";
import Summarization from "./pages/Summarization";
import ServiceEvaluation from "./pages/ServiceEvaluation";
import OCR from "./pages/OCR";

import GrammarCheck from "./pages/GrammarCheck";
import ContentGeneration from "./pages/ContentGeneration";
import PresentationCreator from "./pages/PresentationCreator";
import MeetingManagement from "./pages/MeetingManagement";
import CommitteeManagement from "./pages/CommitteeManagement";
import SmartClassification from "./pages/SmartClassification";
import EntityRecognition from "./pages/EntityRecognition";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";
import Support from "./pages/Support";
import ProfileSettings from "./pages/ProfileSettings";
import SecurityPrivacy from "./pages/SecurityPrivacy";
import InterfaceCustomization from "./pages/InterfaceCustomization";
import FAQ from "./pages/FAQ";
import UserGuide from "./pages/UserGuide";
import DigitalAssistant from "./pages/DigitalAssistant";
import HRAssistant from "./pages/HRAssistant";
import CybersecurityAssistant from "./pages/CybersecurityAssistant";
import RegulationsAssistant from "./pages/RegulationsAssistant";
import TechSupportAssistant from "./pages/TechSupportAssistant";
import StrategicPlanningAssistant from "./pages/StrategicPlanningAssistant";
import TranslationRequirementsReport from "./pages/TranslationRequirementsReport";
import MyStatistics from "./pages/MyStatistics";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import { ChatBot } from "@/components/ChatBot";
import { DevelopmentModeIndicator } from "@/components/DevelopmentModeIndicator";

import { DevApp } from "./DevApp";
import { EmergencyApp } from "./EmergencyApp";


const queryClient = new QueryClient();

// Simple development mode check with safety measures
const isDev = () => {
  try {
    if (typeof window !== 'undefined' && window.location && window.location.hostname) {
      const hostname = window.location.hostname;
      const isDevelopment = hostname.includes('fly.dev') ||
                           hostname.includes('builder.io') ||
                           hostname === 'localhost' ||
                           hostname.includes('127.0.0.1');
      console.log('🔧 isDev check:', hostname, '��', isDevelopment);
      return isDevelopment;
    }
  } catch (error) {
    console.error('❌ Error in isDev check:', error);
  }
  return false;
};

const AppContent = () => {
  console.log('🚀 AppContent rendering...');

  // Use DevApp with full functionality for development
  // NOTE: DevApp now handles its own container, so return it directly
  if (isDev()) {
    console.log('✅ Using DevApp with full navigation');
    return <DevApp />;
  }

  // Production mode with auth
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>جاري ا��تحميل...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

  return (
    <BrowserRouter>
      <FavoritesProvider>
        <LanguageProvider>
          <MainLayout>
            <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/my-statistics" element={<MyStatistics />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/translation" element={<Translation />} />


            <Route path="/analytics" element={<Analytics />} />
            <Route path="/speech-to-text" element={<SpeechToText />} />
            <Route path="/summarization" element={<Summarization />} />
            <Route path="/service-evaluation" element={<ServiceEvaluation />} />
            <Route path="/ocr" element={<OCR />} />

            <Route path="/grammar-check" element={<GrammarCheck />} />
            <Route path="/content-generation" element={<ContentGeneration />} />
            <Route path="/presentation-creator" element={<PresentationCreator />} />
            <Route path="/meeting-management" element={<MeetingManagement />} />
            <Route path="/committee-management" element={<CommitteeManagement />} />
            <Route path="/smart-classification" element={<SmartClassification />} />
            <Route path="/entity-recognition" element={<EntityRecognition />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/support" element={<Support />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile-settings" element={<ProfileSettings />} />
            <Route path="/security-privacy" element={<SecurityPrivacy />} />
            <Route path="/interface-customization" element={<InterfaceCustomization />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/user-guide" element={<UserGuide />} />
            <Route path="/digital-assistant" element={<DigitalAssistant />} />
            <Route path="/digital-assistant/hr" element={<HRAssistant />} />
            <Route path="/digital-assistant/cybersecurity" element={<CybersecurityAssistant />} />
            <Route path="/digital-assistant/regulations" element={<RegulationsAssistant />} />
            <Route path="/digital-assistant/tech-support" element={<TechSupportAssistant />} />
            <Route path="/digital-assistant/strategic-planning" element={<StrategicPlanningAssistant />} />
            <Route path="/requirements-report" element={<TranslationRequirementsReport />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ChatBot />
        </MainLayout>
      </LanguageProvider>
    </FavoritesProvider>
    </BrowserRouter>
  );
};

const App = () => {
  console.log('🚀 App component rendering...');

  try {
    // Force DevApp usage for all environments to ensure updates are visible
    console.log('✅ Using DevApp with ModernLayout and ProfessionalSidebarV2');
    return (
      <ThemeProvider>
        <DevApp />
      </ThemeProvider>
    );
  } catch (error) {
    console.error('❌ App error:', error);
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl text-red-600 mb-4">خطأ في التطبيق</h1>
        <p className="text-gray-600">يرجى إعادة تحميل الصفحة</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          إعادة تحميل
        </button>
      </div>
    );
  }
};

// إضافة class للـ document لمنع FOUC
document.documentElement.classList.add('js');
document.documentElement.classList.remove('no-js');

// منع الوميض أثناء التحميل
document.documentElement.style.visibility = 'visible';
document.body.style.visibility = 'visible';

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);

  // تفعيل نظام تنظيف النصوص التلقائي
  setupAutoTextCleaning();
  console.log('✅ Auto text cleaning system activated');

  // تم تعطيل Service Worker مؤقتاً لحل مشكلة إعادة التحميل
  // registerServiceWorker();
  // initializePWA();
  console.log('🚫 Service Worker disabled temporarily');
  console.log('✅ Anti-flicker measures applied');
}
