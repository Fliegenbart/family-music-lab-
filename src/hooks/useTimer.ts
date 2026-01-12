'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export interface TimerState {
  totalSeconds: number;
  remainingSeconds: number;
  isRunning: boolean;
  isComplete: boolean;
}

export function useTimer(initialMinutes: number) {
  const [state, setState] = useState<TimerState>({
    totalSeconds: initialMinutes * 60,
    remainingSeconds: initialMinutes * 60,
    isRunning: false,
    isComplete: false
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start the timer
  const start = useCallback(() => {
    if (state.remainingSeconds <= 0) return;
    setState(prev => ({ ...prev, isRunning: true }));
  }, [state.remainingSeconds]);

  // Pause the timer
  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  // Toggle start/pause
  const toggle = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: !prev.isRunning }));
  }, []);

  // Reset the timer
  const reset = useCallback(() => {
    setState(prev => ({
      ...prev,
      remainingSeconds: prev.totalSeconds,
      isRunning: false,
      isComplete: false
    }));
  }, []);

  // Set new duration
  const setDuration = useCallback((minutes: number) => {
    setState({
      totalSeconds: minutes * 60,
      remainingSeconds: minutes * 60,
      isRunning: false,
      isComplete: false
    });
  }, []);

  // Timer tick effect
  useEffect(() => {
    if (state.isRunning && state.remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setState(prev => {
          const newRemaining = prev.remainingSeconds - 1;
          if (newRemaining <= 0) {
            return {
              ...prev,
              remainingSeconds: 0,
              isRunning: false,
              isComplete: true
            };
          }
          return {
            ...prev,
            remainingSeconds: newRemaining
          };
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, state.remainingSeconds]);

  // Format time as MM:SS
  const formatTime = useCallback((seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  // Progress percentage (0-100)
  const progress = state.totalSeconds > 0
    ? ((state.totalSeconds - state.remainingSeconds) / state.totalSeconds) * 100
    : 0;

  return {
    ...state,
    start,
    pause,
    toggle,
    reset,
    setDuration,
    formattedTime: formatTime(state.remainingSeconds),
    progress
  };
}
