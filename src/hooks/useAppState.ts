'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppState, AppSettings, DEFAULT_STATE } from '@/lib/types';
import { loadState, saveState, updateSettings as storageUpdateSettings, recordSessionCompleted as storageRecordSession, markWeekProgress as storageMarkWeekProgress, setCurrentWeek as storageSetCurrentWeek } from '@/lib/storage';

export function useAppState() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setIsLoaded(true);
  }, []);

  // Update settings
  const updateSettings = useCallback((settings: Partial<AppSettings>) => {
    const newState = storageUpdateSettings(settings);
    setState(newState);
  }, []);

  // Mark setup complete
  const completeSetup = useCallback(() => {
    updateSettings({ setupComplete: true });
  }, [updateSettings]);

  // Record session completed
  const recordSession = useCallback(() => {
    const newState = storageRecordSession();
    setState(newState);
  }, []);

  // Update week progress
  const updateWeekProgress = useCallback((
    week: number,
    updates: { completed?: boolean; notes?: string; sessionsCompleted?: number }
  ) => {
    const newState = storageMarkWeekProgress(week, updates);
    setState(newState);
  }, []);

  // Set current week
  const setCurrentWeek = useCallback((week: number) => {
    const newState = storageSetCurrentWeek(week);
    setState(newState);
  }, []);

  // Save full state
  const saveFullState = useCallback((newState: AppState) => {
    saveState(newState);
    setState(newState);
  }, []);

  return {
    state,
    isLoaded,
    updateSettings,
    completeSetup,
    recordSession,
    updateWeekProgress,
    setCurrentWeek,
    saveFullState
  };
}
