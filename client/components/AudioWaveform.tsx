import React, { useEffect, useState } from 'react';

interface AudioWaveformProps {
  isActive: boolean;
  color?: string;
  barCount?: number;
  height?: string;
  className?: string;
}

export const AudioWaveform: React.FC<AudioWaveformProps> = ({
  isActive,
  color = '#3b82f6',
  barCount = 8,
  height = '40px',
  className = ''
}) => {
  const [barHeights, setBarHeights] = useState<number[]>([]);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        const heights = Array.from({ length: barCount }, () => 
          Math.random() * 60 + 20 // ارتفاع عشوائي بين 20 و 80
        );
        setBarHeights(heights);
      }, 150);

      return () => clearInterval(interval);
    } else {
      setBarHeights(Array(barCount).fill(20));
    }
  }, [isActive, barCount]);

  return (
    <div 
      className={`flex items-center justify-center gap-1 ${className}`}
      style={{ height }}
    >
      {Array.from({ length: barCount }).map((_, index) => (
        <div
          key={index}
          className="transition-all duration-150 ease-out rounded-full"
          style={{
            width: '4px',
            height: `${barHeights[index] || 20}px`,
            backgroundColor: color,
            opacity: isActive ? 1 : 0.3,
            transform: isActive ? 'scaleY(1)' : 'scaleY(0.5)',
            animationDelay: `${index * 0.1}s`
          }}
        />
      ))}
    </div>
  );
};

interface ProcessingIndicatorProps {
  isProcessing: boolean;
  progress: number;
  className?: string;
}

export const ProcessingIndicator: React.FC<ProcessingIndicatorProps> = ({
  isProcessing,
  progress,
  className = ''
}) => {
  if (!isProcessing) return null;

  return (
    <div className={`relative ${className}`}>
      {/* الدائرة الخارجية */}
      <div className="relative w-24 h-24 mx-auto">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* الخلفية */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* التقدم */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#progress-gradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="transition-all duration-300 ease-out"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* الأيقونة والنسبة المئوية */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </div>

      {/* النقاط المتحركة */}
      <div className="flex justify-center mt-4 gap-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
};

interface SpeakerVisualizerProps {
  speakers: Array<{
    id: string;
    name: string;
    color: string;
    isActive?: boolean;
  }>;
  className?: string;
}

export const SpeakerVisualizer: React.FC<SpeakerVisualizerProps> = ({
  speakers,
  className = ''
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
        المتحدثون النشطون
      </h4>
      {speakers.map((speaker) => (
        <div
          key={speaker.id}
          className={`flex items-center gap-3 p-2 rounded-lg transition-all duration-300 ${
            speaker.isActive 
              ? 'bg-blue-50 dark:bg-blue-900/20 scale-105' 
              : 'bg-gray-50 dark:bg-gray-800'
          }`}
        >
          <div
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              speaker.isActive ? 'animate-pulse' : ''
            }`}
            style={{ backgroundColor: speaker.color }}
          />
          <span className="text-sm font-medium flex-1">{speaker.name}</span>
          {speaker.isActive && (
            <AudioWaveform
              isActive={true}
              color={speaker.color}
              barCount={4}
              height="20px"
              className="flex-shrink-0"
            />
          )}
        </div>
      ))}
    </div>
  );
};

interface FloatingParticlesProps {
  count?: number;
  className?: string;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 6,
  className = ''
}) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        />
      ))}
    </div>
  );
};
