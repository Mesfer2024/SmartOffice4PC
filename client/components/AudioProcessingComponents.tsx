import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { 
  Play, Pause, Volume2, VolumeX, Settings, Zap, 
  Filter, Waves, Activity, BarChart3, Headphones,
  Radio, Mic2, Speaker, AudioWaveform as WaveIcon
} from 'lucide-react';

interface AudioPlayerProps {
  audioUrl: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onPlay: () => void;
  onPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  segments?: Array<{ start: number; end: number; text: string; speaker?: string }>;
  className?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  isPlaying,
  currentTime,
  duration,
  onPlay,
  onPause,
  onSeek,
  onVolumeChange,
  segments = [],
  className = ''
}) => {
  const [volume, setVolume] = useState(100);
  const [isMuted, setIsMuted] = useState(false);
  const [showWaveform, setShowWaveform] = useState(true);
  const waveformRef = useRef<HTMLCanvasElement>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    const time = (x / width) * duration;
    onSeek(time);
  };

  const handleVolumeChange = (newVolume: number[]) => {
    const vol = newVolume[0];
    setVolume(vol);
    onVolumeChange(vol / 100);
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      onVolumeChange(volume / 100);
    } else {
      setIsMuted(true);
      onVolumeChange(0);
    }
  };

  // رسم الموجة الصوتية
  useEffect(() => {
    if (waveformRef.current && showWaveform) {
      const canvas = waveformRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // محاكاة بيانات الموجة
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = 2;
      const barCount = Math.floor(width / (barWidth + 1));

      ctx.clearRect(0, 0, width, height);

      // رسم الموجة
      for (let i = 0; i < barCount; i++) {
        const barHeight = Math.random() * height * 0.8 + height * 0.1;
        const x = i * (barWidth + 1);
        const y = (height - barHeight) / 2;

        // تلوين مختلف للجزء المشغل
        const progress = (currentTime / duration) * width;
        if (x < progress) {
          ctx.fillStyle = '#3B82F6';
        } else {
          ctx.fillStyle = '#E5E7EB';
        }

        ctx.fillRect(x, y, barWidth, barHeight);
      }

      // رسم المؤشر الحالي
      const currentX = (currentTime / duration) * width;
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(currentX - 1, 0, 2, height);
    }
  }, [currentTime, duration, showWaveform]);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* عناصر التحكم الرئيسية */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="lg"
          onClick={isPlaying ? onPause : onPlay}
          className="w-12 h-12 rounded-full"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>

        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          
          {/* شريط التقدم مع الموجة */}
          <div className="relative">
            {showWaveform ? (
              <canvas
                ref={waveformRef}
                width={400}
                height={60}
                className="w-full h-15 cursor-pointer rounded bg-gray-100 dark:bg-gray-800"
                onClick={handleSeek}
              />
            ) : (
              <div
                className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full cursor-pointer relative"
                onClick={handleSeek}
              >
                <div
                  className="h-full bg-blue-500 rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
                
                {/* عرض المقاطع */}
                {segments.map((segment, index) => (
                  <div
                    key={index}
                    className="absolute top-0 h-full bg-green-400 opacity-30 rounded"
                    style={{
                      left: `${(segment.start / duration) * 100}%`,
                      width: `${((segment.end - segment.start) / duration) * 100}%`
                    }}
                    title={segment.text}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* عناصر التحكم في الصوت */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMute}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>
          
          <div className="w-20">
            <Slider
              value={[isMuted ? 0 : volume]}
              onValueChange={handleVolumeChange}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>

        {/* خيارات إضافية */}
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowWaveform(!showWaveform)}
            title={showWaveform ? 'إخفاء الموجة' : 'إظهار الموجة'}
          >
            <WaveIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            title="إعدادات الصوت"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* معلومات إضافية */}
      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Activity className="h-3 w-3" />
          <span>جودة عالية</span>
        </div>
        <div className="flex items-center gap-1">
          <BarChart3 className="h-3 w-3" />
          <span>44.1 kHz</span>
        </div>
        <div className="flex items-center gap-1">
          <Headphones className="h-3 w-3" />
          <span>ستيريو</span>
        </div>
      </div>
    </div>
  );
};

interface AudioEnhancementControlsProps {
  settings: {
    removeNoise: boolean;
    removeSilence: boolean;
    enhanceAudio: boolean;
    normalizeVolume: boolean;
    amplifyVolume: number;
  };
  onSettingsChange: (settings: any) => void;
  isProcessing: boolean;
  className?: string;
}

