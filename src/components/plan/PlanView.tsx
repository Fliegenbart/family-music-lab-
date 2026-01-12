'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { weekPlans } from '@/data/exercises';
import { AppState } from '@/lib/types';

interface PlanViewProps {
  state: AppState;
  onWeekSelect: (week: number) => void;
  onUpdateProgress: (week: number, updates: { completed?: boolean; notes?: string }) => void;
  onClose: () => void;
}

export function PlanView({ state, onWeekSelect, onUpdateProgress, onClose }: PlanViewProps) {
  const [expandedWeek, setExpandedWeek] = useState<number | null>(state.currentWeek);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-50 to-slate-200 p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={onClose}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Zurück
        </Button>

        <h1 className="text-2xl font-bold text-gray-800">10-Wochen-Plan</h1>

        <div className="w-24" />
      </div>

      {/* Progress overview */}
      <Card className="max-w-3xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Aktuell</p>
            <p className="text-2xl font-bold text-indigo-600">Woche {state.currentWeek}</p>
          </div>
          <div className="flex gap-1">
            {weekPlans.map((_, idx) => {
              const week = idx + 1;
              const progress = state.weekProgress[week];
              const isCurrent = week === state.currentWeek;
              const isCompleted = progress?.completed;

              return (
                <div
                  key={week}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium cursor-pointer transition-all
                    ${isCompleted ? 'bg-green-500 text-white' : isCurrent ? 'bg-indigo-500 text-white ring-2 ring-indigo-300' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                  onClick={() => {
                    setExpandedWeek(week);
                    onWeekSelect(week);
                  }}
                >
                  {isCompleted ? '✓' : week}
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Week cards */}
      <div className="max-w-3xl mx-auto space-y-4">
        {weekPlans.map((plan) => {
          const progress = state.weekProgress[plan.week];
          const isExpanded = expandedWeek === plan.week;
          const isCurrent = plan.week === state.currentWeek;

          return (
            <Card
              key={plan.week}
              variant={isCurrent ? 'highlight' : 'default'}
              className={`cursor-pointer transition-all ${isExpanded ? 'ring-2 ring-indigo-400' : ''}`}
            >
              {/* Week header */}
              <div
                className="flex items-center justify-between"
                onClick={() => setExpandedWeek(isExpanded ? null : plan.week)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold
                    ${progress?.completed ? 'bg-green-500 text-white' : isCurrent ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
                    {progress?.completed ? '✓' : plan.week}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">Woche {plan.week}: {plan.title}</h3>
                    {progress?.sessionsCompleted ? (
                      <p className="text-sm text-gray-500">{progress.sessionsCompleted} Sessions absolviert</p>
                    ) : null}
                  </div>
                </div>

                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Expanded content */}
              {isExpanded && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  {/* Goals */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Ziele</h4>
                    <ul className="space-y-1">
                      {plan.goals.map((goal, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-600">
                          <span className="text-indigo-500 mt-1">•</span>
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Snack focus */}
                  <div className="mb-4 bg-orange-50 rounded-xl p-3">
                    <p className="text-orange-800 text-sm">
                      <strong>Snack-Fokus:</strong> {plan.snackFocus}
                    </p>
                  </div>

                  {/* Notes */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notizen
                    </label>
                    <textarea
                      value={progress?.notes || ''}
                      onChange={(e) => onUpdateProgress(plan.week, { notes: e.target.value })}
                      placeholder="Eigene Notizen, Ideen, Beobachtungen..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none resize-none"
                      rows={3}
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant={progress?.completed ? 'secondary' : 'primary'}
                      onClick={() => onUpdateProgress(plan.week, { completed: !progress?.completed })}
                    >
                      {progress?.completed ? 'Als nicht abgeschlossen markieren' : 'Als abgeschlossen markieren'}
                    </Button>

                    {!isCurrent && (
                      <Button variant="outline" onClick={() => onWeekSelect(plan.week)}>
                        Diese Woche starten
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
