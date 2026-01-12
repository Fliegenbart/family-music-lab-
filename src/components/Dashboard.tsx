'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AppState } from '@/lib/types';
import { weekPlans } from '@/data/exercises';

interface DashboardProps {
  state: AppState;
  onStartSession: () => void;
  onStartSnack: () => void;
  onOpenPlan: () => void;
  onOpenSettings: () => void;
  onToggleFunctions: () => void;
}

export function Dashboard({
  state,
  onStartSession,
  onStartSnack,
  onOpenPlan,
  onOpenSettings,
  onToggleFunctions
}: DashboardProps) {
  const currentWeekPlan = weekPlans.find(w => w.week === state.currentWeek);
  const weekProgress = state.weekProgress[state.currentWeek];
  const completedWeeks = Object.values(state.weekProgress).filter(p => p?.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎵</span>
            <h1 className="text-xl font-bold text-gray-800">Family Music Lab</h1>
          </div>
          <button
            onClick={onOpenSettings}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Einstellungen"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Welcome section */}
        <Card padding="lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Hallo {state.settings.children.map(c => c.name).join(' & ')}!
              </h2>
              <p className="text-gray-600">
                Woche {state.currentWeek} von 10 • {currentWeekPlan?.title}
              </p>
            </div>

            {/* Progress ring */}
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#e5e7eb"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#6366f1"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${(completedWeeks / 10) * 176} 176`}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-indigo-600">
                  {completedWeeks}/10
                </span>
              </div>
              <div className="text-sm text-gray-500">
                <p>Wochen</p>
                <p>geschafft</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Harmony system info */}
        <Card className="bg-indigo-50 border-indigo-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔢</span>
              <div>
                <p className="font-medium text-indigo-800">Zahlen-System aktiv</p>
                <p className="text-sm text-indigo-600">Akkorde als 1-4-5-6m</p>
              </div>
            </div>
            <button
              onClick={onToggleFunctions}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
                ${state.settings.showFunctionTerms
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-indigo-600 border border-indigo-300'}`}
            >
              {state.settings.showFunctionTerms ? 'Funktionen: AN' : 'Funktionen: AUS'}
            </button>
          </div>
          {state.settings.showFunctionTerms && (
            <p className="mt-3 text-sm text-indigo-700 bg-white/50 rounded-lg p-2">
              Zweite Etage aktiv: 1 = Tonika (Zuhause), 4 = Subdominante (Ausflug), 5 = Dominante (Spannung)
            </p>
          )}
        </Card>

        {/* Main action buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Start Session */}
          <Card
            variant="highlight"
            className="cursor-pointer hover:shadow-lg transition-shadow group"
            onClick={onStartSession}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🎸
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Session starten</h3>
                <p className="text-gray-600">{state.settings.sessionLengthMin} Minuten • 4 Blöcke</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Warm-up</span>
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Harmonie</span>
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Jam</span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Recording</span>
            </div>
          </Card>

          {/* 5-Min Snack */}
          <Card
            className="cursor-pointer hover:shadow-lg transition-shadow group bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200"
            onClick={onStartSnack}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🍿
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">5-Min Snack</h3>
                <p className="text-gray-600">Schnelle Übung zwischendurch</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Current week goals */}
        {currentWeekPlan && (
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">Diese Woche: {currentWeekPlan.title}</h3>
              <Button variant="ghost" size="sm" onClick={onOpenPlan}>
                Zum Plan →
              </Button>
            </div>

            <div className="space-y-2">
              {currentWeekPlan.goals.map((goal, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-sm text-gray-500 flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-gray-700">{goal}</p>
                </div>
              ))}
            </div>

            {weekProgress?.sessionsCompleted ? (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  <span className="font-medium text-indigo-600">{weekProgress.sessionsCompleted}</span> Session(s) diese Woche absolviert
                </p>
              </div>
            ) : null}
          </Card>
        )}

        {/* Snack focus */}
        {currentWeekPlan && (
          <Card className="bg-amber-50 border-amber-200">
            <div className="flex items-center gap-3">
              <span className="text-2xl">💡</span>
              <div>
                <p className="font-medium text-amber-800">Snack-Tipp der Woche</p>
                <p className="text-amber-700">{currentWeekPlan.snackFocus}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Quick info cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card padding="sm" className="text-center">
            <p className="text-3xl mb-1">🎹</p>
            <p className="text-sm text-gray-600">Instrumente</p>
            <p className="font-medium">{state.settings.instruments.join(', ')}</p>
          </Card>
          <Card padding="sm" className="text-center">
            <p className="text-3xl mb-1">🎼</p>
            <p className="text-sm text-gray-600">Tonarten</p>
            <p className="font-medium">{state.settings.preferredKeys.join(', ')}-Dur</p>
          </Card>
        </div>
      </main>
    </div>
  );
}
