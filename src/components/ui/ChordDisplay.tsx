'use client';

import { MusicalKey } from '@/lib/types';
import { getChordDisplay, getChordColor } from '@/lib/chords';

interface ChordDisplayProps {
  number: string;
  musicalKey: MusicalKey;
  showFunctions: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ChordDisplay({ number, musicalKey, showFunctions, size = 'md' }: ChordDisplayProps) {
  const chord = getChordDisplay(number, musicalKey, showFunctions);
  const colorClass = getChordColor(number);

  const sizes = {
    sm: 'w-16 h-16 text-lg',
    md: 'w-24 h-24 text-2xl',
    lg: 'w-32 h-32 text-3xl'
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${sizes[size]} ${colorClass} rounded-xl flex flex-col items-center justify-center font-bold shadow-lg`}>
        <span className="text-3xl">{chord.number}</span>
        <span className="text-sm opacity-90">{chord.letter}</span>
      </div>
      {chord.feeling && (
        <span className="text-xs text-gray-500">{chord.feeling}</span>
      )}
      {showFunctions && chord.functionName && (
        <span className="text-xs text-indigo-600 font-medium">{chord.functionName}</span>
      )}
    </div>
  );
}

interface ProgressionDisplayProps {
  progression: string; // e.g., "1-4-5-1"
  musicalKey: MusicalKey;
  showFunctions: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgressionDisplay({ progression, musicalKey, showFunctions, size = 'md' }: ProgressionDisplayProps) {
  const chords = progression.split('-').map(s => s.trim());

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {chords.map((chord, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <ChordDisplay
            number={chord}
            musicalKey={musicalKey}
            showFunctions={showFunctions}
            size={size}
          />
          {idx < chords.length - 1 && (
            <span className="text-gray-400 text-2xl">→</span>
          )}
        </div>
      ))}
    </div>
  );
}
