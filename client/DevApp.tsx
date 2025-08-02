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
import AuthenticatedApp from "./components/AuthenticatedApp";

// Development app with original MainLayout and all functionality
export const DevApp: React.FC = () => {
  console.log('🚀 DevApp rendering with Authentication System');

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <LanguageProvider>
                <div className="main-app layout-container page-container theme-transition">
                  <Toaster />
                  <Sonner />
                  <AuthenticatedApp />
                  <ChatBot />
                </div>
              </LanguageProvider>
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};
