import React from 'react';
import { Brain, Sparkles } from 'lucide-react';
import ServiceLLMSettings from './ServiceLLMSettings';
import { useServiceLLMSettings } from '../hooks/useServiceLLMSettings';

interface LLMSettingsButtonProps {
  serviceName: string;
  serviceType: 'content-generation' | 'translation' | 'speech-to-text' | 'grammar-check' | 'summarization' | 'general';
  className?: string;
  variant?: 'default' | 'compact' | 'minimal';
  position?: 'standalone' | 'group';
}

export default function LLMSettingsButton({ 
  serviceName, 
  serviceType, 
  className = '',
  variant = 'default',
  position = 'standalone'
}: LLMSettingsButtonProps) {
  const {
    llmSettings,
    showLLMSettings,
    setShowLLMSettings,
    handleLLMSettingsSave
  } = useServiceLLMSettings(serviceName, serviceType);

  // تحديد نمط العرض حسب variant
  const getButtonStyles = () => {
    const baseClasses = "cursor-pointer transition-all duration-200 transform hover:scale-105";
    
    switch (variant) {
      case 'compact':
        return `${baseClasses} bg-gradient-to-r from-violet-500 to-purple-600 border border-violet-400 rounded-lg px-2 py-1 shadow-sm flex items-center gap-1 hover:from-violet-600 hover:to-purple-700`;
      
      case 'minimal':
        return `${baseClasses} p-2 rounded-lg hover:bg-violet-100 text-violet-600`;
      
      default:
        return `${baseClasses} bg-gradient-to-r from-violet-500 to-purple-600 border border-violet-400 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:from-violet-600 hover:to-purple-700`;
    }
  };

  const getButtonContent = () => {
    switch (variant) {
      case 'minimal':
        return (
          <Brain className="h-4 w-4" title="إعدادات النماذج اللغوية" />
        );
      
      case 'compact':
        return (
          <>
            <Brain className="h-3 w-3 text-white" />
            <span className="text-white text-xs font-medium">النماذج</span>
          </>
        );
      
      default:
        return (
          <>
            <Brain className="h-4 w-4 text-white" />
            <span className="text-white text-xs font-medium">النماذج اللغوية</span>
          </>
        );
    }
  };

  // إضافة مؤشر الحالة النشطة
  const isCustomized = React.useMemo(() => {
    // التحقق من وجود تخصيص في الإعدادات
    const hasAuxiliaryModels = Object.values(llmSettings.auxiliaryModels).some(Boolean);
    const isNonDefaultPrimary = llmSettings.primaryModel !== 'hybrid';
    const isNonDefaultSpeed = llmSettings.advancedOptions.responseSpeed !== 'balanced';
    
    return hasAuxiliaryModels || isNonDefaultPrimary || isNonDefaultSpeed;
  }, [llmSettings]);

  return (
    <>
      <div
        onClick={() => setShowLLMSettings(true)}
        className={`${getButtonStyles()} ${className} relative`}
        title="إعدادات النماذج اللغوية"
      >
        {getButtonContent()}
        
        {/* مؤشر التخصيص */}
        {isCustomized && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center">
            <Sparkles className="h-1.5 w-1.5 text-yellow-800" />
          </div>
        )}
      </div>

      {/* مودال الإعدادات */}
      <ServiceLLMSettings
        serviceName={serviceName}
        serviceType={serviceType}
        isOpen={showLLMSettings}
        onClose={() => setShowLLMSettings(false)}
        onSave={handleLLMSettingsSave}
        currentSettings={llmSettings}
      />
    </>
  );
}

// مكون سريع للاستخدام السهل
export const QuickLLMButton = ({ serviceName, serviceType }: {
  serviceName: string;
  serviceType: LLMSettingsButtonProps['serviceType'];
}) => (
  <LLMSettingsButton
    serviceName={serviceName}
    serviceType={serviceType}
    variant="compact"
    className="ml-2"
  />
);

// مكون أيقونة بسيطة
export const LLMIconButton = ({ serviceName, serviceType }: {
  serviceName: string;
  serviceType: LLMSettingsButtonProps['serviceType'];
}) => (
  <LLMSettingsButton
    serviceName={serviceName}
    serviceType={serviceType}
    variant="minimal"
  />
);
