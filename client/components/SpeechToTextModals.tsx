import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  X, Settings, BookOpen, Share2, Copy, Clock, Users, 
  Download, Filter, Eye, Brain, Wand2, FileText,
  Star, History, Trash2, CheckCircle, AlertCircle, Info
} from "lucide-react";

// Enhanced interfaces
interface EnhancedTranscriptionSettings {
  language: string;
  dialect: string;
  autoDetectLanguage: boolean;
  autoDetectDialect: boolean;
  speakerDiarization: boolean;
  speakerCount: string;
  includeTimestamps: boolean;
  includeConfidence: boolean;
  detectEmotions: boolean;
  profanityFilter: boolean;
  punctuationMode: 'auto' | 'manual' | 'off';
  customVocabulary: string[];
  aiModel: 'fast' | 'accurate' | 'balanced';
  textFormatting: {
    addPunctuation: boolean;
    divideParagraphs: boolean;
    capitalizeNames: boolean;
    formatNumbers: boolean;
  };
}

interface ConversionHistoryItem {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  timestamp: Date;
  status: 'pending' | 'processing' | 'completed' | 'error';
  duration?: number;
  language: string;
  confidence: number;
  textLength: number;
  originalText?: string;
  settings: EnhancedTranscriptionSettings;
}

interface UserPreferences {
  defaultLanguage: string;
  defaultAIModel: 'fast' | 'accurate' | 'balanced';
  autoSave: boolean;
  defaultExportFormat: string;
  emailNotifications: boolean;
  customVocabulary: string[];
  favoriteSettings: EnhancedTranscriptionSettings;
}

interface ExportSettings {
  format: string;
  includeTimestamps: boolean;
  includeSpeakers: boolean;
  includeConfidence: boolean;
  wordTimestamps: boolean;
  customFormatting: boolean;
}

interface SpeechToTextModalsProps {
  // Settings Modal
  showSettingsModal: boolean;
  setShowSettingsModal: (show: boolean) => void;
  transcriptionSettings: EnhancedTranscriptionSettings;
  setTranscriptionSettings: (settings: EnhancedTranscriptionSettings) => void;
  userPreferences: UserPreferences;
  setUserPreferences: (prefs: UserPreferences) => void;
  exportSettings: ExportSettings;
  setExportSettings: (settings: ExportSettings) => void;
  
  // Vocabulary Modal
  showVocabularyModal: boolean;
  setShowVocabularyModal: (show: boolean) => void;
  
  // Share Modal
  showShareModal: boolean;
  setShowShareModal: (show: boolean) => void;
  
  // History Modal
  showHistory: boolean;
  setShowHistory: (show: boolean) => void;
  conversionHistory: ConversionHistoryItem[];
  historyFilter: 'all' | 'pending' | 'processing' | 'completed' | 'error';
  setHistoryFilter: (filter: 'all' | 'pending' | 'processing' | 'completed' | 'error') => void;
  
  // Current text for sharing/export
  currentText: string;
  
  // Callback functions
  onSaveSettings: () => void;
  onExportText: (format: string) => void;
  onShareText: (method: string) => void;
  onDeleteHistoryItem: (id: string) => void;
  onRestoreFromHistory: (item: ConversionHistoryItem) => void;
}

