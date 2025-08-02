import React, { useState, useEffect } from 'react';
import {
  Settings, Brain, Sparkles, CheckCircle, Info, Save, X,
  Bot, Zap, Globe, HardDrive, Cloud, Star, Wrench,
  AlertCircle, ChevronDown, ChevronRight, ShieldCheck,
  Users, MessageSquare, Languages, Headphones, FileText,
  Cpu, Database, Network, Key
} from 'lucide-react';

interface ServiceLLMSettingsProps {
  serviceName: string;
  serviceType: 'content-generation' | 'translation' | 'speech-to-text' | 'grammar-check' | 'summarization' | 'general';
  isOpen: boolean;
  onClose: () => void;
  onSave: (settings: LLMSettings) => void;
  currentSettings?: LLMSettings;
}

export interface LLMSettings {
  primaryModel: 'hybrid' | 'allam-only' | 'global-only';
  auxiliaryModels: {
    allamLocalReview: boolean;
    globalCreativity: boolean;
    dialectRecognition: boolean;
    technicalTerms: boolean;
    domainSpecific: boolean;
    multiLanguage: boolean;
  };
  advancedOptions: {
    responseSpeed: 'fast' | 'balanced' | 'accurate';
    confidenceThreshold: number;
    contextAwareness: boolean;
    adaptiveLearning: boolean;
  };
}

