'use client';

import { useState, useEffect } from 'react';
import { SetupWizard } from '@/components/setup/SetupWizard';
import { Dashboard } from '@/components/Dashboard';
import { SessionMode } from '@/components/session/SessionMode';
import { SnackMode } from '@/components/session/SnackMode';
import { PlanView } from '@/components/plan/PlanView';
import { Settings } from '@/components/Settings';
import { useAppState } from '@/hooks/useAppState';
import { AppSettings } from '@/lib/types';
import { clearAllData } from '@/lib/storage';

type View = 'dashboard' | 'session' | 'snack' | 'plan' | 'settings';

export default function Home() {
  const {
    state,
    isLoaded,
    updateSettings,
    recordSession,
    updateWeekProgress,
    setCurrentWeek
  } = useAppState();

  const [currentView, setCurrentView] = useState<View>('dashboard');

  // Prevent hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🎵</div>
          <p className="text-gray-600 text-lg">Family Music Lab lädt...</p>
        </div>
      </div>
    );
  }

  // Show setup wizard if not completed
  if (!state.settings.setupComplete) {
    return (
      <SetupWizard
        onComplete={(settings: Partial<AppSettings>) => {
          updateSettings(settings);
        }}
      />
    );
  }

  // Session completed handler
  const handleSessionComplete = () => {
    recordSession();
    setCurrentView('dashboard');
  };

  // Reset all data
  const handleReset = () => {
    clearAllData();
    window.location.reload();
  };

  // Toggle function terms
  const handleToggleFunctions = () => {
    updateSettings({ showFunctionTerms: !state.settings.showFunctionTerms });
  };

  // Render current view
  switch (currentView) {
    case 'session':
      return (
        <SessionMode
          settings={state.settings}
          currentWeek={state.currentWeek}
          onComplete={handleSessionComplete}
          onExit={() => setCurrentView('dashboard')}
        />
      );

    case 'snack':
      return (
        <SnackMode
          settings={state.settings}
          onExit={() => setCurrentView('dashboard')}
        />
      );

    case 'plan':
      return (
        <PlanView
          state={state}
          onWeekSelect={(week) => {
            setCurrentWeek(week);
          }}
          onUpdateProgress={updateWeekProgress}
          onClose={() => setCurrentView('dashboard')}
        />
      );

    case 'settings':
      return (
        <Settings
          settings={state.settings}
          onSave={updateSettings}
          onClose={() => setCurrentView('dashboard')}
          onReset={handleReset}
        />
      );

    default:
      return (
        <Dashboard
          state={state}
          onStartSession={() => setCurrentView('session')}
          onStartSnack={() => setCurrentView('snack')}
          onOpenPlan={() => setCurrentView('plan')}
          onOpenSettings={() => setCurrentView('settings')}
          onToggleFunctions={handleToggleFunctions}
        />
      );
  }
}
