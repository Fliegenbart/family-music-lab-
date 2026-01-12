import { Exercise, SessionTemplate, WeekPlan, ExerciseTag } from '@/lib/types';

// ============================================
// EXERCISES DATABASE
// ============================================

export const exercises: Exercise[] = [
  // ============ WARMUP / RHYTHM EXERCISES ============
  {
    id: 'warmup-clap-24',
    title: 'Klatschen auf 2 & 4',
    durationMin: 5,
    instruments: ['drums', 'piano'],
    tags: ['warmup', 'rhythm'],
    instructionsShort: 'Alle klatschen zusammen auf Zählzeit 2 und 4. Eltern zählen laut: "1-KLATSCH-3-KLATSCH".',
    instructionsLong: 'Startet langsam und steigert das Tempo. Wenn es sitzt, darf einer auf der 1 stampfen. Wechselt euch ab, wer zählt.',
    variants: {
      age7: 'Nur auf 2 klatschen, nicht auf 4. Eltern machen die 4 mit.',
      age12: 'Klatschen auf 2 & 4, zusätzlich mit dem Fuß auf 1 stampfen.'
    },
    successCriteria: '8 Takte durchhalten ohne aus dem Rhythmus zu kommen.'
  },
  {
    id: 'warmup-call-response',
    title: 'Call & Response',
    durationMin: 6,
    instruments: ['drums', 'piano'],
    tags: ['warmup', 'rhythm'],
    instructionsShort: 'Einer klatscht 2 Takte vor (Call), alle anderen klatschen nach (Response). Reihum wechseln.',
    instructionsLong: 'Startet mit einfachen Rhythmen (Viertelnoten). Wer möchte, darf Achtelnoten einbauen. Der Caller darf auch auf den Oberschenkeln trommeln.',
    variants: {
      age7: 'Nur 1 Takt vorgeben, sehr einfache Rhythmen.',
      age12: 'Komplexere Rhythmen mit Synkopen, kann auch Stops einbauen.'
    },
    successCriteria: 'Jeder war einmal der "Caller" und die Gruppe hat es nachgemacht.'
  },
  {
    id: 'warmup-stop-go',
    title: 'Stop & Go',
    durationMin: 5,
    instruments: ['drums', 'piano', 'guitar'],
    tags: ['warmup', 'rhythm', 'dynamics'],
    instructionsShort: 'Alle spielen frei. Bei "STOP!" sofort aufhören. Bei "GO!" weiterspielen.',
    instructionsLong: 'Eltern rufen anfangs. Später darf jeder rufen. Bonus: Auch "LEISE!" und "LAUT!" einführen.',
    variants: {
      age7: 'Nur STOP und GO. Längere Pausen zwischen den Kommandos.',
      age12: 'Zusätzlich LEISE/LAUT und LANGSAM/SCHNELL.'
    },
    successCriteria: 'Bei STOP sind alle innerhalb von 1 Sekunde still.'
  },
  {
    id: 'warmup-tempo-detective',
    title: 'Tempo-Detektiv',
    durationMin: 5,
    instruments: ['drums', 'piano'],
    tags: ['warmup', 'rhythm', 'ear'],
    instructionsShort: 'Metronom/Click an (60-80 BPM). Aufgabe: "Wo ist die 1?" - Alle klatschen nur auf die 1.',
    instructionsLong: 'Startet ohne dass jemand zählt. Wer findet als erstes die 1? Dann gemeinsam klatschen.',
    variants: {
      age7: 'Eltern zeigen zuerst, wo die 1 ist. Dann mitmachen.',
      age12: 'Ohne Hilfe finden, dann auch die 3 dazu klatschen.'
    },
    successCriteria: 'Alle klatschen synchron auf die 1.'
  },

  // ============ HARMONY / PIANO EXERCISES ============
  {
    id: 'harmony-145',
    title: 'Die Basis: 1-4-5',
    durationMin: 10,
    instruments: ['piano'],
    tags: ['harmony'],
    instructionsShort: 'Lernt die drei wichtigsten Akkorde: 1 (Zuhause), 4 (Ausflug), 5 (Spannung). Spielt sie nacheinander.',
    instructionsLong: 'In C-Dur: C-F-G. Jeder probiert einmal jeden Akkord. Dann zusammen: 1-1-4-1-5-5-1-1 (je ein Takt).',
    variants: {
      age7: 'Nur 1 und 5 spielen. Der andere Akkord kommt später.',
      age12: 'Alle drei Akkorde plus Umkehrungen für F (A-C-F statt F-A-C).'
    },
    successCriteria: 'Jeder kann die 3 Akkorde in der richtigen Reihenfolge spielen.',
    keyAware: true,
    chordProgression: {
      romanOrNumbers: '1-4-5-1',
      inC: 'C-F-G-C',
      inG: 'G-C-D-G',
      inD: 'D-G-A-D'
    }
  },
  {
    id: 'harmony-pop-loop',
    title: 'Der Pop-Loop: 1-5-6m-4',
    durationMin: 12,
    instruments: ['piano'],
    tags: ['harmony'],
    instructionsShort: 'Die berühmteste Akkordfolge der Popmusik! 1-5-6m-4 (Zuhause-Spannung-Nachdenklich-Ausflug).',
    instructionsLong: 'In C: C-G-Am-F. Spielt jeden Akkord 4 Schläge. Das ist der Loop aus "Let It Be", "No Woman No Cry" und hundert anderen Songs.',
    variants: {
      age7: 'Nur 1 und 4 spielen. Die anderen Akkorde übernimmt jemand anders.',
      age12: 'Ganzer Loop plus: Am als Umkehrung (C-E-A), verschiedene Rhythmen probieren.'
    },
    successCriteria: 'Der Loop läuft 4x durch ohne Pause.',
    keyAware: true,
    chordProgression: {
      romanOrNumbers: '1-5-6m-4',
      inC: 'C-G-Am-F',
      inG: 'G-D-Em-C',
      inD: 'D-A-Bm-G'
    }
  },
  {
    id: 'harmony-pop-variant',
    title: 'Pop-Loop Variante: 1-6m-4-5',
    durationMin: 10,
    instruments: ['piano'],
    tags: ['harmony'],
    instructionsShort: 'Eine andere Reihenfolge des Pop-Loops: 1-6m-4-5. Klingt nach Ballade!',
    instructionsLong: 'In C: C-Am-F-G. Probiert es langsam und gefühlvoll. Passt super zu traurigen oder nachdenklichen Songs.',
    variants: {
      age7: 'Spielt nur C und F mit ganzen Noten (4 Schläge halten).',
      age12: 'Mit Arpeggios: statt Akkord die Töne nacheinander spielen.'
    },
    successCriteria: 'Emotional klingen! Einer singt oder summt eine Melodie dazu.',
    keyAware: true,
    chordProgression: {
      romanOrNumbers: '1-6m-4-5',
      inC: 'C-Am-F-G',
      inG: 'G-Em-C-D',
      inD: 'D-Bm-G-A'
    }
  },
  {
    id: 'harmony-chord-blitz',
    title: 'Akkord-Blitz',
    durationMin: 5,
    instruments: ['piano'],
    tags: ['harmony', 'ear'],
    instructionsShort: 'Quiz: Ein Akkord wird gespielt. Wer ruft als erstes die richtige Zahl (1, 4, 5 oder 6m)?',
    instructionsLong: 'Eltern spielen einen Akkord, Kinder raten. Dann tauschen. Punkte sammeln!',
    variants: {
      age7: 'Nur zwischen 1 und 5 unterscheiden.',
      age12: 'Alle vier Akkorde (1, 4, 5, 6m) plus Bonus für Akkordname (z.B. "Am").'
    },
    successCriteria: '5 richtige Antworten in Folge.',
    keyAware: true
  },

  // ============ JAM / BAND EXERCISES ============
  {
    id: 'jam-basic-band',
    title: 'Band-Basis: Erste Jam',
    durationMin: 15,
    instruments: ['piano', 'drums'],
    tags: ['jam'],
    instructionsShort: 'Piano spielt 1-4-5-1 Loop. Drums spielen einfachen Beat (Kick auf 1&3, Snare auf 2&4). Los gehts!',
    instructionsLong: 'Startet langsam (70 BPM). Piano spielt jeden Akkord 4 Schläge. Drums halten den Groove. Nach 2 Minuten: Wechseln!',
    variants: {
      age7: 'Am Piano nur die Grundtöne spielen (C-F-G), nicht volle Akkorde. Drums: nur Kick auf 1.',
      age12: 'Piano mit Rhythmus-Variationen. Drums: Hi-Hat dazu, Fills am Ende von 4 Takten.'
    },
    successCriteria: '2 Minuten durchspielen, dann sauber aufhören auf der 1.',
    keyAware: true,
    chordProgression: {
      romanOrNumbers: '1-4-5-1',
      inC: 'C-F-G-C',
      inG: 'G-C-D-G'
    }
  },
  {
    id: 'jam-pop-session',
    title: 'Pop-Session',
    durationMin: 18,
    instruments: ['piano', 'drums', 'guitar'],
    tags: ['jam'],
    instructionsShort: 'Der 1-5-6m-4 Loop als Band! Piano Akkorde, Drums Beat, optional: Gitarre Grundtöne oder Eltern Bass.',
    instructionsLong: 'Legt die Rollen fest: Wer macht was? Zählt ein (1-2-3-4) und los! Nach jeder Runde (4x durch den Loop): kurz stoppen, Feedback, weiter.',
    variants: {
      age7: 'Piano: nur 1 und 4 Akkord. Darf auch nur Grundton spielen.',
      age12: 'Produzenten-Rolle: Sagt an, wann leiser/lauter, wann Pause kommt, baut Breaks ein.'
    },
    successCriteria: 'Der Loop klingt wie ein echtes Lied! Bonus: Jemand summt eine Melodie.',
    keyAware: true,
    chordProgression: {
      romanOrNumbers: '1-5-6m-4',
      inC: 'C-G-Am-F',
      inG: 'G-D-Em-C'
    }
  },
  {
    id: 'jam-dynamics',
    title: 'Dynamik-Jam: Leise & Laut',
    durationMin: 12,
    instruments: ['piano', 'drums'],
    tags: ['jam', 'dynamics'],
    instructionsShort: 'Spielt einen Loop. Einer ist der "Dynamik-Chef" und zeigt mit der Hand: hoch = laut, runter = leise.',
    instructionsLong: 'Startet leise. Der Chef hebt langsam die Hand. Alle werden lauter. Dann wieder runter. Wechselt den Chef!',
    variants: {
      age7: 'Ist der Dynamik-Chef! Einfacher Loop, nur zwei Stufen (leise/laut).',
      age12: 'Spielt UND gibt Dynamik-Zeichen. Kann auch "Stopp" und "Break" einbauen.'
    },
    successCriteria: 'Die Lautstärke folgt wirklich der Hand. Am Ende: dramatisches Crescendo!'
  },

  // ============ SNACK EXERCISES (5 min) ============
  {
    id: 'snack-rhythm-dice',
    title: 'Rhythmus-Würfel',
    durationMin: 5,
    instruments: ['drums', 'piano'],
    tags: ['rhythm', 'warmup'],
    instructionsShort: 'Call & Response klatschen. Einer klatscht 2 Takte, alle anderen klatschen nach.',
    variants: {
      age7: 'Nur 1 Takt, einfache Rhythmen.',
      age12: 'Mit Synkopen und komplexeren Mustern.'
    },
    successCriteria: 'Jeder war einmal dran.'
  },
  {
    id: 'snack-chord-quiz',
    title: 'Akkord-Blitz',
    durationMin: 5,
    instruments: ['piano'],
    tags: ['harmony', 'ear'],
    instructionsShort: 'Akkord wird gezeigt (C/F/G/Am). Wer ruft zuerst die richtige Zahl (1/4/5/6m)?',
    variants: {
      age7: 'Nur 1 und 5.',
      age12: 'Alle Akkorde plus Bonuspunkte für den Buchstabennamen.'
    },
    successCriteria: '5 richtige Antworten in Folge.',
    keyAware: true
  },
  {
    id: 'snack-sound-explorer',
    title: 'Sound-Entdecker',
    durationMin: 5,
    instruments: ['piano', 'drums', 'guitar'],
    tags: ['ear', 'dynamics'],
    instructionsShort: '60 Sekunden: Findet den "hässlichsten" Sound! Dann 60 Sekunden: den "schönsten" Sound. Alles erlaubt!',
    variants: {
      age7: 'Sucht wilde, verrückte Sounds. Spaß haben!',
      age12: 'Erklärt, WARUM der Sound schön/hässlich klingt.'
    },
    successCriteria: 'Jeder hat mindestens einen Sound gefunden und vorgeführt.'
  },
  {
    id: 'snack-pentatonic-impro',
    title: 'Schwarze-Tasten-Magie',
    durationMin: 5,
    instruments: ['piano'],
    tags: ['harmony', 'jam'],
    instructionsShort: 'Kind spielt NUR schwarze Tasten (Pentatonik - klingt immer gut!). Eltern halten einen Akkord als "Teppich".',
    instructionsLong: 'Eltern spielen z.B. einen Gb-Dur oder Eb-Moll. Kind improvisiert frei auf den schwarzen Tasten. Tauschen!',
    variants: {
      age7: 'Frei drauflos spielen! Alles klingt gut.',
      age12: 'Versucht, eine kleine Melodie zu bauen. Wiederholungen einbauen.'
    },
    successCriteria: '30 Sekunden durchgehend improvisiert.'
  },
  {
    id: 'snack-find-the-one',
    title: 'Wo ist die 1?',
    durationMin: 5,
    instruments: ['drums', 'piano'],
    tags: ['rhythm', 'ear'],
    instructionsShort: 'Metronom an (ohne zu zählen). Wer findet zuerst die 1? Klatscht darauf!',
    variants: {
      age7: 'Eltern helfen durch Nicken.',
      age12: 'Ohne Hilfe, dann auch auf 3 klatschen.'
    },
    successCriteria: 'Alle klatschen synchron auf die 1.'
  },

  // ============ RECORDING EXERCISES ============
  {
    id: 'recording-mini',
    title: 'Mini-Recording',
    durationMin: 3,
    instruments: ['piano', 'drums', 'guitar'],
    tags: ['recording'],
    instructionsShort: 'Handy raus! Nehmt 20-30 Sekunden auf. Hört es euch an. Frage: "Was war cool?"',
    instructionsLong: 'Einer drückt Aufnahme, alle anderen spielen. Nicht perfekt sein müssen! Danach zusammen anhören und einen Titel vergeben.',
    variants: {
      age7: 'Einfach mitspielen und Spaß haben.',
      age12: 'Darf die Aufnahme "produzieren": Sagt an, wann Start, wann Ende.'
    },
    successCriteria: 'Eine Aufnahme existiert und hat einen Namen bekommen!'
  },
  {
    id: 'recording-reflection',
    title: 'Cool-Check',
    durationMin: 2,
    instruments: ['piano', 'drums', 'guitar'],
    tags: ['recording'],
    instructionsShort: 'Nach dem Anhören: Jeder sagt EINE Sache, die cool war. Keine Kritik!',
    variants: {
      age7: 'Was hat am meisten Spaß gemacht?',
      age12: 'Was würdest du beim nächsten Mal anders machen?'
    },
    successCriteria: 'Jeder hat etwas Positives gesagt.'
  },

  // ============ EAR TRAINING ============
  {
    id: 'ear-1-vs-5',
    title: 'Akkord-Ohren: 1 oder 5?',
    durationMin: 8,
    instruments: ['piano'],
    tags: ['ear', 'harmony'],
    instructionsShort: 'Eltern spielen entweder 1 oder 5. Kinder (Augen zu!) raten: Zuhause (1) oder Spannung (5)?',
    instructionsLong: 'Der 5er-Akkord will immer "nach Hause" zurück. Spielt 5→1 um das Gefühl zu zeigen.',
    variants: {
      age7: 'Nur Grundtöne spielen (C oder G), nicht volle Akkorde.',
      age12: 'Volle Akkorde, später auch 6m dazu (der "traurige").'
    },
    successCriteria: '8 von 10 richtig erraten.',
    keyAware: true
  },
  {
    id: 'ear-find-chord',
    title: 'Ohr findet Akkord',
    durationMin: 10,
    instruments: ['piano'],
    tags: ['ear', 'harmony'],
    instructionsShort: 'Eltern summen/singen einen bekannten Song (z.B. "Happy Birthday"). Kinder suchen die passenden Akkorde.',
    instructionsLong: 'Startet mit Songs, die nur 1-4-5 brauchen. Tipps geben: "Jetzt klingt es nach Spannung..."',
    variants: {
      age7: 'Eltern geben starke Hinweise. Nur 1 und 5 zur Auswahl.',
      age12: 'Weniger Hinweise. Darf alle Akkorde durchprobieren.'
    },
    successCriteria: 'Mindestens 2 Akkordwechsel richtig gefunden.',
    keyAware: true
  }
];

