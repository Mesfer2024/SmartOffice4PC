import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { FavoritesProvider } from "./contexts/FavoritesContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./utils/instant-encoding-fix";
import { ModernLayoutUpdated } from "./components/ModernLayoutUpdated";
import { ChatBot } from "./components/ChatBot";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./global.css";
import "./styles/typography-override.css";
import "./styles/modern-navigation.css";
import "./styles/balanced-anti-flicker.css";
import "./styles/layout-fix.css";

const queryClient = new QueryClient();

// Import all pages
import Homepage from "./pages/Homepage";
import Dashboard from "./pages/Dashboard";
import Translation from "./pages/Translation";


import AnalyticsUpdated from "./pages/AnalyticsUpdated";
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
import UserManagementUpdated from "./pages/UserManagementUpdated";
import Reports from "./pages/Reports";
import Support from "./pages/Support";
import ProfileSettings from "./pages/ProfileSettings";
import SecurityPrivacy from "./pages/SecurityPrivacy";
import InterfaceCustomization from "./pages/InterfaceCustomization";
import FAQ from "./pages/FAQ";
import UserGuide from "./pages/UserGuide";
import DigitalAssistant from "./pages/DigitalAssistant";
import UnifiedDigitalAssistant from "./pages/UnifiedDigitalAssistant";
import HRAssistant from "./pages/HRAssistant";
import CybersecurityAssistant from "./pages/CybersecurityAssistant";
import RegulationsAssistant from "./pages/RegulationsAssistant";
import TechSupportAssistant from "./pages/TechSupportAssistant";
import StrategicPlanningAssistant from "./pages/StrategicPlanningAssistant";
import MyStatistics from "./pages/MyStatistics";
import SettingsUpdated from "./pages/SettingsUpdated";
import TranslationRequirementsReport from "./pages/TranslationRequirementsReport";
import ProfessionalThemeDemo from "./pages/ProfessionalThemeDemo";
import TypographyDemo from "./pages/TypographyDemo";
import InstantTest from "./pages/InstantTest";
import ProfessionalLogin from "./pages/ProfessionalLogin";
import ActivityLogs from "./pages/ActivityLogs";
import NotFound from "./pages/NotFound";

// Development app with original MainLayout and all functionality
export const DevApp: React.FC = () => {
  console.log('🚀 DevApp rendering with original MainLayout');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <Toaster />
          <Sonner />
          <div className="main-app layout-container page-container theme-transition">
        <BrowserRouter>
          <AuthProvider>
            <FavoritesProvider>
            <LanguageProvider>
            <ModernLayoutUpdated>
              <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/homepage" element={<Homepage />} />
              <Route path="/my-statistics" element={<MyStatistics />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/translation" element={<Translation />} />


              <Route path="/analytics" element={<AnalyticsUpdated />} />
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
              <Route path="/user-management" element={<UserManagementUpdated />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/support" element={<Support />} />
              <Route path="/settings" element={<SettingsUpdated />} />
              <Route path="/profile-settings" element={<ProfileSettings />} />
              <Route path="/security-privacy" element={<SecurityPrivacy />} />
              <Route path="/interface-customization" element={<InterfaceCustomization />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/user-guide" element={<UserGuide />} />
              <Route path="/digital-assistant" element={<UnifiedDigitalAssistant />} />
              <Route path="/digital-assistant/hr" element={<HRAssistant />} />
              <Route path="/digital-assistant/cybersecurity" element={<CybersecurityAssistant />} />
              <Route path="/digital-assistant/regulations" element={<RegulationsAssistant />} />
              <Route path="/digital-assistant/tech-support" element={<TechSupportAssistant />} />
              <Route path="/digital-assistant/strategic-planning" element={<StrategicPlanningAssistant />} />
              <Route path="/requirements-report" element={<TranslationRequirementsReport />} />
              <Route path="/professional-theme-demo" element={<ProfessionalThemeDemo />} />
              <Route path="/typography-demo" element={<TypographyDemo />} />
              <Route path="/instant-test" element={<InstantTest />} />
              <Route path="/login" element={<ProfessionalLogin />} />
              <Route path="/activity-logs" element={<ActivityLogs />} />
              <Route path="/test-report" element={<div style={{ padding: '20px', direction: 'rtl' }}>
                <h1>تجربة المسار</h1>
                <p>هذا مسار تجريبي للتأكد من عمل الروتر</p>
              </div>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ChatBot />
          </ModernLayoutUpdated>
            </LanguageProvider>
          </FavoritesProvider>
          </AuthProvider>
        </BrowserRouter>
          </div>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};
