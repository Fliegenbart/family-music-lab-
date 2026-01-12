'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Timer } from '@/components/ui/Timer';
import { ProgressionDisplay } from '@/components/ui/ChordDisplay';
import { AppSettings, MusicalKey, Exercise } from '@/lib/types';
import { getSnackExercises, getRandomExercise } from '@/data/exercises';

interface SnackModeProps {
  settings: AppSettings;
  onExit: () => void;
}

export function SnackMode({ settings, onExit }: SnackModeProps) {
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [selectedKey] = useState<MusicalKey>(settings.preferredKeys[0] || 'C');
  const [showVariants, setShowVariants] = useState(false);

  const snackExercises = getSnackExercises();

  const pickRandomSnack = useCallback(() => {
    const exercise = getRandomExercise(snackExercises);
    setCurrentExercise(exercise || null);
    setShowVariants(false);
  }, [snackExercises]);

  useEffect(() => {
    pickRandomSnack();
  }, [pickRandomSnack]);

  if (!currentExercise) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 flex items-center justify-center">
        <p>Lade Snack...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100 p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={onExit}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Zurück
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-3xl">🍿</span>
          <span className="text-xl font-bold text-orange-800">5-Min Snack</span>
        </div>

        <div className="w-24" /> {/* Spacer */}
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Timer */}
        <Card className="mb-6 text-center">
          <Timer minutes={settings.snackLengthMin} />
        </Card>

        {/* Exercise card */}
        <Card variant="highlight" className="mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-orange-500 text-white w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              {currentExercise.tags.includes('rhythm') ? '🥁' :
                currentExercise.tags.includes('harmony') ? '🎹' :
                  currentExercise.tags.includes('ear') ? '👂' : '🎵'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{currentExercise.title}</h2>
              <p className="text-gray-600">{currentExercise.durationMin} Minuten</p>
            </div>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {currentExercise.instructionsShort}
          </p>

          {currentExercise.instructionsLong && (
            <p className="text-gray-600 text-sm mb-4">
              {currentExercise.instructionsLong}
            </p>
          )}

          {/* Chord display if applicable */}
          {currentExercise.chordProgression && (
            <div className="bg-white rounded-xl p-4 mb-4">
              <ProgressionDisplay
                progression={currentExercise.chordProgression.romanOrNumbers}
                musicalKey={selectedKey}
                showFunctions={settings.showFunctionTerms}
                size="sm"
              />
            </div>
          )}

          {/* Success criteria */}
          <div className="bg-green-100 rounded-xl p-3 mb-4">
            <p className="text-green-800 text-sm">
              <strong>Geschafft wenn:</strong> {currentExercise.successCriteria}
            </p>
          </div>

          {/* Age variants toggle */}
          <button
            onClick={() => setShowVariants(!showVariants)}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
          >
            {showVariants ? 'Varianten verstecken' : 'Varianten für verschiedene Alter'}
          </button>

          {showVariants && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="bg-yellow-50 rounded-xl p-3">
                <p className="text-yellow-800 text-xs font-medium mb-1">Jüngere (7 Jahre):</p>
                <p className="text-sm text-gray-700">{currentExercise.variants.age7}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-blue-800 text-xs font-medium mb-1">Ältere (12 Jahre):</p>
                <p className="text-sm text-gray-700">{currentExercise.variants.age12}</p>
              </div>
            </div>
          )}
        </Card>

        {/* Action buttons */}
        <div className="flex justify-center gap-4">
          <Button size="xl" onClick={pickRandomSnack}>
            Nächster Snack
          </Button>
        </div>

        {/* Available snacks indicator */}
        <p className="text-center text-gray-500 text-sm mt-6">
          {snackExercises.length} Snacks verfügbar
        </p>
      </div>
    </div>
  );
}
