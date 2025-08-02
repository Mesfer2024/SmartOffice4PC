import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useActivityTracker } from '../hooks/useActivityTracker';
import { ModernLayoutUpdated } from './ModernLayoutUpdated';
import ProtectedRoute from './ProtectedRoute';

// Import all pages
import Homepage from "../pages/Homepage";
import Dashboard from "../pages/Dashboard";
import Translation from "../pages/Translation";
import AnalyticsUpdated from "../pages/AnalyticsUpdated";
import SpeechToText from "../pages/SpeechToText";
import Summarization from "../pages/Summarization";
import ServiceEvaluation from "../pages/ServiceEvaluation";
import OCR from "../pages/OCR";
import GrammarCheck from "../pages/GrammarCheck";
import ContentGeneration from "../pages/ContentGeneration";
import PresentationCreator from "../pages/PresentationCreator";
import MeetingManagement from "../pages/MeetingManagement";
import CommitteeManagement from "../pages/CommitteeManagement";
import SmartClassification from "../pages/SmartClassification";
import EntityRecognition from "../pages/EntityRecognition";
import UserManagementUpdated from "../pages/UserManagementUpdated";
import Reports from "../pages/Reports";
import Support from "../pages/Support";
import ProfileSettings from "../pages/ProfileSettings";
import SecurityPrivacy from "../pages/SecurityPrivacy";
import InterfaceCustomization from "../pages/InterfaceCustomization";
import FAQ from "../pages/FAQ";
import UserGuide from "../pages/UserGuide";
import UnifiedDigitalAssistant from "../pages/UnifiedDigitalAssistant";
import HRAssistant from "../pages/HRAssistant";
import CybersecurityAssistant from "../pages/CybersecurityAssistant";
import RegulationsAssistant from "../pages/RegulationsAssistant";
import TechSupportAssistant from "../pages/TechSupportAssistant";
import StrategicPlanningAssistant from "../pages/StrategicPlanningAssistant";
import TranslationRequirementsReport from "../pages/TranslationRequirementsReport";
import MyStatistics from "../pages/MyStatistics";
import SettingsUpdated from "../pages/SettingsUpdated";
import ProfessionalThemeDemo from "../pages/ProfessionalThemeDemo";
import TypographyDemo from "../pages/TypographyDemo";
import InstantTest from "../pages/InstantTest";
import ProfessionalLogin from "../pages/ProfessionalLogin";
import ActivityLogs from "../pages/ActivityLogs";
import SystemAdmin from "../pages/SystemAdmin";
import FunctionalVerificationReport from "../pages/FunctionalVerificationReport";
import NotFound from "../pages/NotFound";

const AuthenticatedApp: React.FC = () => {
  const { isAuthenticated, isLoading, user, logActivity } = useAuth();
  const { trackServiceUsage } = useActivityTracker();

  // تسجيل بداية الجلسة
  useEffect(() => {
    if (isAuthenticated && user) {
      logActivity(
        'session_start',
        'بداية جلسة العمل',
        {
          userAgent: navigator.userAgent,
          screenResolution: `${screen.width}x${screen.height}`,
          timestamp: new Date().toISOString()
        }
      );
    }
  }, [isAuthenticated, user, logActivity]);

  // تسجيل نهاية الجلسة عند إغلاق المتصفح
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (isAuthenticated) {
        logActivity(
          'session_end',
          'نهاية جلسة الع��ل',
          {
            timestamp: new Date().toISOString()
          }
        );
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isAuthenticated, logActivity]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">جاري تحميل النظام...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* صفحة تسجيل الدخول */}
        <Route path="/login" element={<ProfessionalLogin />} />
        
        {/* المسارات المحمية */}
        <Route path="/*" element={
          <ProtectedRoute>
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
                <Route path="/user-management" element={
                  <ProtectedRoute allowedRoles={['Admin']}>
                    <UserManagementUpdated />
                  </ProtectedRoute>
                } />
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
                <Route path="/activity-logs" element={<ActivityLogs />} />
                <Route path="/system-admin" element={
                  <ProtectedRoute allowedRoles={['Admin']}>
                    <SystemAdmin />
                  </ProtectedRoute>
                } />
                <Route path="/functional-verification" element={
                  <ProtectedRoute allowedRoles={['Admin']}>
                    <FunctionalVerificationReport />
                  </ProtectedRoute>
                } />

                {/* صفحات العرض والتجريب */}
                <Route path="/professional-theme-demo" element={<ProfessionalThemeDemo />} />
                <Route path="/typography-demo" element={<TypographyDemo />} />
                <Route path="/instant-test" element={<InstantTest />} />
                
                <Route path="/test-report" element={
                  <div style={{ padding: '20px', direction: 'rtl' }}>
                    <h1>تجربة المسار</h1>
                    <p>هذا مسار تجريبي للتأكد من عمل الروتر</p>
                  </div>
                } />
                
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ModernLayoutUpdated>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default AuthenticatedApp;