// ============================================
// SESSION TEMPLATES
// ============================================

export const sessionTemplates: SessionTemplate[] = [
  {
    id: 'template-start',
    name: 'Startwoche Session',
    description: 'Perfekt für den Anfang: Groove-Basis + erste Akkorde',
    weekRange: '1-2',
    blocks: [
      { type: 'warmup', durationMin: 6, tags: ['warmup', 'rhythm'] },
      { type: 'harmony', durationMin: 12, tags: ['harmony'], exerciseId: 'harmony-145' },
      { type: 'jam', durationMin: 18, tags: ['jam'], exerciseId: 'jam-basic-band' },
      { type: 'recording', durationMin: 3, tags: ['recording'] }
    ]
  },
  {
    id: 'template-pop-loop',
    name: 'Pop-Loop Session',
    description: 'Der berühmte 4-Akkord-Loop',
    weekRange: '3-4',
    blocks: [
      { type: 'warmup', durationMin: 5, tags: ['warmup', 'rhythm'], exerciseId: 'warmup-stop-go' },
      { type: 'harmony', durationMin: 12, tags: ['harmony'], exerciseId: 'harmony-pop-loop' },
      { type: 'jam', durationMin: 20, tags: ['jam'], exerciseId: 'jam-pop-session' },
      { type: 'recording', durationMin: 3, tags: ['recording'] }
    ]
  },
  {
    id: 'template-ear-dynamics',
    name: 'Ohr & Dynamik Session',
    description: 'Fokus auf Hören und Lautstärke',
    weekRange: '5-6',
    blocks: [
      { type: 'warmup', durationMin: 5, tags: ['warmup', 'ear'] },
      { type: 'harmony', durationMin: 10, tags: ['ear', 'harmony'], exerciseId: 'ear-1-vs-5' },
      { type: 'jam', durationMin: 18, tags: ['jam', 'dynamics'], exerciseId: 'jam-dynamics' },
      { type: 'recording', durationMin: 3, tags: ['recording'] }
    ]
  },
  {
    id: 'template-song-week',
    name: 'Song-of-the-Week Session',
    description: 'Ein echtes Lied vereinfacht nachspielen',
    weekRange: '7-8',
    blocks: [
      { type: 'warmup', durationMin: 5, tags: ['warmup', 'rhythm'] },
      { type: 'harmony', durationMin: 12, tags: ['ear', 'harmony'], exerciseId: 'ear-find-chord' },
      { type: 'jam', durationMin: 20, tags: ['jam'] },
      { type: 'recording', durationMin: 3, tags: ['recording'] }
    ]
  },
  {
    id: 'template-own-song',
    name: 'Eigener Song Session',
    description: 'Komponiert euer eigenes Stück!',
    weekRange: '9-10',
    blocks: [
      { type: 'warmup', durationMin: 5, tags: ['warmup'] },
      { type: 'harmony', durationMin: 10, tags: ['harmony'] },
      { type: 'jam', durationMin: 22, tags: ['jam'] },
      { type: 'recording', durationMin: 3, tags: ['recording'] }
    ]
  }
];

