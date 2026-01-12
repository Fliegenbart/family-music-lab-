'use client';

import { useTimer } from '@/hooks/useTimer';
import { Button } from './Button';
import { useEffect } from 'react';

interface TimerProps {
  minutes: number;
  onComplete?: () => void;
  showControls?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Timer({ minutes, onComplete, showControls = true, size = 'md' }: TimerProps) {
  const timer = useTimer(minutes);

  useEffect(() => {
    if (timer.isComplete && onComplete) {
      onComplete();
    }
  }, [timer.isComplete, onComplete]);

  useEffect(() => {
    timer.setDuration(minutes);
  }, [minutes, timer.setDuration]);

  const sizes = {
    sm: 'text-3xl',
    md: 'text-5xl',
    lg: 'text-7xl'
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Time display */}
      <div className={`font-mono font-bold ${sizes[size]} ${timer.isComplete ? 'text-green-600' : timer.remainingSeconds < 60 ? 'text-orange-500' : 'text-gray-800'}`}>
        {timer.formattedTime}
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-xs h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${timer.isComplete ? 'bg-green-500' : 'bg-indigo-500'}`}
          style={{ width: `${timer.progress}%` }}
        />
      </div>

      {/* Controls */}
      {showControls && (
        <div className="flex gap-3">
          <Button
            variant={timer.isRunning ? 'secondary' : 'primary'}
            size="lg"
            onClick={timer.toggle}
          >
            {timer.isRunning ? 'Pause' : timer.isComplete ? 'Fertig!' : 'Start'}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={timer.reset}
          >
            Reset
          </Button>
        </div>
      )}

      {/* Status */}
      {timer.isComplete && (
        <div className="text-green-600 font-semibold text-lg animate-pulse">
          Zeit vorbei!
        </div>
      )}
    </div>
  );
}

// Compact timer for session steps
export function CompactTimer({ minutes, onComplete }: { minutes: number; onComplete?: () => void }) {
  const timer = useTimer(minutes);

  useEffect(() => {
    if (timer.isComplete && onComplete) {
      onComplete();
    }
  }, [timer.isComplete, onComplete]);

  useEffect(() => {
    timer.setDuration(minutes);
  }, [minutes, timer.setDuration]);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={timer.toggle}
        className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-colors ${timer.isRunning ? 'bg-orange-500 hover:bg-orange-600' : 'bg-indigo-500 hover:bg-indigo-600'}`}
      >
        {timer.isRunning ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        )}
      </button>
      <span className={`font-mono text-2xl font-bold ${timer.isComplete ? 'text-green-600' : timer.remainingSeconds < 60 ? 'text-orange-500' : 'text-gray-700'}`}>
        {timer.formattedTime}
      </span>
      <button
        onClick={timer.reset}
        className="text-gray-400 hover:text-gray-600 p-2"
        title="Reset"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  );
}
