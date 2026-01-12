'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CompactTimer } from '@/components/ui/Timer';
import { ProgressionDisplay } from '@/components/ui/ChordDisplay';
import { MusicalKey, AppSettings, Exercise, SessionBlockType, SessionStep } from '@/lib/types';
import { getKeyDisplayName } from '@/lib/chords';
import {
  exercises,
  getTemplateForWeek,
  getExerciseById,
  getExercisesByTags,
  getRandomExercise
} from '@/data/exercises';

interface SessionModeProps {
  settings: AppSettings;
  currentWeek: number;
  onComplete: () => void;
  onExit: () => void;
}

const BLOCK_LABELS: Record<SessionBlockType, { label: string; emoji: string; color: string }> = {
  warmup: { label: 'Warm-up', emoji: '🔥', color: 'bg-orange-500' },
  harmony: { label: 'Harmonie', emoji: '🎹', color: 'bg-blue-500' },
  jam: { label: 'Jam', emoji: '🎸', color: 'bg-purple-500' },
  recording: { label: 'Recording', emoji: '🎤', color: 'bg-green-500' }
};

export function SessionMode({ settings, currentWeek, onComplete, onExit }: SessionModeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<MusicalKey>(settings.preferredKeys[0] || 'C');
  const [showMore, setShowMore] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionSteps, setSessionSteps] = useState<SessionStep[]>([]);

  // Generate session steps from template
  useEffect(() => {
    const template = getTemplateForWeek(currentWeek);
    const steps: SessionStep[] = template.blocks.map(block => {
      let exercise: Exercise | undefined;

      if (block.exerciseId) {
        exercise = getExerciseById(block.exerciseId);
      }

      if (!exercise) {
        const candidates = getExercisesByTags(block.tags);
        exercise = getRandomExercise(candidates);
      }

      // Fallback
      if (!exercise) {
        exercise = exercises[0];
      }

      return {
        blockType: block.type,
        exercise,
        durationMin: block.durationMin,
        currentKey: selectedKey
      };
    });

    setSessionSteps(steps);
  }, [currentWeek, selectedKey]);

  const currentStep = sessionSteps[currentStepIndex];
  const blockInfo = currentStep ? BLOCK_LABELS[currentStep.blockType] : null;

  const handleNext = () => {
    if (currentStepIndex < sessionSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setShowMore(false);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setShowMore(false);
    }
  };

  const handleShuffle = useCallback(() => {
    if (!currentStep) return;

    const template = getTemplateForWeek(currentWeek);
    const block = template.blocks[currentStepIndex];
    const candidates = getExercisesByTags(block.tags).filter(e => e.id !== currentStep.exercise.id);
    const newExercise = getRandomExercise(candidates);

    if (newExercise) {
      const newSteps = [...sessionSteps];
      newSteps[currentStepIndex] = {
        ...currentStep,
        exercise: newExercise
      };
      setSessionSteps(newSteps);
    }
  }, [currentStep, currentStepIndex, currentWeek, sessionSteps]);

  const getVariant = (age: number): string => {
    if (!currentStep) return '';
    return age <= 9 ? currentStep.exercise.variants.age7 : currentStep.exercise.variants.age12;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const youngerChild = useMemo(() => settings.children.reduce((min, c) => c.age < min.age ? c : min, settings.children[0]), [settings.children]);
  const olderChild = useMemo(() => settings.children.reduce((max, c) => c.age > max.age ? c : max, settings.children[0]), [settings.children]);

  if (!currentStep || !blockInfo) {
    return <div className="p-8 text-center">Lade Session...</div>;
  }

  return (
    <div className={`min-h-screen bg-gray-900 text-white ${isFullscreen ? 'p-4' : 'p-4 md:p-8'}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <Button variant="ghost" onClick={onExit} className="text-gray-400 hover:text-white">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Beenden
        </Button>

        <div className="flex items-center gap-4">
          {/* Key selector */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm">Tonart:</span>
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value as MusicalKey)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
            >
              {settings.preferredKeys.map(key => (
                <option key={key} value={key}>{getKeyDisplayName(key)}</option>
              ))}
            </select>
          </div>

          <Button variant="ghost" onClick={toggleFullscreen} className="text-gray-400 hover:text-white">
            {isFullscreen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="flex justify-center gap-3 mb-8">
        {sessionSteps.map((step, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center cursor-pointer transition-all ${idx === currentStepIndex ? 'scale-110' : 'opacity-60'}`}
            onClick={() => { setCurrentStepIndex(idx); setShowMore(false); }}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${BLOCK_LABELS[step.blockType].color}`}>
              {BLOCK_LABELS[step.blockType].emoji}
            </div>
            <span className="text-xs mt-1 text-gray-400">{step.durationMin}min</span>
          </div>
        ))}
      </div>

      {/* Main content */}
      <Card variant="dark" className="max-w-3xl mx-auto">
        {/* Block header */}
        <div className={`${blockInfo.color} -m-5 mb-5 p-4 rounded-t-2xl flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{blockInfo.emoji}</span>
            <div>
              <h2 className="text-xl font-bold">{blockInfo.label}</h2>
              <p className="text-sm opacity-80">{currentStepIndex + 1} von {sessionSteps.length}</p>
            </div>
          </div>
          <CompactTimer minutes={currentStep.durationMin} />
        </div>

        {/* Exercise title */}
        <h3 className="text-2xl font-bold mb-4">{currentStep.exercise.title}</h3>

        {/* Instructions */}
        <div className="bg-gray-700 rounded-xl p-4 mb-6">
          <p className="text-lg leading-relaxed">{currentStep.exercise.instructionsShort}</p>

          {currentStep.exercise.instructionsLong && (
            <div className="mt-4">
              {showMore ? (
                <div className="text-gray-300 mt-3 pt-3 border-t border-gray-600">
                  {currentStep.exercise.instructionsLong}
                </div>
              ) : null}
              <button
                onClick={() => setShowMore(!showMore)}
                className="text-indigo-400 hover:text-indigo-300 text-sm mt-2"
              >
                {showMore ? 'Weniger anzeigen' : 'Mehr anzeigen...'}
              </button>
            </div>
          )}
        </div>

        {/* Chord progression if available */}
        {currentStep.exercise.chordProgression && (
          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-3">Akkordfolge in {getKeyDisplayName(selectedKey)}:</p>
            <ProgressionDisplay
              progression={currentStep.exercise.chordProgression.romanOrNumbers}
              musicalKey={selectedKey}
              showFunctions={settings.showFunctionTerms}
              size="md"
            />
          </div>
        )}

        {/* Success criteria */}
        <div className="bg-green-900/30 border border-green-700 rounded-xl p-4 mb-6">
          <p className="text-green-400 font-medium text-sm mb-1">Ziel erreicht wenn:</p>
          <p>{currentStep.exercise.successCriteria}</p>
        </div>

        {/* Age adaptations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-yellow-900/30 border border-yellow-700 rounded-xl p-4">
            <p className="text-yellow-400 font-medium text-sm mb-1">
              Für {youngerChild.name} ({youngerChild.age}):
            </p>
            <p className="text-sm">{getVariant(youngerChild.age)}</p>
          </div>
          <div className="bg-blue-900/30 border border-blue-700 rounded-xl p-4">
            <p className="text-blue-400 font-medium text-sm mb-1">
              Für {olderChild.name} ({olderChild.age}):
            </p>
            <p className="text-sm">{getVariant(olderChild.age)}</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            variant="outline"
            size="lg"
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            Zurück
          </Button>

          <Button variant="secondary" size="lg" onClick={handleShuffle}>
            Andere Idee
          </Button>

          <Button size="lg" onClick={handleNext}>
            {currentStepIndex === sessionSteps.length - 1 ? 'Session beenden' : 'Weiter'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