// ============================================
// 10-WEEK PLAN
// ============================================

export const weekPlans: WeekPlan[] = [
  {
    week: 1,
    title: 'Groove & 1-4-5',
    goals: [
      'Klatschen auf 2 & 4 beherrschen',
      'Die drei Basis-Akkorde (1-4-5) kennenlernen',
      'Erste 30-Sekunden Bandaufnahme in C-Dur'
    ],
    sessionTemplateIds: ['template-start', 'template-start'],
    snackFocus: 'Rhythmus-Würfel & Akkord-Blitz'
  },
  {
    week: 2,
    title: 'Groove festigen',
    goals: [
      'Call & Response flüssig',
      '1-4-5 in G-Dur probieren',
      'Jam länger durchhalten (2 Minuten)'
    ],
    sessionTemplateIds: ['template-start', 'template-start'],
    snackFocus: 'Tempo-Detektiv'
  },
  {
    week: 3,
    title: '6m dazu - der Filmakkord',
    goals: [
      'Den 6m-Akkord (nachdenklich) kennenlernen',
      'Pop-Loop 1-5-6m-4 spielen können',
      'Unterschied 1 vs 6m hören'
    ],
    sessionTemplateIds: ['template-pop-loop', 'template-start'],
    snackFocus: 'Schwarze-Tasten-Magie'
  },
  {
    week: 4,
    title: 'Pop-Loop meistern',
    goals: [
      'Pop-Loop flüssig spielen',
      'Eigene Melodie summen/singen dazu',
      '1-Minuten Aufnahme des Loops'
    ],
    sessionTemplateIds: ['template-pop-loop', 'template-pop-loop'],
    snackFocus: 'Sound-Entdecker'
  },
  {
    week: 5,
    title: 'Ohren trainieren',
    goals: [
      'Akkorde 1 vs 5 am Klang erkennen',
      'Dynamik bewusst einsetzen (leise/laut)',
      'Erste Fills/Breaks in der Jam'
    ],
    sessionTemplateIds: ['template-ear-dynamics', 'template-pop-loop'],
    snackFocus: 'Akkord-Blitz intensiv'
  },
  {
    week: 6,
    title: 'Dynamik & Ausdruck',
    goals: [
      'Crescendo/Decrescendo als Band spielen',
      'Akkorde nach Gehör finden (einfache Songs)',
      'Produzent-Rolle ausprobieren'
    ],
    sessionTemplateIds: ['template-ear-dynamics', 'template-ear-dynamics'],
    snackFocus: 'Wo ist die 1?'
  },
  {
    week: 7,
    title: 'Song of the Week I',
    goals: [
      'Einen echten Song aussuchen',
      'Akkorde raushören (mit Hilfe)',
      'Strophe nachspielen können'
    ],
    sessionTemplateIds: ['template-song-week', 'template-pop-loop'],
    snackFocus: 'Ohr-Training'
  },
  {
    week: 8,
    title: 'Song of the Week II',
    goals: [
      'Strophe + Refrain spielen',
      'Eigene Variation einbauen',
      'Performance-Aufnahme machen'
    ],
    sessionTemplateIds: ['template-song-week', 'template-song-week'],
    snackFocus: 'Performance-Vorbereitung'
  },
  {
    week: 9,
    title: 'Eigenes Stück I',
    goals: [
      'Akkordfolge für eigenen Song wählen',
      'Form festlegen: Intro - A - B - Ende',
      'Text-/Melodie-Ideen sammeln'
    ],
    sessionTemplateIds: ['template-own-song', 'template-pop-loop'],
    snackFocus: 'Sound-Entdecker für Inspiration'
  },
  {
    week: 10,
    title: 'Eigenes Stück II - Finale!',
    goals: [
      'Eigenes Stück durchspielen',
      'Finale Aufnahme machen',
      'Titel und "Album-Cover" (Zeichnung) erstellen'
    ],
    sessionTemplateIds: ['template-own-song', 'template-own-song'],
    snackFocus: 'Generalprobe & Aufnahme'
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function getExercisesByTags(tags: ExerciseTag[]): Exercise[] {
  return exercises.filter(e => tags.some(tag => e.tags.includes(tag)));
}

export function getSnackExercises(): Exercise[] {
  return exercises.filter(e => e.durationMin <= 5);
}

export function getExercisesForBlock(blockType: string, tags: ExerciseTag[]): Exercise[] {
  return exercises.filter(e =>
    tags.some(tag => e.tags.includes(tag)) &&
    (blockType === 'warmup' ? e.durationMin <= 8 : true)
  );
}

export function getRandomExercise(fromList: Exercise[]): Exercise | undefined {
  if (fromList.length === 0) return undefined;
  return fromList[Math.floor(Math.random() * fromList.length)];
}

export function getTemplateById(id: string): SessionTemplate | undefined {
  return sessionTemplates.find(t => t.id === id);
}

export function getTemplateForWeek(week: number): SessionTemplate {
  if (week <= 2) return sessionTemplates[0]; // template-start
  if (week <= 4) return sessionTemplates[1]; // template-pop-loop
  if (week <= 6) return sessionTemplates[2]; // template-ear-dynamics
  if (week <= 8) return sessionTemplates[3]; // template-song-week
  return sessionTemplates[4]; // template-own-song
}

export function getWeekPlan(week: number): WeekPlan | undefined {
  return weekPlans.find(w => w.week === week);
}