export const SpeechToTextModals: React.FC<SpeechToTextModalsProps> = ({
  showSettingsModal,
  setShowSettingsModal,
  transcriptionSettings,
  setTranscriptionSettings,
  userPreferences,
  setUserPreferences,
  exportSettings,
  setExportSettings,
  showVocabularyModal,
  setShowVocabularyModal,
  showShareModal,
  setShowShareModal,
  showHistory,
  setShowHistory,
  conversionHistory,
  historyFilter,
  setHistoryFilter,
  currentText,
  onSaveSettings,
  onExportText,
  onShareText,
  onDeleteHistoryItem,
  onRestoreFromHistory
}) => {
  const [newVocabularyWord, setNewVocabularyWord] = useState('');

  // Add word to custom vocabulary
  const addVocabularyWord = () => {
    if (newVocabularyWord.trim() && !transcriptionSettings.customVocabulary.includes(newVocabularyWord.trim())) {
      setTranscriptionSettings({
        ...transcriptionSettings,
        customVocabulary: [...transcriptionSettings.customVocabulary, newVocabularyWord.trim()]
      });
      setNewVocabularyWord('');
    }
  };

  // Remove word from custom vocabulary
  const removeVocabularyWord = (word: string) => {
    setTranscriptionSettings({
      ...transcriptionSettings,
      customVocabulary: transcriptionSettings.customVocabulary.filter(w => w !== word)
    });
  };

  // Filter history based on current filter
  const filteredHistory = conversionHistory.filter(item => 
    historyFilter === 'all' || item.status === historyFilter
  );

  // Get status color and icon
  const getStatusDisplay = (status: string) => {
    switch (status) {
      case 'completed':
        return { color: 'text-green-600', icon: CheckCircle, bg: 'bg-green-50' };
      case 'processing':
        return { color: 'text-blue-600', icon: Clock, bg: 'bg-blue-50' };
      case 'error':
        return { color: 'text-red-600', icon: AlertCircle, bg: 'bg-red-50' };
      default:
        return { color: 'text-gray-600', icon: Info, bg: 'bg-gray-50' };
    }
  };

  return (
    <>
      {/* Professional Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <Card className="max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl border-0">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <Settings className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">إعدادات التحويل المتقدمة</h2>
                    <p className="text-blue-100 text-sm">تخصيص تجربة التحويل حسب احتياجاتك</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowSettingsModal(false)}
                  className="text-white hover:bg-white/20 rounded-lg"
                >
                  <X className="h-5 w-5" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 max-h-[70vh] overflow-y-auto">
              <Tabs defaultValue="general" className="w-full">
                <TabsList className="w-full h-auto bg-gray-50 p-2 rounded-none border-b">
                  <div className="grid w-full grid-cols-4 gap-1">
                    <TabsTrigger
                      value="general"
                      className="flex flex-col items-center gap-2 p-4 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <Settings className="h-5 w-5" />
                      <span className="text-sm font-medium">الإعدادات العامة</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="ai"
                      className="flex flex-col items-center gap-2 p-4 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <Brain className="h-5 w-5" />
                      <span className="text-sm font-medium">الذكاء الاصطناعي</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="format"
                      className="flex flex-col items-center gap-2 p-4 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <FileText className="h-5 w-5" />
                      <span className="text-sm font-medium">تنسيق النص</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="export"
                      className="flex flex-col items-center gap-2 p-4 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      <Download className="h-5 w-5" />
                      <span className="text-sm font-medium">خيارات التصدير</span>
                    </TabsTrigger>
                  </div>
                </TabsList>

                <TabsContent value="general" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Language Settings Card */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm">🌐</span>
                        </div>
                        <h3 className="font-semibold text-blue-800">إعدادات اللغة</h3>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700 mb-2 block">اللغة الافتراضية</Label>
                          <Select
                            value={transcriptionSettings.language}
                            onValueChange={(value) => setTranscriptionSettings({...transcriptionSettings, language: value})}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="اختر اللغة" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">🌍 كشف تلقائي</SelectItem>
                              <SelectItem value="ar">🇸🇦 العربية</SelectItem>
                              <SelectItem value="en">🇺🇸 الإنجليزية</SelectItem>
                              <SelectItem value="fr">🇫🇷 ��لفرنسية</SelectItem>
                              <SelectItem value="es">🇪🇸 الإسبانية</SelectItem>
                              <SelectItem value="de">🇩🇪 الألمانية</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="auto-detect-lang"
                            checked={transcriptionSettings.autoDetectLanguage}
                            onCheckedChange={(checked) =>
                              setTranscriptionSettings({
                                ...transcriptionSettings,
                                autoDetectLanguage: checked as boolean
                              })
                            }
                          />
                          <Label htmlFor="auto-detect-lang" className="text-sm">تفعيل الكشف التلقائي للغة</Label>
                        </div>
                      </div>
                    </div>

                    {/* AI Model Settings Card */}
                    <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                          <Brain className="w-4 h-4 text-white" />
                        </div>
                        <h3 className="font-semibold text-purple-800">نموذج الذكاء الاصطناعي</h3>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700 mb-2 block">اختر النموذج المناسب</Label>
                          <Select
                            value={transcriptionSettings.aiModel}
                            onValueChange={(value: 'fast' | 'balanced' | 'accurate') =>
                              setTranscriptionSettings({...transcriptionSettings, aiModel: value})
                            }
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fast">
                                <div className="flex items-center gap-2">
                                  <span>⚡</span>
                                  <div>
                                    <div className="font-medium">سريع</div>
                                    <div className="text-xs text-gray-500">دقة 88% - معالجة سريعة</div>
                                  </div>
                                </div>
                              </SelectItem>
                              <SelectItem value="balanced">
                                <div className="flex items-center gap-2">
                                  <span>⚖️</span>
                                  <div>
                                    <div className="font-medium">متوازن</div>
                                    <div className="text-xs text-gray-500">دقة 94% - الخيار الأمثل</div>
                                  </div>
                                </div>
                              </SelectItem>
                              <SelectItem value="accurate">
                                <div className="flex items-center gap-2">
                                  <span>🎯</span>
                                  <div>
                                    <div className="font-medium">دقيق</div>
                                    <div className="text-xs text-gray-500">دقة 96% - أعلى جودة</div>
                                  </div>
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Options */}
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <span>⚙️</span>
                      خيارات إضافية
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="speaker-diarization"
                          checked={transcriptionSettings.speakerDiarization}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              speakerDiarization: checked as boolean
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="speaker-diarization" className="font-medium">تم��يز المتحدثين</Label>
                          <p className="text-xs text-gray-500">فصل وتحديد الأصوات المختلفة</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="timestamps"
                          checked={transcriptionSettings.includeTimestamps}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              includeTimestamps: checked as boolean
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="timestamps" className="font-medium">الطوابع الزمنية</Label>
                          <p className="text-xs text-gray-500">إضافة أوقات النطق للنص</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="confidence-scores"
                          checked={transcriptionSettings.includeConfidence}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              includeConfidence: checked as boolean
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="confidence-scores" className="font-medium">مستوى الثقة</Label>
                          <p className="text-xs text-gray-500">عرض نسبة دقة التحويل</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="ai" className="p-6 space-y-6">
                  {/* Profanity Filter Section */}
                  <div className="bg-red-50 rounded-xl p-4 border border-red-200">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm">🚫</span>
                      </div>
                      <h3 className="font-semibold text-red-800">تصفية المحتوى</h3>
                    </div>
                    <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                      <Checkbox
                        id="profanity-filter"
                        checked={transcriptionSettings.profanityFilter}
                        onCheckedChange={(checked) =>
                          setTranscriptionSettings({
                            ...transcriptionSettings,
                            profanityFilter: checked as boolean
                          })
                        }
                      />
                      <div className="flex-1">
                        <Label htmlFor="profanity-filter" className="font-medium">تصفية الكلمات غير المناسبة</Label>
                        <p className="text-xs text-gray-500">استبدال أو إخفاء الكلمات البذيئة في النص المحول</p>
                      </div>
                    </div>
                  </div>

                  {/* Custom Vocabulary Section */}
                  <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                          <Brain className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-green-800">المفردات المخصصة</h3>
                          <p className="text-xs text-green-600">{transcriptionSettings.customVocabulary.length} كلمة مضافة</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowVocabularyModal(true)}
                        className="border-green-300 text-green-700 hover:bg-green-100"
                      >
                        <BookOpen className="h-4 w-4 mr-1" />
                        إدارة متقدمة
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="أضف كلمة أو مصطلح جديد..."
                          value={newVocabularyWord}
                          onChange={(e) => setNewVocabularyWord(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && addVocabularyWord()}
                          className="flex-1 px-4 py-2 border border-green-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <Button
                          size="sm"
                          onClick={addVocabularyWord}
                          className="bg-green-600 hover:bg-green-700 text-white px-4"
                          disabled={!newVocabularyWord.trim()}
                        >
                          <span className="text-sm">إضافة</span>
                        </Button>
                      </div>

                      {transcriptionSettings.customVocabulary.length > 0 ? (
                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-3 bg-white rounded-lg border border-green-200">
                            {transcriptionSettings.customVocabulary.map((word, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="flex items-center gap-1 bg-green-100 text-green-800 border-green-300"
                              >
                                {word}
                                <X
                                  className="h-3 w-3 cursor-pointer hover:text-red-500 transition-colors"
                                  onClick={() => removeVocabularyWord(word)}
                                />
                              </Badge>
                            ))}
                          </div>
                          <p className="text-xs text-green-600 bg-green-100 p-2 rounded">
                            💡 هذه الكلمات ستساعد في تحسين دقة التعرف على المصطلحات المتخصصة والأسماء
                          </p>
                        </div>
                      ) : (
                        <div className="text-center py-6 bg-white rounded-lg border border-green-200 border-dashed">
                          <Brain className="h-8 w-8 text-green-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-500">لم تتم إضافة أي كلمات مخصصة بعد</p>
                          <p className="text-xs text-gray-400">أضف المصطلحات التقنية والأسماء لتحسين الدقة</p>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="format" className="p-6 space-y-6">
                  <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-yellow-600 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-yellow-800">خيارات تنسيق النص</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="add-punctuation"
                          checked={transcriptionSettings.textFormatting.addPunctuation}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              textFormatting: {
                                ...transcriptionSettings.textFormatting,
                                addPunctuation: checked as boolean
                              }
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="add-punctuation" className="font-medium">علامات الترقيم التلقائية</Label>
                          <p className="text-xs text-gray-500">إضافة النقاط والفواصل تلقائياً</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="divide-paragraphs"
                          checked={transcriptionSettings.textFormatting.divideParagraphs}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              textFormatting: {
                                ...transcriptionSettings.textFormatting,
                                divideParagraphs: checked as boolean
                              }
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="divide-paragraphs" className="font-medium">تقسيم الف��رات</Label>
                          <p className="text-xs text-gray-500">فصل النص إلى فقرات منطقية</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="capitalize-names"
                          checked={transcriptionSettings.textFormatting.capitalizeNames}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              textFormatting: {
                                ...transcriptionSettings.textFormatting,
                                capitalizeNames: checked as boolean
                              }
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="capitalize-names" className="font-medium">تكبير الأسماء</Label>
                          <p className="text-xs text-gray-500">تكبير أول حرف من الأسماء</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                        <Checkbox
                          id="format-numbers"
                          checked={transcriptionSettings.textFormatting.formatNumbers}
                          onCheckedChange={(checked) =>
                            setTranscriptionSettings({
                              ...transcriptionSettings,
                              textFormatting: {
                                ...transcriptionSettings.textFormatting,
                                formatNumbers: checked as boolean
                              }
                            })
                          }
                        />
                        <div className="flex-1">
                          <Label htmlFor="format-numbers" className="font-medium">تنسيق الأرقام</Label>
                          <p className="text-xs text-gray-500">عرض الأرقام بالتنسيق العربي</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="export" className="p-6 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Export Format Settings */}
                    <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                          <Download className="w-4 h-4 text-white" />
                        </div>
                        <h3 className="font-semibold text-indigo-800">صيغة التصدير</h3>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-gray-700 mb-2 block">الصيغة الافتراضية</Label>
                          <Select
                            value={exportSettings.format}
                            onValueChange={(value) => setExportSettings({...exportSettings, format: value})}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="txt">
                                <div className="flex items-center gap-2">
                                  <span>📄</span>
                                  <span>نص عادي (TXT)</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="pdf">
                                <div className="flex items-center gap-2">
                                  <span>📕</span>
                                  <span>مستند PDF</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="docx">
                                <div className="flex items-center gap-2">
                                  <span>📘</span>
                                  <span>مستند Word (DOCX)</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="srt">
                                <div className="flex items-center gap-2">
                                  <span>🎬</span>
                                  <span>ترجمة SRT</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="vtt">
                                <div className="flex items-center gap-2">
                                  <span>🌐</span>
                                  <span>ترجمة VTT</span>
                                </div>
                              </SelectItem>
                              <SelectItem value="json">
                                <div className="flex items-center gap-2">
                                  <span>⚙️</span>
                                  <span>بيانات JSON</span>
                                </div>
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    {/* Export Options */}
                    <div className="bg-teal-50 rounded-xl p-4 border border-teal-200">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm">⚙️</span>
                        </div>
                        <h3 className="font-semibold text-teal-800">خيارات التصدير</h3>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                          <Checkbox
                            id="export-timestamps"
                            checked={exportSettings.includeTimestamps}
                            onCheckedChange={(checked) =>
                              setExportSettings({
                                ...exportSettings,
                                includeTimestamps: checked as boolean
                              })
                            }
                          />
                          <div className="flex-1">
                            <Label htmlFor="export-timestamps" className="font-medium">الطوابع الزمنية</Label>
                            <p className="text-xs text-gray-500">تضمين أوقات النطق</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                          <Checkbox
                            id="export-speakers"
                            checked={exportSettings.includeSpeakers}
                            onCheckedChange={(checked) =>
                              setExportSettings({
                                ...exportSettings,
                                includeSpeakers: checked as boolean
                              })
                            }
                          />
                          <div className="flex-1">
                            <Label htmlFor="export-speakers" className="font-medium">معلومات المتحدثين</Label>
                            <p className="text-xs text-gray-500">تمييز المتحدثين المختلفين</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                          <Checkbox
                            id="export-confidence"
                            checked={exportSettings.includeConfidence}
                            onCheckedChange={(checked) =>
                              setExportSettings({
                                ...exportSettings,
                                includeConfidence: checked as boolean
                              })
                            }
                          />
                          <div className="flex-1">
                            <Label htmlFor="export-confidence" className="font-medium">مستوى الثقة</Label>
                            <p className="text-xs text-gray-500">نسبة دقة التحويل</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 p-3 bg-white rounded-lg border">
                          <Checkbox
                            id="auto-save"
                            checked={userPreferences.autoSave}
                            onCheckedChange={(checked) =>
                              setUserPreferences({
                                ...userPreferences,
                                autoSave: checked as boolean
                              })
                            }
                          />
                          <div className="flex-1">
                            <Label htmlFor="auto-save" className="font-medium">الحفظ التلقائي</Label>
                            <p className="text-xs text-gray-500">حفظ الإعدادات تلقائياً</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="bg-gray-50 border-t p-6">
                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowVocabularyModal(true);
                        setShowSettingsModal(false);
                      }}
                      className="border-blue-300 text-blue-700 hover:bg-blue-50"
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      إدارة المفردات المتقدمة
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        // Reset to default settings
                        setTranscriptionSettings({
                          language: "auto",
                          dialect: "auto",
                          autoDetectLanguage: true,
                          autoDetectDialect: true,
                          speakerDiarization: true,
                          speakerCount: "auto",
                          includeTimestamps: true,
                          includeConfidence: true,
                          detectEmotions: false,
                          profanityFilter: false,
                          punctuationMode: 'auto',
                          customVocabulary: [],
                          aiModel: 'balanced',
                          textFormatting: {
                            addPunctuation: true,
                            divideParagraphs: true,
                            capitalizeNames: true,
                            formatNumbers: true
                          }
                        });
                      }}
                      className="border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      <span className="mr-2">🔄</span>
                      استعادة الافتراضي
                    </Button>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowSettingsModal(false)}
                      className="px-6 border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      إلغاء
                    </Button>
                    <Button
                      onClick={() => {
                        onSaveSettings();
                        setShowSettingsModal(false);
                      }}
                      className="px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                    >
                      <span className="mr-2">💾</span>
                      حفظ جميع الإعدادات
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Conversion History Modal */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-6xl w-full max-h-[85vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  سجل التحويلات ({conversionHistory.length})
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowHistory(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: 'الكل', icon: Eye },
                  { key: 'completed', label: 'مكتمل', icon: CheckCircle },
                  { key: 'processing', label: 'قيد المعالجة', icon: Clock },
                  { key: 'error', label: 'خطأ', icon: AlertCircle }
                ].map(({ key, label, icon: Icon }) => (
                  <Button
                    key={key}
                    variant={historyFilter === key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setHistoryFilter(key as any)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                    <Badge variant="secondary" className="ml-1">
                      {key === 'all' ? conversionHistory.length : 
                       conversionHistory.filter(item => item.status === key).length}
                    </Badge>
                  </Button>
                ))}
              </div>

              {/* History List */}
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {filteredHistory.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <History className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>لا توجد عمليات تحويل {historyFilter !== 'all' ? `بحالة "${historyFilter}"` : ''}</p>
                  </div>
                ) : (
                  filteredHistory.map((item) => {
                    const statusDisplay = getStatusDisplay(item.status);
                    const StatusIcon = statusDisplay.icon;
                    
                    return (
                      <Card key={item.id} className={`p-4 ${statusDisplay.bg} border-l-4 border-l-current`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <StatusIcon className={`h-4 w-4 ${statusDisplay.color}`} />
                              <span className="font-medium">{item.fileName}</span>
                              <Badge variant="outline" className="text-xs">
                                {item.fileType}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {(item.fileSize / 1024 / 1024).toFixed(1)} MB
                              </Badge>
                            </div>
                            <div className="text-sm text-gray-600 grid grid-cols-2 gap-4">
                              <div>اللغة: {item.language}</div>
                              <div>الثقة: {item.confidence}%</div>
                              <div>طول النص: {item.textLength} حرف</div>
                              <div>التاريخ: {new Date(item.timestamp).toLocaleString('ar-SA')}</div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {item.status === 'completed' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onRestoreFromHistory(item)}
                                title="استعادة هذا النص"
                              >
                                <Download className="h-3 w-3" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onDeleteHistoryItem(item.id)}
                              className="text-red-600 hover:bg-red-50"
                              title="حذف من السجل"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Share2 className="h-5 w-5" />
                  مشاركة النص
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowShareModal(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => onShareText('copy')}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  نسخ النص إلى الحافظة
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => onShareText('email')}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  مشاركة عبر البريد الإلكتروني
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => onShareText('native')}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  مشاركة عبر التطبيقات
                </Button>
              </div>
              
              <div className="pt-4 border-t">
                <Label className="text-sm font-medium">تصدير كملف:</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    { format: 'txt', label: 'TXT', icon: '📄' },
                    { format: 'pdf', label: 'PDF', icon: '📕' },
                    { format: 'srt', label: 'SRT', icon: '🎬' },
                    { format: 'docx', label: 'DOCX', icon: '📘' }
                  ].map(({ format, label, icon }) => (
                    <Button
                      key={format}
                      size="sm"
                      variant="outline"
                      onClick={() => onExportText(format)}
                      className="flex items-center gap-1"
                    >
                      <span>{icon}</span>
                      {label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default SpeechToTextModals;
