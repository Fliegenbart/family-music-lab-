'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AppSettings, Instrument, MusicalKey, Child } from '@/lib/types';

interface SettingsProps {
  settings: AppSettings;
  onSave: (settings: Partial<AppSettings>) => void;
  onClose: () => void;
  onReset: () => void;
}

export function Settings({ settings, onSave, onClose, onReset }: SettingsProps) {
  const [children, setChildren] = useState<Child[]>(settings.children);
  const [instruments, setInstruments] = useState<Instrument[]>(settings.instruments);
  const [preferredKeys, setPreferredKeys] = useState<MusicalKey[]>(settings.preferredKeys);
  const [sessionLength, setSessionLength] = useState(settings.sessionLengthMin);
  const [snackLength, setSnackLength] = useState(settings.snackLengthMin);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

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

  const handleSave = () => {
    onSave({
      children,
      instruments,
      preferredKeys,
      sessionLengthMin: sessionLength,
      snackLengthMin: snackLength
    });
    onClose();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-slate-50 to-gray-200 p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <Button variant="ghost" onClick={onClose}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Abbrechen
        </Button>

        <h1 className="text-2xl font-bold text-gray-800">Einstellungen</h1>

        <Button onClick={handleSave}>
          Speichern
        </Button>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Children */}
        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Kinder</h2>
          <div className="space-y-3">
            {children.map((child, idx) => (
              <div key={idx} className="flex gap-3 items-center">
                <input
                  type="text"
                  value={child.name}
                  onChange={(e) => updateChild(idx, { name: e.target.value })}
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                  placeholder="Name"
                />
                <select
                  value={child.age}
                  onChange={(e) => updateChild(idx, { age: parseInt(e.target.value) })}
                  className="px-4 py-2 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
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
          </div>
          <button
            onClick={addChild}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Kind hinzufügen
          </button>
        </Card>

        {/* Instruments */}
        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Instrumente</h2>
          <div className="grid grid-cols-3 gap-3">
            {([
              { id: 'piano' as Instrument, label: 'Klavier', emoji: '🎹' },
              { id: 'drums' as Instrument, label: 'Drums', emoji: '🥁' },
              { id: 'guitar' as Instrument, label: 'Gitarre', emoji: '🎸' }
            ]).map(inst => (
              <button
                key={inst.id}
                onClick={() => toggleInstrument(inst.id)}
                className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all
                  ${instruments.includes(inst.id) ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <span className="text-2xl">{inst.emoji}</span>
                <span className="text-sm font-medium">{inst.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Keys */}
        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Bevorzugte Tonarten</h2>
          <div className="flex gap-3">
            {(['C', 'G', 'D'] as MusicalKey[]).map(key => (
              <button
                key={key}
                onClick={() => toggleKey(key)}
                className={`w-16 h-16 rounded-xl border-2 text-xl font-bold transition-all
                  ${preferredKeys.includes(key) ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}
              >
                {key}
              </button>
            ))}
          </div>
        </Card>

        {/* Durations */}
        <Card>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Zeiten</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Session-Länge</label>
              <select
                value={sessionLength}
                onChange={(e) => setSessionLength(parseInt(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
              >
                <option value={30}>30 Minuten</option>
                <option value={45}>45 Minuten</option>
                <option value={60}>60 Minuten</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Snack-Länge</label>
              <select
                value={snackLength}
                onChange={(e) => setSnackLength(parseInt(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
              >
                <option value={3}>3 Minuten</option>
                <option value={5}>5 Minuten</option>
                <option value={10}>10 Minuten</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Reset */}
        <Card className="border-red-200 bg-red-50">
          <h2 className="text-lg font-bold text-red-800 mb-2">Gefahrenzone</h2>
          <p className="text-red-700 text-sm mb-4">
            Alle Daten löschen und von vorne beginnen?
          </p>

          {showResetConfirm ? (
            <div className="flex gap-3">
              <Button variant="danger" onClick={onReset}>
                Ja, alles löschen
              </Button>
              <Button variant="ghost" onClick={() => setShowResetConfirm(false)}>
                Abbrechen
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="border-red-300 text-red-700 hover:bg-red-100"
              onClick={() => setShowResetConfirm(true)}
            >
              Alle Daten zurücksetzen
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}
