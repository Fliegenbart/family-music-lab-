'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AppSettings, Instrument, MusicalKey, Child } from '@/lib/types';

interface SetupWizardProps {
  onComplete: (settings: Partial<AppSettings>) => void;
}

export function SetupWizard({ onComplete }: SetupWizardProps) {
  const [step, setStep] = useState(0);
  const [children, setChildren] = useState<Child[]>([
    { name: 'Kind 1', age: 7 },
    { name: 'Kind 2', age: 12 }
  ]);
  const [instruments, setInstruments] = useState<Instrument[]>(['piano', 'drums']);
  const [preferredKeys, setPreferredKeys] = useState<MusicalKey[]>(['C', 'G']);

  const steps = [
    { title: 'Willkommen!', icon: '🎵' },
    { title: 'Eure Kinder', icon: '👨‍👩‍👧‍👦' },
    { title: 'Instrumente', icon: '🎹' },
    { title: 'Tonarten', icon: '🎼' },
    { title: 'Los geht\'s!', icon: '🚀' }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete({
        children,
        instruments,
        preferredKeys,
        setupComplete: true
      });
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const updateChild = (index: number, updates: Partial<Child>) => {
    const newChildren = [...children];
    newChildren[index] = { ...newChildren[index], ...updates };
    setChildren(newChildren);
  };

  const addChild = () => {
    setChildren([...children, { name: `Kind ${children.length + 1}`, age: 8 }]);
  };

  const removeChild = (index: number) => {
    if (children.length > 1) {
      setChildren(children.filter((_, i) => i !== index));
    }
  };

  const toggleInstrument = (inst: Instrument) => {
    if (instruments.includes(inst)) {
      if (instruments.length > 1) {
        setInstruments(instruments.filter(i => i !== inst));
      }
    } else {
      setInstruments([...instruments, inst]);
    }
  };

  const toggleKey = (key: MusicalKey) => {
    if (preferredKeys.includes(key)) {
      if (preferredKeys.length > 1) {
        setPreferredKeys(preferredKeys.filter(k => k !== key));
      }
    } else {
      setPreferredKeys([...preferredKeys, key]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full" padding="lg">
        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-colors ${i <= step ? 'bg-indigo-600' : 'bg-gray-300'}`}
            />
          ))}
        </div>

        {/* Step icon and title */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">{steps[step].icon}</div>
          <h2 className="text-2xl font-bold text-gray-800">{steps[step].title}</h2>
        </div>

        {/* Step content */}
        <div className="min-h-[200px]">
          {step === 0 && (
            <div className="text-center space-y-4">
              <p className="text-lg text-gray-600">
                <strong>Family Music Lab</strong> hilft euch, gemeinsam Musik zu entdecken.
              </p>
              <p className="text-gray-500">
                Kein klassischer Unterricht - sondern spielerisches Erkunden am Klavier und Schlagzeug.
              </p>
              <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-700">
                <p className="font-medium">Das Zahlen-System:</p>
                <p>Akkorde als 1-2-3... statt C-D-E. So versteht jeder sofort die Musik!</p>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-gray-600 mb-4">Wer macht mit? (Namen & Alter)</p>
              {children.map((child, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <input
                    type="text"
                    value={child.name}
                    onChange={(e) => updateChild(idx, { name: e.target.value })}
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-lg"
                    placeholder="Name"
                  />
                  <select
                    value={child.age}
                    onChange={(e) => updateChild(idx, { age: parseInt(e.target.value) })}
                    className="px-4 py-3 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-lg"
                  >
                    {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(age => (
                      <option key={age} value={age}>{age} Jahre</option>
                    ))}
                  </select>
                  {children.length > 1 && (
                    <button
                      onClick={() => removeChild(idx)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addChild}
                className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Weiteres Kind hinzufügen
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-gray-600 mb-4">Welche Instrumente habt ihr?</p>
              <div className="grid gap-3">
                {([
                  { id: 'piano' as Instrument, label: 'Klavier / Keyboard', emoji: '🎹' },
                  { id: 'drums' as Instrument, label: 'Schlagzeug', emoji: '🥁' },
                  { id: 'guitar' as Instrument, label: 'Gitarre', emoji: '🎸' }
                ]).map(inst => (
                  <button
                    key={inst.id}
                    onClick={() => toggleInstrument(inst.id)}
                    className={`p-4 rounded-xl border-2 text-left flex items-center gap-4 transition-all ${instruments.includes(inst.id) ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <span className="text-3xl">{inst.emoji}</span>
                    <span className="text-lg font-medium">{inst.label}</span>
                    {instruments.includes(inst.id) && (
                      <svg className="w-6 h-6 text-indigo-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <p className="text-gray-600 mb-4">Bevorzugte Tonarten (für Anfänger: C und G sind perfekt!)</p>
              <div className="flex gap-3 justify-center">
                {(['C', 'G', 'D'] as MusicalKey[]).map(key => (
                  <button
                    key={key}
                    onClick={() => toggleKey(key)}
                    className={`w-20 h-20 rounded-xl border-2 text-2xl font-bold transition-all ${preferredKeys.includes(key) ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
                  >
                    {key}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 text-center">
                C-Dur = nur weiße Tasten, G-Dur = eine schwarze Taste (F#)
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-4">
              <div className="bg-green-50 rounded-xl p-4 text-green-700">
                <p className="font-bold text-lg mb-2">Alles bereit!</p>
                <p>Ihr könnt jetzt starten mit:</p>
              </div>
              <div className="text-left space-y-2 bg-gray-50 rounded-xl p-4">
                <p><strong>Kinder:</strong> {children.map(c => `${c.name} (${c.age})`).join(', ')}</p>
                <p><strong>Instrumente:</strong> {instruments.join(', ')}</p>
                <p><strong>Tonarten:</strong> {preferredKeys.join(', ')}</p>
              </div>
              <p className="text-gray-500 text-sm">
                Du kannst diese Einstellungen jederzeit ändern.
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          {step > 0 ? (
            <Button variant="ghost" onClick={handleBack}>
              Zurück
            </Button>
          ) : (
            <div />
          )}
          <Button size="lg" onClick={handleNext}>
            {step === steps.length - 1 ? 'Starten!' : 'Weiter'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