const defaultSettings: LLMSettings = {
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

export default function ServiceLLMSettings({
  serviceName,
  serviceType,
  isOpen,
  onClose,
  onSave,
  currentSettings = defaultSettings
}: ServiceLLMSettingsProps) {
  const [settings, setSettings] = useState<LLMSettings>(currentSettings);
  const [activeSection, setActiveSection] = useState<'primary' | 'auxiliary' | 'advanced'>('primary');
  const [hasChanges, setHasChanges] = useState(false);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  useEffect(() => {
    setSettings(currentSettings);
  }, [currentSettings]);

  const handleSettingChange = (section: keyof LLMSettings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(settings);
    setHasChanges(false);
  };

  const getServiceSpecificOptions = () => {
    const baseOptions = {
      allamLocalReview: {
        title: 'تضمين عَلّام للتدقيق اللغوي المحلي',
        description: 'مراجعة المحتوى بواسطة عَلّام لضمان التوافق اللغوي والنحوي مع العربية السعودية',
        icon: ShieldCheck,
        gradient: 'from-blue-500 to-green-500'
      },
      globalCreativity: {
        title: 'تضمين نماذج عالمية لتحسين الإبداع',
        description: 'السماح للنماذج العالمية بتقديم اقتراحات إبداعية لتحسين الصياغة',
        icon: Sparkles,
        gradient: 'from-purple-500 to-pink-500'
      }
    };

    const serviceSpecific = {
      'speech-to-text': {
        dialectRecognition: {
          title: 'تفعيل نماذج اللهجات الإقليمية',
          description: 'التعرف على اللهجات المختلفة ضمن اللغة العربية (النجدية، الحجازية، إلخ)',
          icon: Headphones,
          gradient: 'from-orange-500 to-red-500'
        }
      },
      'translation': {
        technicalTerms: {
          title: 'تفعيل نماذج الترجمة المتخصصة',
          description: 'استخدام نماذج مدربة على المصطلحات الفنية (قانونية، طبية، هندسية)',
          icon: Languages,
          gradient: 'from-cyan-500 to-blue-500'
        },
        multiLanguage: {
          title: 'دعم الترجمة متعددة اللغات',
          description: 'تفعيل إمكانيات الترجمة لأكثر من 50 لغة عالمية',
          icon: Globe,
          gradient: 'from-green-500 to-teal-500'
        }
      },
      'content-generation': {
        domainSpecific: {
          title: 'تخصص المجال',
          description: 'تحسين المحتوى للمجالات المتخصصة (أكاديمي، تجاري، حكومي)',
          icon: FileText,
          gradient: 'from-indigo-500 to-purple-500'
        }
      }
    };

    return {
      ...baseOptions,
      ...serviceSpecific[serviceType] || {}
    };
  };

  const primaryModelOptions = [
    {
      value: 'hybrid',
      title: 'تحديد تلقائي (الذكاء الهجين)',
      description: 'يتيح للنظام اختيار النموذج الأمثل تلقائيًا بناءً على نوع المهمة، مع إعطاء الأولوية لـ "عَلّام" للمعلومات ذات السياق السعودي',
      icon: Brain,
      badge: 'موصى به',
      gradient: 'from-violet-500 to-blue-500'
    },
    {
      value: 'allam-only',
      title: 'عَلّام فقط',
      description: 'يركز على استخدام نموذج "عَلّام" وحده. مثالي للمحتوى الذي يتطلب دقة عالية وتوافقًا مع السياق السعودي',
      icon: HardDrive,
      badge: 'محلي',
      gradient: 'from-blue-500 to-green-500'
    },
    {
      value: 'global-only',
      title: 'نماذج عالمية فقط',
      description: 'يعتمد بشكل أساسي على النماذج اللغوية العالمية. مناسب للإبداع اللغوي والمعرفة العامة',
      icon: Cloud,
      badge: 'عالمي',
      gradient: 'from-gray-500 to-blue-500'
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Settings className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">إعدادات النماذج اللغوية</h2>
                <p className="text-white/90 mt-1">تخصيص النماذج لـ {serviceName}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Service Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-blue-300" />
                <span className="font-medium">النموذج النشط</span>
              </div>
              <p className="text-lg font-bold mt-1">
                {settings.primaryModel === 'hybrid' ? 'هجين ذكي' : 
                 settings.primaryModel === 'allam-only' ? 'عَلّام' : 'عالمي'}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Network className="h-5 w-5 text-green-300" />
                <span className="font-medium">النماذج المساعدة</span>
              </div>
              <p className="text-lg font-bold mt-1">
                {Object.values(settings.auxiliaryModels).filter(Boolean).length}
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-300" />
                <span className="font-medium">سرعة الاستجاب��</span>
              </div>
              <p className="text-lg font-bold mt-1">
                {settings.advancedOptions.responseSpeed === 'fast' ? 'سريع' :
                 settings.advancedOptions.responseSpeed === 'balanced' ? 'متوازن' : 'دقيق'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 bg-gray-50">
          <nav className="flex">
            {[
              { id: 'primary', title: 'النموذج الأساسي', icon: Brain },
              { id: 'auxiliary', title: 'النماذج المساعدة', icon: Users },
              { id: 'advanced', title: 'إعدادات متقدمة', icon: Wrench }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeSection === tab.id
                    ? 'border-violet-500 text-violet-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.title}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[calc(95vh-280px)] overflow-y-auto">
          {/* Primary Model Selection */}
          {activeSection === 'primary' && (
            <div className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">اختيار النموذج الأساسي</h3>
                <p className="text-gray-600">حدد النموذج الرئيسي الذي سيتم الاعتماد عليه في معالجة المهام</p>
              </div>

              <div className="space-y-4">
                {primaryModelOptions.map((option) => (
                  <div key={option.value} className="relative">
                    <label className="block cursor-pointer">
                      <div className={`border-2 rounded-xl p-6 transition-all duration-200 ${
                        settings.primaryModel === option.value
                          ? 'border-violet-500 bg-violet-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}>
                        <div className="flex items-start gap-4">
                          <input
                            type="radio"
                            name="primaryModel"
                            value={option.value}
                            checked={settings.primaryModel === option.value}
                            onChange={(e) => handleSettingChange('primaryModel', '', e.target.value)}
                            className="mt-1 h-5 w-5 text-violet-600 focus:ring-violet-500"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`p-2 rounded-lg bg-gradient-to-r ${option.gradient}`}>
                                <option.icon className="h-5 w-5 text-white" />
                              </div>
                              <h4 className="text-lg font-semibold text-gray-900">{option.title}</h4>
                              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                                option.badge === 'موصى به' ? 'bg-violet-100 text-violet-700' :
                                option.badge === 'محلي' ? 'bg-blue-100 text-blue-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {option.badge}
                              </span>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">{option.description}</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Auxiliary Models */}
          {activeSection === 'auxiliary' && (
            <div className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">النماذج المساعدة والداعمة</h3>
                <p className="text-gray-600">تفعيل نماذج إضافية لتحسين جودة ودقة النتائج</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(getServiceSpecificOptions()).map(([key, option]) => (
                  <div key={key} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.auxiliaryModels[key as keyof typeof settings.auxiliaryModels]}
                            onChange={(e) => handleSettingChange('auxiliaryModels', key, e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                        </label>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`p-1.5 rounded-lg bg-gradient-to-r ${option.gradient}`}>
                            <option.icon className="h-4 w-4 text-white" />
                          </div>
                          <h4 className="font-semibold text-gray-900">{option.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Advanced Options */}
          {activeSection === 'advanced' && (
            <div className="space-y-6">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">الإعدادات المتقدمة</h3>
                <p className="text-gray-600">تخصيص سلوك النماذج والاستجابة حسب احتياجاتك</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Response Speed */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    سرعة الاستجابة
                  </h4>
                  <div className="space-y-3">
                    {[
                      { value: 'fast', title: 'سريع', desc: 'استجابة فورية مع دقة جيدة' },
                      { value: 'balanced', title: 'متوازن', desc: 'توازن بين السرعة والدقة' },
                      { value: 'accurate', title: 'دقيق', desc: 'أقصى دقة مع وقت أطول' }
                    ].map((speed) => (
                      <label key={speed.value} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="responseSpeed"
                          value={speed.value}
                          checked={settings.advancedOptions.responseSpeed === speed.value}
                          onChange={(e) => handleSettingChange('advancedOptions', 'responseSpeed', e.target.value)}
                          className="h-4 w-4 text-violet-600 focus:ring-violet-500"
                        />
                        <div>
                          <span className="font-medium text-gray-900">{speed.title}</span>
                          <p className="text-sm text-gray-600">{speed.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Confidence Threshold */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-500" />
                    عتبة الثقة
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        مستوى الثقة المطلوب: {Math.round(settings.advancedOptions.confidenceThreshold * 100)}%
                      </label>
                      <input
                        type="range"
                        min="0.5"
                        max="1"
                        step="0.05"
                        value={settings.advancedOptions.confidenceThreshold}
                        onChange={(e) => handleSettingChange('advancedOptions', 'confidenceThreshold', parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>أقل دقة</span>
                        <span>أعلى دقة</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Context Awareness */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-green-500" />
                        الوعي السياقي
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">تذكر السياق السابق في المحادثة</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.advancedOptions.contextAwareness}
                        onChange={(e) => handleSettingChange('advancedOptions', 'contextAwareness', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                    </label>
                  </div>
                </div>

                {/* Adaptive Learning */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                        <Star className="h-5 w-5 text-purple-500" />
                        التعلم التكيفي
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">تحسين الأداء بناءً على تفاعلك</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.advancedOptions.adaptiveLearning}
                        onChange={(e) => handleSettingChange('advancedOptions', 'adaptiveLearning', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {hasChanges && (
                <div className="flex items-center gap-2 text-amber-600">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">لديك تغييرات غير محفوظة</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                إلغاء
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges}
                className={`px-6 py-2 rounded-lg transition-colors font-medium ${
                  hasChanges
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-700 hover:to-blue-700 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Save className="h-4 w-4 ml-2 inline" />
                حفظ الإعدادات
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
