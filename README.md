# Family Music Lab

Eine Web-App für spielerisches Musizieren mit Kindern. Stellt den Laptop oder Tablet ans Klavier oder Schlagzeug, öffnet die App und bekommt sofort Übungsideen in einer klaren Schritt-für-Schritt-Session.

## Features

- **45-Minuten Sessions** mit 4 Blöcken: Warm-up, Harmonie, Jam, Recording
- **5-Minuten Snacks** für schnelle Übungen zwischendurch
- **10-Wochen-Plan** mit klaren Zielen und Fortschrittsverfolgung
- **Zahlen-System** für Akkorde (1-4-5-6m) - kinderleicht zu verstehen
- **Altersgerechte Varianten** für jüngere (7) und ältere (12) Kinder
- **Offline-fähig** - funktioniert ohne Internet nach dem ersten Laden
- **Keine Accounts** - alle Daten bleiben lokal auf dem Gerät

## Das Zahlen-System

Statt komplizierter Musiktheorie nutzen wir ein einfaches Zahlen-System:

- **1** = Zuhause (Tonika) - der "Heimat"-Akkord
- **4** = Ausflug (Subdominante) - ein kleiner Abstecher
- **5** = Spannung (Dominante) - will zurück nach Hause
- **6m** = Nachdenklich/Filmisch - die emotionale Superpower

### Beispiel-Progressionen

| Name | Zahlen | In C-Dur | In G-Dur |
|------|--------|----------|----------|
| Band-Basis | 1-4-5-1 | C-F-G-C | G-C-D-G |
| Pop-Loop | 1-5-6m-4 | C-G-Am-F | G-D-Em-C |
| Balladen-Loop | 1-6m-4-5 | C-Am-F-G | G-Em-C-D |

## Installation

```bash
# Repository klonen oder Dateien kopieren
cd family-music-lab

# Dependencies installieren
npm install

# Development Server starten
npm run dev
```

Die App läuft dann unter [http://localhost:3000](http://localhost:3000).

## Build für Produktion

```bash
# Produktions-Build erstellen
npm run build

# Produktions-Server starten
npm start
```

## Projektstruktur

```
family-music-lab/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Haupt-App mit View-Routing
│   │   ├── layout.tsx        # Root Layout
│   │   └── globals.css       # Globale Styles
│   ├── components/
│   │   ├── ui/               # Basis-UI-Komponenten
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Timer.tsx
│   │   │   └── ChordDisplay.tsx
│   │   ├── setup/
│   │   │   └── SetupWizard.tsx
│   │   ├── session/
│   │   │   ├── SessionMode.tsx
│   │   │   └── SnackMode.tsx
│   │   ├── plan/
│   │   │   └── PlanView.tsx
│   │   ├── Dashboard.tsx
│   │   └── Settings.tsx
│   ├── data/
│   │   └── exercises.ts      # Alle Übungen und Inhalte
│   ├── hooks/
│   │   │   useAppState.ts    # State Management
│   │   └── useTimer.ts       # Timer Hook
│   └── lib/
│       ├── types.ts          # TypeScript Types
│       ├── storage.ts        # LocalStorage Helper
│       └── chords.ts         # Akkord-Utilities
└── public/
    └── manifest.json         # PWA Manifest
```

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **LocalStorage** für Persistenz

## Didaktisches Konzept

### Session-Struktur (45 Minuten)

1. **Warm-up** (5-8 min) - Rhythmus, Call & Response
2. **Harmonie** (10-12 min) - 2-3 Akkorde am Klavier
3. **Jam** (18-20 min) - Band-Spielen mit Drums + Piano
4. **Recording** (2-3 min) - Aufnahme + Reflexion

### Alters-Differenzierung

**Für 7-Jährige:**
- Weniger Akkorde (1-2 reichen)
- Mehr Groove-Fokus
- Kürzere Aufgaben
- Häufige Erfolgserlebnisse

**Für 12-Jährige:**
- Umkehrungen
- Fills und Breaks
- "Produzent"-Rolle
- Komplexere Rhythmen

## PWA Installation

Die App kann als Progressive Web App installiert werden:

1. Öffne die App im Browser
2. Klicke auf "Zum Startbildschirm hinzufügen" (je nach Browser)
3. Die App funktioniert dann auch offline

## Datenschutz

- **Keine Accounts** erforderlich
- **Keine Daten** werden an Server gesendet
- **Alles lokal** im Browser gespeichert
- **Kein Tracking** oder Analytics

## Lizenz

MIT - Frei verwendbar.
