// Chord helper utilities for Family Music Lab

import { MusicalKey, CHORD_MAP, FUNCTION_TERMS, ChordProgression } from './types';

export interface ChordDisplay {
  number: string;           // "1", "4", "5", "6m"
  letter: string;           // "C", "F", "G", "Am"
  functionName?: string;    // "Tonika", "Subdominante", etc.
  feeling?: string;         // "Zuhause", "Ausflug", etc.
}

export function getChordInKey(number: string, key: MusicalKey): string {
  return CHORD_MAP[key][number] || number;
}

export function getChordDisplay(number: string, key: MusicalKey, showFunctions: boolean): ChordDisplay {
  const letter = getChordInKey(number, key);
  const func = FUNCTION_TERMS[number];

  return {
    number,
    letter,
    functionName: showFunctions ? func?.name : undefined,
    feeling: func?.feeling
  };
}

export function parseProgression(progression: string): string[] {
  // Parse "1-4-5-1" or "1-5-6m-4" into array
  return progression.split('-').map(s => s.trim());
}

export function getProgressionInKey(
  romanOrNumbers: string,
  key: MusicalKey
): { numbers: string[]; letters: string[] } {
  const numbers = parseProgression(romanOrNumbers);
  const letters = numbers.map(n => getChordInKey(n, key));
  return { numbers, letters };
}

export function formatProgressionDisplay(
  progression: ChordProgression,
  key: MusicalKey,
  showFunctions: boolean
): {
  asNumbers: string;
  asLetters: string;
  asFunctions?: string;
  asFeelings?: string;
} {
  const numbers = parseProgression(progression.romanOrNumbers);
  const letters = numbers.map(n => getChordInKey(n, key));
  const functions = showFunctions ? numbers.map(n => FUNCTION_TERMS[n]?.name || n) : undefined;
  const feelings = numbers.map(n => FUNCTION_TERMS[n]?.feeling || n);

  return {
    asNumbers: numbers.join(' - '),
    asLetters: letters.join(' - '),
    asFunctions: functions?.join(' - '),
    asFeelings: feelings.join(' - ')
  };
}

export function getChordColor(number: string): string {
  // Return Tailwind color classes for visual chord identification
  const colors: Record<string, string> = {
    '1': 'bg-green-500 text-white',     // Zuhause - grün/sicher
    '4': 'bg-blue-500 text-white',      // Ausflug - blau/offen
    '5': 'bg-orange-500 text-white',    // Spannung - orange/energetisch
    '6m': 'bg-purple-500 text-white',   // Nachdenklich - lila/emotional
    '2m': 'bg-teal-500 text-white',
    '3m': 'bg-pink-500 text-white',
    '7dim': 'bg-gray-500 text-white'
  };
  return colors[number] || 'bg-gray-400 text-white';
}

export function getKeyDisplayName(key: MusicalKey): string {
  const names: Record<MusicalKey, string> = {
    'C': 'C-Dur',
    'G': 'G-Dur',
    'D': 'D-Dur'
  };
  return names[key];
}

export const COMMON_PROGRESSIONS = [
  {
    name: 'Band-Basis',
    numbers: '1-4-5-1',
    description: 'Die einfachste Akkordfolge'
  },
  {
    name: 'Pop-Loop',
    numbers: '1-5-6m-4',
    description: 'Der berühmteste Loop der Popmusik'
  },
  {
    name: 'Balladen-Loop',
    numbers: '1-6m-4-5',
    description: 'Emotional und nachdenklich'
  },
  {
    name: 'Vier Akkorde',
    numbers: '1-4-6m-5',
    description: 'Noch eine Pop-Variante'
  }
];
