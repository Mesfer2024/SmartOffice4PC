import { useState, useEffect } from 'react';
import { LLMSettings } from '@/components/ServiceLLMSettings';

// إعدادات افتراضية مخصصة لكل خدمة
const getDefaultSettingsForService = (serviceType: string): LLMSettings => {
  const baseSettings: LLMSettings = {
    primaryModel: 'hybrid',
    auxiliaryModels: {
      allamLocalReview: true,
      globalCreativity: false,
      dialectRecognition: false,
      technicalTerms: false,
      domainSpecific: false,
      multiLanguage: false,
    },
    advancedOptions: {
      responseSpeed: 'balanced',
      confidenceThreshold: 0.8,
      contextAwareness: true,
      adaptiveLearning: true,
    }
  };

  // تخصيص الإعدادات حسب نوع الخدمة
  switch (serviceType) {
    case 'translation':
      return {
        ...baseSettings,
        auxiliaryModels: {
          ...baseSettings.auxiliaryModels,
          dialectRecognition: true,
          technicalTerms: true,
          multiLanguage: true,
        },
        advancedOptions: {
          ...baseSettings.advancedOptions,
          confidenceThreshold: 0.85,
        }
      };

    case 'speech-to-text':
      return {
        ...baseSettings,
        auxiliaryModels: {
          ...baseSettings.auxiliaryModels,
          dialectRecognition: true,
        }
      };

    case 'content-generation':
      return {
        ...baseSettings,
        auxiliaryModels: {
          ...baseSettings.auxiliaryModels,
          globalCreativity: true,
          domainSpecific: true,
        }
      };

    case 'grammar-check':
      return {
        ...baseSettings,
        auxiliaryModels: {
          ...baseSettings.auxiliaryModels,
          technicalTerms: true,
        },
        advancedOptions: {
          ...baseSettings.advancedOptions,
          confidenceThreshold: 0.9,
        }
      };

    case 'summarization':
      return {
        ...baseSettings,
        auxiliaryModels: {
          ...baseSettings.auxiliaryModels,
          domainSpecific: true,
        }
      };

    default:
      return baseSettings;
  }
};

interface UseServiceLLMSettingsReturn {
  llmSettings: LLMSettings;
  showLLMSettings: boolean;
  setShowLLMSettings: (show: boolean) => void;
  handleLLMSettingsSave: (settings: LLMSettings) => void;
  resetToDefaults: () => void;
}

export const useServiceLLMSettings = (
  serviceName: string,
  serviceType: string
): UseServiceLLMSettingsReturn => {
  const storageKey = `${serviceName}_LLMSettings`;
  
  // تحميل الإعدادات المحفوظة أو استخدام الافتراضية
  const [llmSettings, setLLMSettings] = useState<LLMSettings>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsedSettings = JSON.parse(saved);
        // دمج الإعدادات المحفوظة مع الافتراضية للتأكد من وجود جميع الخصائص
        return {
          ...getDefaultSettingsForService(serviceType),
          ...parsedSettings
        };
      }
    } catch (error) {
      console.warn(`Failed to load LLM settings for ${serviceName}:`, error);
    }
    return getDefaultSettingsForService(serviceType);
  });

  const [showLLMSettings, setShowLLMSettings] = useState(false);

  // حفظ الإعدادات عند تغييرها
  const handleLLMSettingsSave = (newSettings: LLMSettings) => {
    try {
      setLLMSettings(newSettings);
      localStorage.setItem(storageKey, JSON.stringify(newSettings));
      setShowLLMSettings(false);
      
      // إشعار بالنجاح
      const event = new CustomEvent('llm-settings-saved', {
        detail: { serviceName, settings: newSettings }
      });
      window.dispatchEvent(event);
      
    } catch (error) {
      console.error(`Failed to save LLM settings for ${serviceName}:`, error);
      // في حالة الخطأ، إظهار رسالة خطأ
      const event = new CustomEvent('llm-settings-error', {
        detail: { serviceName, error: error.message }
      });
      window.dispatchEvent(event);
    }
  };

  // إعادة تعيين للإعدادات الافتراضية
  const resetToDefaults = () => {
    const defaultSettings = getDefaultSettingsForService(serviceType);
    handleLLMSettingsSave(defaultSettings);
  };

  // مراقبة التغييرات على الإعدادات من خدمات أخرى
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === storageKey && e.newValue) {
        try {
          const newSettings = JSON.parse(e.newValue);
          setLLMSettings(newSettings);
        } catch (error) {
          console.warn('Failed to parse updated LLM settings:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [storageKey]);

  return {
    llmSettings,
    showLLMSettings,
    setShowLLMSettings,
    handleLLMSettingsSave,
    resetToDefaults
  };
};

// Hook للحصول على إعدادات النموذج النشط فقط (للاستخدام في API calls)
export const useActiveLLMModel = (serviceName: string, serviceType: string) => {
  const { llmSettings } = useServiceLLMSettings(serviceName, serviceType);
  
  return {
    primaryModel: llmSettings.primaryModel,
    activeFeatures: {
      allamLocalReview: llmSettings.auxiliaryModels.allamLocalReview,
      globalCreativity: llmSettings.auxiliaryModels.globalCreativity,
      dialectRecognition: llmSettings.auxiliaryModels.dialectRecognition,
      technicalTerms: llmSettings.auxiliaryModels.technicalTerms,
      domainSpecific: llmSettings.auxiliaryModels.domainSpecific,
      multiLanguage: llmSettings.auxiliaryModels.multiLanguage,
    },
    performance: {
      responseSpeed: llmSettings.advancedOptions.responseSpeed,
      confidenceThreshold: llmSettings.advancedOptions.confidenceThreshold,
      contextAwareness: llmSettings.advancedOptions.contextAwareness,
      adaptiveLearning: llmSettings.advancedOptions.adaptiveLearning,
    }
  };
};

export default useServiceLLMSettings;
