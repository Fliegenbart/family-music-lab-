// Family Music Lab - TypeScript Types

export type Instrument = 'piano' | 'drums' | 'guitar';

export type ExerciseTag = 'rhythm' | 'harmony' | 'jam' | 'ear' | 'dynamics' | 'warmup' | 'recording';

export type SessionBlockType = 'warmup' | 'harmony' | 'jam' | 'recording';

export type MusicalKey = 'C' | 'G' | 'D';

export type SongGenre = 'pop' | 'kids' | 'classic' | 'german' | 'film';

export interface SongExample {
  id: string;
  title: string;
  artist: string;
  progression: string;      // z.B. "1-5-6m-4"
  spotifyUrl?: string;
  youtubeUrl?: string;
  note?: string;            // z.B. "Refrain", "Strophe"
  genre: SongGenre;
  kidFriendly?: boolean;    // geeignet für Kinder
}

export interface ChordProgression {
  romanOrNumbers: string; // e.g., "1-4-5-1"
  inC: string;           // e.g., "C-F-G-C"
  inG?: string;          // e.g., "G-C-D-G"
  inD?: string;          // e.g., "D-G-A-D"
}

export interface Exercise {
  id: string;
  title: string;
  durationMin: number;
  instruments: Instrument[];
  tags: ExerciseTag[];
  instructionsShort: string;
  instructionsLong?: string;
  variants: {
    age7: string;
    age12: string;
  };
  successCriteria: string;
  keyAware?: boolean;
  chordProgression?: ChordProgression;
}

export interface SessionStep {
  blockType: SessionBlockType;
  exercise: Exercise;
  durationMin: number;
  currentKey: MusicalKey;
}

export interface SessionTemplate {
  id: string;
  name: string;
  description: string;
  weekRange?: string; // e.g., "1-2"
  blocks: {
    type: SessionBlockType;
    durationMin: number;
    tags: ExerciseTag[];
    exerciseId?: string; // specific exercise, or pick by tags
  }[];
}

export interface WeekPlan {
  week: number;
  title: string;
  goals: string[];
  sessionTemplateIds: string[];
  snackFocus: string;
  completed?: boolean;
  notes?: string;
}

export interface Child {
  name: string;
  age: number;
}

export interface AppSettings {
  children: Child[];
  instruments: Instrument[];
  sessionLengthMin: number;
  snackLengthMin: number;
  preferredKeys: MusicalKey[];
  showFunctionTerms: boolean; // Tonika/Subdominante/Dominante toggle
  setupComplete: boolean;
}

export interface AppState {
  settings: AppSettings;
  currentWeek: number;
  weekProgress: Record<number, {
    completed: boolean;
    notes: string;
    sessionsCompleted: number;
  }>;
  lastSessionDate?: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  children: [
    { name: 'Kind 1', age: 7 },
    { name: 'Kind 2', age: 12 }
  ],
  instruments: ['piano', 'drums'],
  sessionLengthMin: 45,
  snackLengthMin: 5,
  preferredKeys: ['C', 'G'],
  showFunctionTerms: false,
  setupComplete: false
};

export const DEFAULT_STATE: AppState = {
  settings: DEFAULT_SETTINGS,
  currentWeek: 1,
  weekProgress: {},
  lastSessionDate: undefined
};

// Chord mappings per key
export const CHORD_MAP: Record<MusicalKey, Record<string, string>> = {
  C: {
    '1': 'C',
    '2m': 'Dm',
    '3m': 'Em',
    '4': 'F',
    '5': 'G',
    '6m': 'Am',
    '7dim': 'Bdim'
  },
  G: {
    '1': 'G',
    '2m': 'Am',
    '3m': 'Bm',
    '4': 'C',
    '5': 'D',
    '6m': 'Em',
    '7dim': 'F#dim'
  },
  D: {
    '1': 'D',
    '2m': 'Em',
    '3m': 'F#m',
    '4': 'G',
    '5': 'A',
    '6m': 'Bm',
    '7dim': 'C#dim'
  }
};

// Function terms (German)
export const FUNCTION_TERMS: Record<string, { name: string; feeling: string }> = {
  '1': { name: 'Tonika', feeling: 'Zuhause' },
  '4': { name: 'Subdominante', feeling: 'Ausflug' },
  '5': { name: 'Dominante', feeling: 'Spannung' },
  '6m': { name: 'Tonikaparallele', feeling: 'Nachdenklich/Filmisch' }
};
