import React, { useState, useEffect, useRef } from 'react';
import { Mic, Volume2, User, Clock, Copy, Download, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface TranscriptionSegment {
  id: string;
  text: string;
  speaker?: string;
  timestamp: number;
  confidence: number;
  isInterim?: boolean;
}

interface LiveTranscriptionProps {
  segments: TranscriptionSegment[];
  isActive: boolean;
  currentTime: number;
  onSegmentEdit?: (id: string, newText: string) => void;
  className?: string;
}

export const LiveTranscription: React.FC<LiveTranscriptionProps> = ({
  segments,
  isActive,
  currentTime,
  onSegmentEdit,
  className = ''
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    if (scrollRef.current && isActive) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [segments, isActive]);

  const handleEdit = (segment: TranscriptionSegment) => {
    setEditingId(segment.id);
    setEditText(segment.text);
  };

  const handleSaveEdit = () => {
    if (editingId && onSegmentEdit) {
      onSegmentEdit(editingId, editText);
    }
    setEditingId(null);
    setEditText('');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`} />
          <h3 className="font-semibold text-gray-900 dark:text-white">الترجمة المباشرة</h3>
          {isActive && (
            <Badge variant="destructive" className="animate-pulse">
              مباشر
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Copy className="h-4 w-4 mr-1" />
            نسخ
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            تصدير
          </Button>
        </div>
      </div>

      {/* Transcription Content */}
      <div 
        ref={scrollRef}
        className="h-96 overflow-y-auto p-4 space-y-3"
      >
        {segments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <Mic className="h-12 w-12 mb-4 opacity-50" />
            <p className="text-center">في انتظار بدء التحويل...</p>
            <p className="text-sm text-center mt-2">سيظهر النص المحول هنا تلقائياً</p>
          </div>
        ) : (
          segments.map((segment, index) => (
            <div
              key={segment.id}
              className={`group relative p-3 rounded-lg transition-all duration-300 ${
                segment.isInterim 
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400' 
                  : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
              } ${
                Math.abs(currentTime - segment.timestamp) < 2 
                  ? 'ring-2 ring-blue-400 ring-opacity-50' 
                  : ''
              }`}
            >
              {/* Segment Header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {segment.speaker && (
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300">
                      <User className="h-3 w-3" />
                      <span>{segment.speaker}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    <span>{formatTime(segment.timestamp)}</span>
                  </div>
                  <div className={`text-xs ${getConfidenceColor(segment.confidence)}`}>
                    {Math.round(segment.confidence * 100)}%
                  </div>
                </div>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(segment)}
                    className="h-6 w-6 p-0"
                  >
                    <Edit3 className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Segment Text */}
              {editingId === segment.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 text-sm border rounded resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    dir="rtl"
                  />
                  <div className="flex gap-2 justify-end">
                    <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                      إلغاء
                    </Button>
                    <Button size="sm" onClick={handleSaveEdit}>
                      حفظ
                    </Button>
                  </div>
                </div>
              ) : (
                <p 
                  className={`text-sm leading-relaxed ${
                    segment.isInterim ? 'text-blue-700 dark:text-blue-300 italic' : 'text-gray-900 dark:text-white'
                  }`}
                  dir="rtl"
                >
                  {segment.text}
                  {segment.isInterim && (
                    <span className="inline-block w-2 h-4 bg-blue-500 ml-1 animate-pulse" />
                  )}
                </p>
              )}

              {/* Interim indicator */}
              {segment.isInterim && (
                <div className="absolute top-2 right-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                </div>
              )}
            </div>
          ))
        )}

        {/* Current typing indicator */}
        {isActive && (
          <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <span className="text-sm text-blue-700 dark:text-blue-300">جاري التحويل...</span>
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
          <span>عدد المقاطع: {segments.filter(s => !s.isInterim).length}</span>
          <span>عدد الكلمات: {segments.reduce((acc, s) => acc + s.text.split(' ').length, 0)}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {isActive && (
            <>
              <Volume2 className="h-4 w-4 text-green-500 animate-pulse" />
              <span className="text-sm text-green-600 dark:text-green-400">نشط</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface WordCloudProps {
  words: Array<{ text: string; frequency: number }>;
  maxWords?: number;
  className?: string;
}

export const WordCloud: React.FC<WordCloudProps> = ({
  words,
  maxWords = 50,
  className = ''
}) => {
  const displayWords = words.slice(0, maxWords).sort((a, b) => b.frequency - a.frequency);
  const maxFreq = Math.max(...displayWords.map(w => w.frequency));

  const getWordSize = (frequency: number) => {
    const ratio = frequency / maxFreq;
    return Math.max(12, Math.min(32, 12 + ratio * 20));
  };

  const getWordColor = (frequency: number) => {
    const ratio = frequency / maxFreq;
    if (ratio > 0.8) return 'text-blue-600';
    if (ratio > 0.6) return 'text-purple-600';
    if (ratio > 0.4) return 'text-green-600';
    if (ratio > 0.2) return 'text-yellow-600';
    return 'text-gray-600';
  };

  return (
    <div className={`p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg ${className}`}>
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">الكلمات الأكثر تكراراً</h3>
      
      <div className="flex flex-wrap gap-2 justify-center">
        {displayWords.map((word, index) => (
          <span
            key={index}
            className={`font-medium transition-all duration-300 hover:scale-110 cursor-pointer ${getWordColor(word.frequency)}`}
            style={{ fontSize: `${getWordSize(word.frequency)}px` }}
            title={`تكرر ${word.frequency} مرة`}
          >
            {word.text}
          </span>
        ))}
      </div>
      
      {words.length === 0 && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          <p>سيتم عرض الكلمات الأكثر تكراراً هنا</p>
        </div>
      )}
    </div>
  );
};

interface TranscriptionStatsProps {
  totalWords: number;
  totalTime: number;
  averageConfidence: number;
  speakersCount: number;
  className?: string;
}

export const TranscriptionStats: React.FC<TranscriptionStatsProps> = ({
  totalWords,
  totalTime,
  averageConfidence,
  speakersCount,
  className = ''
}) => {
  const wordsPerMinute = totalTime > 0 ? Math.round((totalWords / totalTime) * 60) : 0;

  const stats = [
    { label: 'إجمالي الكلمات', value: totalWords.toLocaleString(), color: 'text-blue-600' },
    { label: 'المدة الزمنية', value: `${Math.floor(totalTime / 60)}:${Math.floor(totalTime % 60).toString().padStart(2, '0')}`, color: 'text-green-600' },
    { label: 'الكلمات/الدقيقة', value: wordsPerMinute, color: 'text-purple-600' },
    { label: 'متوسط الدقة', value: `${Math.round(averageConfidence * 100)}%`, color: 'text-orange-600' },
    { label: 'عدد المتحدثين', value: speakersCount, color: 'text-red-600' }
  ];

  return (
    <div className={`grid grid-cols-2 md:grid-cols-5 gap-4 ${className}`}>
      {stats.map((stat, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center shadow-lg">
          <div className={`text-2xl font-bold ${stat.color}`}>
            {stat.value}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};
