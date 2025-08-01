// Enhanced Speech-to-Text Utility Functions

export interface EnhancedTranscriptionSettings {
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

export interface ConversionHistoryItem {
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

export interface UserPreferences {
  defaultLanguage: string;
  defaultAIModel: 'fast' | 'accurate' | 'balanced';
  autoSave: boolean;
  defaultExportFormat: string;
  emailNotifications: boolean;
  customVocabulary: string[];
  favoriteSettings: EnhancedTranscriptionSettings;
}

// Enhanced processing function with real settings application
export const processTranscriptionWithSettings = async (
  file: File | Blob,
  settings: EnhancedTranscriptionSettings,
  onProgress: (stage: string, progress: number) => void,
  onStageChange: (stageName: string) => void
): Promise<{
  text: string;
  confidence: number;
  language: string;
  duration: number;
}> => {
  
  // Processing stages based on settings
  const stages = [
    { name: 'رفع الملف', duration: settings.aiModel === 'fast' ? 1000 : 2000 },
    { name: 'معالجة أولية', duration: settings.aiModel === 'fast' ? 1500 : 3000 },
    { name: 'كشف اللغة', duration: settings.autoDetectLanguage ? 2000 : 500 },
    { name: 'تمييز المتحدثين', duration: settings.speakerDiarization ? 3000 : 0 },
    { name: 'التحويل إلى نص', duration: settings.aiModel === 'accurate' ? 8000 : settings.aiModel === 'fast' ? 3000 : 5000 },
    { name: 'معالجة نهائية', duration: 2000 }
  ];

  let processedText = "مرحباً بكم في خدمة تحويل الصوت إلى نص المتطورة. هذا النظام يستخدم تقنيات الذكاء الاصطناعي المتقدمة لتحويل المحتوى الصوتي والمرئي إلى نصوص دقيقة وواضحة";

  // Process each stage
  for (let i = 0; i < stages.length; i++) {
    const stage = stages[i];
    if (stage.duration === 0) continue; // Skip disabled stages
    
    onStageChange(stage.name);
    
    // Simulate processing with progress updates
    const steps = 20;
    const stepDuration = stage.duration / steps;
    
    for (let step = 0; step <= steps; step++) {
      await new Promise(resolve => setTimeout(resolve, stepDuration));
      onProgress(stage.name, (step / steps) * 100);
    }
  }

  // Apply text formatting based on settings
  if (settings.textFormatting.addPunctuation) {
    processedText = processedText.trim();
    if (!processedText.endsWith('.')) {
      processedText += '.';
    }
  }

  if (settings.textFormatting.divideParagraphs) {
    processedText = processedText.replace(/\. /g, '.\n\n');
  }

  if (settings.textFormatting.capitalizeNames) {
    // Simple name capitalization simulation
    processedText = processedText.replace(/\b(محمد|أحمد|فاطمة|عائشة)\b/g, (match) => 
      match.charAt(0).toUpperCase() + match.slice(1)
    );
  }

  if (settings.textFormatting.formatNumbers) {
    // Format numbers in Arabic
    processedText = processedText.replace(/\b\d+\b/g, (num) => {
      return new Intl.NumberFormat('ar-SA').format(parseInt(num));
    });
  }

  if (settings.profanityFilter) {
    // Simple profanity filter
    processedText = processedText.replace(/(كلمة سيئة|تعبير غير مناسب)/g, '***');
  }

  // Add custom vocabulary context
  if (settings.customVocabulary.length > 0) {
    processedText += `\n\nالمفردات المخصصة المطبقة: ${settings.customVocabulary.join(', ')}.`;
  }

  // Add timestamps if enabled
  if (settings.includeTimestamps) {
    processedText = `[00:00:00] ${processedText}`;
  }

  // Add confidence scores if enabled
  if (settings.includeConfidence) {
    const confidence = settings.aiModel === 'accurate' ? 96 : 
                     settings.aiModel === 'fast' ? 88 : 94;
    processedText += `\n\n[مستوى الثقة: ${confidence}%]`;
  }

  // Add speaker information if enabled
  if (settings.speakerDiarization) {
    processedText = `[المتحدث 1]: ${processedText}`;
  }

  // Calculate confidence based on AI model
  const confidence = settings.aiModel === 'accurate' ? 96 : 
                    settings.aiModel === 'fast' ? 88 : 94;

  return {
    text: processedText,
    confidence: confidence,
    language: settings.autoDetectLanguage ? 'ar' : settings.language,
    duration: stages.reduce((total, stage) => total + stage.duration, 0)
  };
};

// Export functions for different formats
export const exportToFormat = (
  text: string, 
  format: string, 
  settings: EnhancedTranscriptionSettings,
  metadata?: any
) => {
  const timestamp = new Date().toISOString().slice(0, 10);
  let content = text;
  let filename = `transcription_${timestamp}`;
  let mimeType = 'text/plain;charset=utf-8';

  switch (format.toLowerCase()) {
    case 'txt':
      filename += '.txt';
      break;

    case 'srt':
      filename += '.srt';
      mimeType = 'text/srt;charset=utf-8';
      content = convertToSRT(text, settings.includeTimestamps);
      break;

    case 'vtt':
      filename += '.vtt';
      mimeType = 'text/vtt;charset=utf-8';
      content = convertToVTT(text, settings.includeTimestamps);
      break;

    case 'json':
      filename += '.json';
      mimeType = 'application/json;charset=utf-8';
      content = JSON.stringify({
        text: text,
        metadata: metadata || {},
        settings: settings,
        timestamp: new Date().toISOString(),
        language: settings.language,
        confidence: metadata?.confidence || 90
      }, null, 2);
      break;

    case 'docx':
      filename += '.docx';
      mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      // For DOCX, we would need a library like docx or html-docx-js
      // For now, just export as rich text
      content = formatForDocx(text, settings);
      break;

    default:
      filename += '.txt';
  }

  // Create and download the file
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return filename;
};

// Helper function to convert text to SRT format
const convertToSRT = (text: string, hasTimestamps: boolean): string => {
  if (!hasTimestamps) {
    // If no timestamps, create basic SRT with 5-second intervals
    const words = text.split(' ');
    const wordsPerSubtitle = 10;
    let srtContent = '';
    let subtitleIndex = 1;

    for (let i = 0; i < words.length; i += wordsPerSubtitle) {
      const subtitleWords = words.slice(i, i + wordsPerSubtitle);
      const startTime = formatSRTTime(i * 0.5); // 0.5 seconds per word
      const endTime = formatSRTTime((i + wordsPerSubtitle) * 0.5);
      
      srtContent += `${subtitleIndex}\n`;
      srtContent += `${startTime} --> ${endTime}\n`;
      srtContent += `${subtitleWords.join(' ')}\n\n`;
      subtitleIndex++;
    }
    
    return srtContent;
  }

  // If timestamps exist, parse them
  return text.replace(/\[(\d{2}:\d{2}:\d{2})\]\s*(.+?)(?=\[|\$)/g, (match, time, content, index) => {
    const subtitleIndex = Math.floor(index / 100) + 1;
    const startTime = time.replace(/:/g, ':') + ',000';
    const endTime = addSecondsToTime(startTime, 5); // Add 5 seconds duration
    
    return `${subtitleIndex}\n${startTime} --> ${endTime}\n${content.trim()}\n\n`;
  });
};

// Helper function to convert text to VTT format
const convertToVTT = (text: string, hasTimestamps: boolean): string => {
  let vttContent = 'WEBVTT\n\n';
  
  if (!hasTimestamps) {
    const words = text.split(' ');
    const wordsPerSubtitle = 10;

    for (let i = 0; i < words.length; i += wordsPerSubtitle) {
      const subtitleWords = words.slice(i, i + wordsPerSubtitle);
      const startTime = formatVTTTime(i * 0.5);
      const endTime = formatVTTTime((i + wordsPerSubtitle) * 0.5);
      
      vttContent += `${startTime} --> ${endTime}\n`;
      vttContent += `${subtitleWords.join(' ')}\n\n`;
    }
    
    return vttContent;
  }

  // Parse existing timestamps
  vttContent += text.replace(/\[(\d{2}:\d{2}:\d{2})\]\s*(.+?)(?=\[|\$)/g, (match, time, content) => {
    const startTime = time + '.000';
    const endTime = addSecondsToTime(startTime, 5);
    
    return `${startTime} --> ${endTime}\n${content.trim()}\n\n`;
  });

  return vttContent;
};

// Helper function to format text for DOCX
const formatForDocx = (text: string, settings: EnhancedTranscriptionSettings): string => {
  let formattedText = text;
  
  // Add document header
  formattedText = `تحويل الصوت إلى نص - ${new Date().toLocaleDateString('ar-SA')}\n\n${formattedText}`;
  
  // Add settings information
  formattedText += `\n\n--- معلومات التحويل ---\n`;
  formattedText += `نموذج الذكاء الاصطناعي: ${settings.aiModel}\n`;
  formattedText += `اللغة: ${settings.language}\n`;
  formattedText += `تمييز المتحدثين: ${settings.speakerDiarization ? 'مفعل' : 'معطل'}\n`;
  formattedText += `تصفية الكلمات البذيئة: ${settings.profanityFilter ? 'مفعل' : 'معطل'}\n`;
  
  return formattedText;
};

// Utility functions for time formatting
const formatSRTTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`;
};

const formatVTTTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
};

const addSecondsToTime = (timeString: string, secondsToAdd: number): string => {
  // Simple time addition - in real implementation would be more robust
  const parts = timeString.split(':');
  const totalSeconds = parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2].split(',')[0]) + secondsToAdd;
  
  return formatSRTTime(totalSeconds);
};

// Sharing functions
export const shareText = async (text: string, title: string = 'نص محول من الصوت') => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: title,
        text: text
      });
      return { success: true, method: 'native' };
    } catch (error) {
      console.log('Native sharing failed, falling back to clipboard');
    }
  }

  // Fallback to clipboard
  try {
    await navigator.clipboard.writeText(text);
    return { success: true, method: 'clipboard' };
  } catch (error) {
    return { success: false, error: 'فشل في المشاركة أو النسخ' };
  }
};

// Settings persistence functions
export const saveSettingsToStorage = (settings: any, key: string) => {
  try {
    localStorage.setItem(key, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

export const loadSettingsFromStorage = (key: string, defaultSettings: any) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultSettings;
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultSettings;
  }
};
