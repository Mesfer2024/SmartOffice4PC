import React, { useState, useEffect } from 'react';
import { ModernHeaderUpdated } from './ModernHeaderUpdated';
import { ProfessionalSidebarUpdated } from './ProfessionalSidebarUpdated';
import { FunctionalVerificationPanel } from './FunctionalVerificationPanel';
import '../styles/professional-sidebar.css';

interface ModernLayoutUpdatedProps {
  children: React.ReactNode;
}

export const ModernLayoutUpdated: React.FC<ModernLayoutUpdatedProps> = ({ children }) => {
  console.log('🎯 ModernLayoutUpdated with Tabbed Sidebar loaded successfully! - ' + new Date().toISOString());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showVerificationPanel, setShowVerificationPanel] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-bg-primary theme-transition text-primary" dir="auto">
      
      {/* Modern Header Updated */}
      <ModernHeaderUpdated 
        onMenuToggle={toggleSidebar}
        sidebarCollapsed={sidebarCollapsed}
      />

      {/* Professional Sidebar Updated */}
      <ProfessionalSidebarUpdated
        isCollapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
      />

      {/* Main Content Area */}
      <main className={`
        pt-16
        ${sidebarCollapsed ? 'mr-16' : 'mr-80'}
        ${isMobile ? '!mr-0' : ''}
        min-h-[calc(100vh-4rem)]
        bg-bg-secondary theme-transition font-arabic text-arabic
      `}>
        
        {/* Content Container */}
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>


      </main>

      {/* Mobile Sidebar Overlay */}
      {isMobile && !sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-20"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* Functional Verification Panel */}
      <FunctionalVerificationPanel
        isVisible={showVerificationPanel}
        onToggle={() => setShowVerificationPanel(!showVerificationPanel)}
      />

      {/* Global Styles */}
      <style jsx="true" global="true">{`
        /* تم تعطيل الـ transitions للمنع الوميض */
        /* * {
          transition-property: color, background-color, border-color, transform, opacity;
          transition-duration: 200ms;
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        } */

        /* Custom scrollbar for modern look */
        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.5);
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.8);
        }

        /* Improved focus states for accessibility */
        button:focus-visible,
        input:focus-visible,
        a:focus-visible {
          outline: 2px solid rgb(59, 130, 246);
          outline-offset: 2px;
        }

        /* Smooth font rendering */
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }

        /* Modern backdrop blur support */
        @supports (backdrop-filter: blur(12px)) {
          .backdrop-blur-xl {
            backdrop-filter: blur(12px);
          }
        }

        /* Enhanced shadows */
        .shadow-modern {
          box-shadow: 
            0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06),
            0 0 0 1px rgba(0, 0, 0, 0.05);
        }

        .shadow-modern-lg {
          box-shadow: 
            0 20px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04),
            0 0 0 1px rgba(0, 0, 0, 0.05);
        }

        /* Animation for loading states */
        @keyframes gentle-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }

        .animate-gentle-pulse {
          animation: gentle-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Modern gradient text */
        .gradient-text {
          background: linear-gradient(135deg, #059669, #2563eb, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Enhanced hover states */
        .hover-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </div>
  );
};