export const AudioEnhancementControls: React.FC<AudioEnhancementControlsProps> = ({
  settings,
  onSettingsChange,
  isProcessing,
  className = ''
}) => {
  const handleToggle = (key: string) => {
    onSettingsChange({
      ...settings,
      [key]: !settings[key as keyof typeof settings]
    });
  };

  const handleSliderChange = (key: string, value: number[]) => {
    onSettingsChange({
      ...settings,
      [key]: value[0]
    });
  };

  return (
    <Card className={`${className}`}>
      <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          تحسينات الصوت المباشرة
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* التحسينات الأساسية */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">إزالة الضوضاء</Label>
              <Button
                variant={settings.removeNoise ? "default" : "outline"}
                size="sm"
                onClick={() => handleToggle('removeNoise')}
                disabled={isProcessing}
              >
                <Filter className="h-3 w-3 mr-1" />
                {settings.removeNoise ? 'مفعل' : 'معطل'}
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">حذف الصمت</Label>
              <Button
                variant={settings.removeSilence ? "default" : "outline"}
                size="sm"
                onClick={() => handleToggle('removeSilence')}
                disabled={isProcessing}
              >
                <Waves className="h-3 w-3 mr-1" />
                {settings.removeSilence ? 'مفعل' : 'معطل'}
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">تحسين الجودة</Label>
              <Button
                variant={settings.enhanceAudio ? "default" : "outline"}
                size="sm"
                onClick={() => handleToggle('enhanceAudio')}
                disabled={isProcessing}
              >
                <Zap className="h-3 w-3 mr-1" />
                {settings.enhanceAudio ? 'مفعل' : 'معطل'}
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">توحيد المستوى</Label>
              <Button
                variant={settings.normalizeVolume ? "default" : "outline"}
                size="sm"
                onClick={() => handleToggle('normalizeVolume')}
                disabled={isProcessing}
              >
                <Volume2 className="h-3 w-3 mr-1" />
                {settings.normalizeVolume ? 'مفعل' : 'معطل'}
              </Button>
            </div>
          </div>
        </div>

        {/* التحكم في التضخيم */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">مستوى التضخيم</Label>
            <Badge variant="outline">{settings.amplifyVolume}%</Badge>
          </div>
          <Slider
            value={[settings.amplifyVolume]}
            onValueChange={(value) => handleSliderChange('amplifyVolume', value)}
            min={50}
            max={200}
            step={5}
            disabled={isProcessing}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>ضعيف (50%)</span>
            <span>طبيعي (100%)</span>
            <span>قوي (200%)</span>
          </div>
        </div>

        {/* معاينة التأثيرات */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Activity className="h-4 w-4" />
            معاينة التأثيرات
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>تحسين الوضوح</span>
                <span className={settings.enhanceAudio ? 'text-green-600' : 'text-gray-400'}>
                  {settings.enhanceAudio ? '+25%' : '0%'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>قمع الضوضاء</span>
                <span className={settings.removeNoise ? 'text-green-600' : 'text-gray-400'}>
                  {settings.removeNoise ? '-80%' : '0%'}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>توفير الوقت</span>
                <span className={settings.removeSilence ? 'text-blue-600' : 'text-gray-400'}>
                  {settings.removeSilence ? '-30%' : '0%'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>جودة الصوت</span>
                <span className="text-purple-600">
                  {Math.round((settings.amplifyVolume / 100) * 
                    (settings.enhanceAudio ? 1.2 : 1) * 
                    (settings.removeNoise ? 1.1 : 1) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* تحذيرات */}
        {settings.amplifyVolume > 150 && (
          <div className="p-3 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
              <Volume2 className="h-4 w-4" />
              <span className="text-sm font-medium">تحذير: مستوى تضخيم عالي</span>
            </div>
            <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
              قد يؤدي التضخيم العالي إلى تشويه في الصوت
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

interface LanguageDetectionDisplayProps {
  detectedLanguage?: string;
  detectedDialect?: string;
  confidence?: number;
  isAutoDetecting: boolean;
  languages: Array<{ value: string; label: string; flag: string }>;
  dialects: Array<{ value: string; label: string }>;
  className?: string;
}

export const LanguageDetectionDisplay: React.FC<LanguageDetectionDisplayProps> = ({
  detectedLanguage,
  detectedDialect,
  confidence,
  isAutoDetecting,
  languages,
  dialects,
  className = ''
}) => {
  const getLanguageInfo = (langCode: string) => {
    return languages.find(l => l.value === langCode);
  };

  const getDialectInfo = (dialectCode: string) => {
    return dialects.find(d => d.value === dialectCode);
  };

  return (
    <Card className={`${className}`}>
      <CardHeader className="bg-gradient-to-r from-emerald-500 to-green-600 text-white">
        <CardTitle className="flex items-center gap-2">
          <Radio className="h-5 w-5" />
          كشف اللغة واللهجة
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {isAutoDetecting ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">جاري كشف اللغة واللهجة...</p>
          </div>
        ) : detectedLanguage ? (
          <div className="space-y-6">
            {/* اللغة المكتشفة */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800 dark:text-gray-200">اللغة المكتشفة</h4>
              <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-2xl">{getLanguageInfo(detectedLanguage)?.flag}</span>
                <div className="flex-1">
                  <p className="font-medium">{getLanguageInfo(detectedLanguage)?.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    كود اللغة: {detectedLanguage}
                  </p>
                </div>
                {confidence && (
                  <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-800">
                    دقة: {Math.round(confidence)}%
                  </Badge>
                )}
              </div>
            </div>

            {/* اللهجة المكتشفة */}
            {detectedDialect && (
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">اللهجة المكتشفة</h4>
                <div className="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <Mic2 className="h-6 w-6 text-purple-600" />
                  <div className="flex-1">
                    <p className="font-medium">{getDialectInfo(detectedDialect)?.label}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      رمز اللهجة: {detectedDialect}
                    </p>
                  </div>
                  <Badge variant="outline" className="border-purple-300 text-purple-700">
                    محلية
                  </Badge>
                </div>
              </div>
            )}

            {/* معلومات إضافية */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{confidence}%</div>
                <div className="text-xs text-gray-500">دقة الكشف</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {detectedDialect ? '2' : '1'}
                </div>
                <div className="text-xs text-gray-500">لغات مكتشفة</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Radio className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              سيتم كشف اللغة واللهجة تلقائياً عند بدء المعالجة
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

interface SpeakerAnalysisProps {
  speakers: Array<{
    id: string;
    name: string;
    color: string;
    confidence: number;
    totalDuration: number;
    segments: any[];
  }>;
  isAnalyzing: boolean;
  className?: string;
}

export const SpeakerAnalysis: React.FC<SpeakerAnalysisProps> = ({
  speakers,
  isAnalyzing,
  className = ''
}) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTotalDuration = () => {
    return speakers.reduce((sum, speaker) => sum + speaker.totalDuration, 0);
  };

  return (
    <Card className={`${className}`}>
      <CardHeader className="bg-gradient-to-r from-violet-500 to-purple-600 text-white">
        <CardTitle className="flex items-center gap-2">
          <Speaker className="h-5 w-5" />
          تحليل المتحدثين ({speakers.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {isAnalyzing ? (
          <div className="text-center py-8">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mx-auto"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mx-auto"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-4">جاري تحليل وتمييز المتحدثين...</p>
          </div>
        ) : speakers.length > 0 ? (
          <div className="space-y-6">
            {/* نظرة عامة */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{speakers.length}</div>
                <div className="text-xs text-gray-500">متحدثين</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{formatDuration(getTotalDuration())}</div>
                <div className="text-xs text-gray-500">المدة الإجمالية</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {Math.round(speakers.reduce((sum, s) => sum + s.confidence, 0) / speakers.length)}%
                </div>
                <div className="text-xs text-gray-500">متوسط الدقة</div>
              </div>
            </div>

            {/* قائمة المتحدثين */}
            <div className="space-y-3">
              {speakers.map((speaker, index) => {
                const percentage = (speaker.totalDuration / getTotalDuration()) * 100;
                return (
                  <div key={speaker.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: speaker.color }}
                        />
                        <span className="font-medium">{speaker.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {speaker.segments.length} مقطع
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatDuration(speaker.totalDuration)}</div>
                        <div className="text-xs text-gray-500">{percentage.toFixed(1)}%</div>
                      </div>
                    </div>
                    
                    {/* شريط التقدم */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>نسبة المشاركة</span>
                        <span>دقة: {Math.round(speaker.confidence * 100)}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: speaker.color
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Speaker className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              لم يتم تمييز أي متحدثين بعد
            </p>
            <p className="text-sm text-gray-500 mt-2">
              فعّل تمييز المتحدثين في الإعدادات لبدء التحليل
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
