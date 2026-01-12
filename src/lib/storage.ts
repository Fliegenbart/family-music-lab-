// LocalStorage persistence helper for Family Music Lab

import { AppState, DEFAULT_STATE, AppSettings } from './types';

const STORAGE_KEY = 'family-music-lab-state';

export function loadState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_STATE;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_STATE;

    const parsed = JSON.parse(saved) as AppState;
    // Merge with defaults to handle new fields
    return {
      ...DEFAULT_STATE,
      ...parsed,
      settings: {
        ...DEFAULT_STATE.settings,
        ...parsed.settings
      }
    };
  } catch {
    console.error('Failed to load state from localStorage');
    return DEFAULT_STATE;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    console.error('Failed to save state to localStorage');
  }
}

export function updateSettings(settings: Partial<AppSettings>): AppState {
  const currentState = loadState();
  const newState: AppState = {
    ...currentState,
    settings: {
      ...currentState.settings,
      ...settings
    }
  };
  saveState(newState);
  return newState;
}

export function markWeekProgress(
  week: number,
  updates: { completed?: boolean; notes?: string; sessionsCompleted?: number }
): AppState {
  const currentState = loadState();
  const currentProgress = currentState.weekProgress[week] || {
    completed: false,
    notes: '',
    sessionsCompleted: 0
  };

  const newState: AppState = {
    ...currentState,
    weekProgress: {
      ...currentState.weekProgress,
      [week]: {
        ...currentProgress,
        ...updates
      }
    }
  };
  saveState(newState);
  return newState;
}

export function setCurrentWeek(week: number): AppState {
  const currentState = loadState();
  const newState: AppState = {
    ...currentState,
    currentWeek: week
  };
  saveState(newState);
  return newState;
}

export function recordSessionCompleted(): AppState {
  const currentState = loadState();
  const week = currentState.currentWeek;
  const currentProgress = currentState.weekProgress[week] || {
    completed: false,
    notes: '',
    sessionsCompleted: 0
  };

  const newState: AppState = {
    ...currentState,
    lastSessionDate: new Date().toISOString().split('T')[0],
    weekProgress: {
      ...currentState.weekProgress,
      [week]: {
        ...currentProgress,
        sessionsCompleted: currentProgress.sessionsCompleted + 1
      }
    }
  };
  saveState(newState);
  return newState;
}

export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
