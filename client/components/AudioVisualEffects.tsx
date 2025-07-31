import React, { useEffect, useState, useRef } from 'react';

interface SpectrumAnalyzerProps {
  isActive: boolean;
  barCount?: number;
  color?: string;
  height?: number;
  className?: string;
}

export const SpectrumAnalyzer: React.FC<SpectrumAnalyzerProps> = ({
  isActive,
  barCount = 32,
  color = '#3b82f6',
  height = 80,
  className = ''
}) => {
  const [frequencies, setFrequencies] = useState<number[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (isActive) {
      const animate = () => {
        const newFreqs = Array.from({ length: barCount }, (_, i) => {
          const baseFreq = Math.sin(Date.now() * 0.005 + i * 0.5) * 0.5 + 0.5;
          const randomVar = Math.random() * 0.3;
          return Math.max(0.1, baseFreq + randomVar);
        });
        setFrequencies(newFreqs);
        animationRef.current = requestAnimationFrame(animate);
      };
      animate();
    } else {
      setFrequencies(Array(barCount).fill(0.1));
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, barCount]);

  return (
    <div className={`flex items-end justify-center gap-1 ${className}`} style={{ height }}>
      {frequencies.map((freq, index) => (
        <div
          key={index}
          className="transition-all duration-100 ease-out rounded-t-lg"
          style={{
            width: '4px',
            height: `${freq * height}px`,
            background: `linear-gradient(to top, ${color}, ${color}80)`,
            opacity: isActive ? 0.8 + freq * 0.2 : 0.3,
            boxShadow: isActive ? `0 0 10px ${color}40` : 'none'
          }}
        />
      ))}
    </div>
  );
};

interface PulseRingProps {
  isActive: boolean;
  size?: number;
  color?: string;
  pulseCount?: number;
  className?: string;
}

export const PulseRing: React.FC<PulseRingProps> = ({
  isActive,
  size = 120,
  color = '#ef4444',
  pulseCount = 3,
  className = ''
}) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {isActive && Array.from({ length: pulseCount }).map((_, i) => (
        <div
          key={i}
          className="absolute inset-0 border-2 rounded-full animate-ping"
          style={{
            borderColor: color,
            animationDelay: `${i * 0.5}s`,
            animationDuration: '2s'
          }}
        />
      ))}
    </div>
  );
};

interface VoiceVisualizerProps {
  isActive: boolean;
  amplitude?: number;
  color?: string;
  className?: string;
}

export const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({
  isActive,
  amplitude = 1,
  color = '#10b981',
  className = ''
}) => {
  const [waveData, setWaveData] = useState<number[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    if (isActive) {
      const animate = () => {
        const newWave = Array.from({ length: 50 }, (_, i) => {
          const time = Date.now() * 0.01;
          const wave1 = Math.sin(time + i * 0.3) * amplitude;
          const wave2 = Math.sin(time * 1.5 + i * 0.2) * amplitude * 0.5;
          return (wave1 + wave2) * 30;
        });
        setWaveData(newWave);
        animationRef.current = requestAnimationFrame(animate);
      };
      animate();
    } else {
      setWaveData(Array(50).fill(0));
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive, amplitude]);

  return (
    <div className={`flex items-center justify-center h-20 ${className}`}>
      <svg width="300" height="80" viewBox="0 0 300 80">
        <path
          d={`M 0 40 ${waveData.map((point, i) => `L ${i * 6} ${40 + point}`).join(' ')}`}
          stroke={color}
          strokeWidth="2"
          fill="none"
          className="transition-all duration-100"
        />
        <path
          d={`M 0 40 ${waveData.map((point, i) => `L ${i * 6} ${40 - point}`).join(' ')}`}
          stroke={color}
          strokeWidth="2"
          fill="none"
          opacity="0.5"
          className="transition-all duration-100"
        />
      </svg>
    </div>
  );
};

interface AudioLevelMeterProps {
  level: number;
  maxLevel?: number;
  color?: string;
  label?: string;
  className?: string;
}

export const AudioLevelMeter: React.FC<AudioLevelMeterProps> = ({
  level,
  maxLevel = 100,
  color = '#22c55e',
  label = '',
  className = ''
}) => {
  const percentage = Math.min((level / maxLevel) * 100, 100);
  const isClipping = percentage > 90;

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>}
      <div className="relative h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-150 ease-out"
          style={{
            width: `${percentage}%`,
            background: isClipping 
              ? 'linear-gradient(to right, #fbbf24, #ef4444)' 
              : `linear-gradient(to right, ${color}, ${color}80)`
          }}
        />
        {isClipping && (
          <div className="absolute inset-0 bg-red-500 opacity-30 animate-pulse" />
        )}
      </div>
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>0</span>
        <span className={isClipping ? 'text-red-500 font-bold' : ''}>
          {Math.round(level)}%
        </span>
        <span>{maxLevel}</span>
      </div>
    </div>
  );
};

interface ProcessingStagesProps {
  currentStage: number;
  stages: string[];
  className?: string;
}

export const ProcessingStages: React.FC<ProcessingStagesProps> = ({
  currentStage,
  stages,
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {stages.map((stage, index) => {
        const isActive = index === currentStage;
        const isCompleted = index < currentStage;
        const isPending = index > currentStage;

        return (
          <div
            key={index}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-900/20 scale-105 shadow-md'
                : isCompleted
                ? 'bg-green-50 dark:bg-green-900/20'
                : 'bg-gray-50 dark:bg-gray-800'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-blue-500 text-white animate-pulse'
                  : isCompleted
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 dark:bg-gray-600 text-gray-500'
              }`}
            >
              {isCompleted ? '✓' : index + 1}
            </div>
            <div className="flex-1">
              <h4
                className={`font-medium transition-colors duration-300 ${
                  isActive
                    ? 'text-blue-700 dark:text-blue-300'
                    : isCompleted
                    ? 'text-green-700 dark:text-green-300'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {stage}
              </h4>
              {isActive && (
                <div className="mt-1 h-1 bg-blue-200 dark:bg-blue-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: '60%' }} />
                </div>
              )}
            </div>
            {isActive && (
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

interface GlowingOrbProps {
  isActive: boolean;
  size?: number;
  color?: string;
  glowIntensity?: number;
  className?: string;
  children?: React.ReactNode;
}

export const GlowingOrb: React.FC<GlowingOrbProps> = ({
  isActive,
  size = 100,
  color = '#3b82f6',
  glowIntensity = 20,
  className = '',
  children
}) => {
  return (
    <div
      className={`relative rounded-full flex items-center justify-center transition-all duration-500 ${className} ${
        isActive ? 'animate-pulse' : ''
      }`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}20, ${color}10)`,
        boxShadow: isActive 
          ? `0 0 ${glowIntensity}px ${color}60, 0 0 ${glowIntensity * 2}px ${color}30`
          : `0 0 ${glowIntensity / 2}px ${color}30`
      }}
    >
      <div
        className={`absolute inset-4 rounded-full transition-all duration-500 ${
          isActive ? 'animate-spin' : ''
        }`}
        style={{
          background: `linear-gradient(45deg, ${color}, ${color}80)`,
          boxShadow: `inset 0 0 20px ${color}40`
        }}
      />
      <div className="relative z-10 text-white">
        {children}
      </div>
    </div>
  );
};
