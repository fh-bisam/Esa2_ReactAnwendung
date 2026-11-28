# TripWise - Intelligenter Ausflugsplaner

## 1. Projektbeschreibung

TripWise ist eine Webanwendung mit React und TypeScript zur Planung von Ausflügen und Kurzreisen. Die Anwendung verbindet Wettervorhersagen mit künstlicher Intelligenz, um passende Aktivitäten für einen ausgewählten Ort und ein bestimmtes Datum vorzuschlagen.

Nutzer können einen Ort auswählen, die Wetterbedingungen abrufen und individuelle Empfehlungen erhalten. Dabei werden sowohl die Wetterdaten als auch persönliche Interessen berücksichtigt.

Die Anwendung richtet sich an Personen, die Tagesausflüge oder Kurzreisen planen und wetterabhängige sowie interessengerechte Vorschläge erhalten möchten. Das Projekt wird im Rahmen der Lehrveranstaltung Front-End Development als Gruppenarbeit entwickelt.

## 2. Funktionen

Die Anwendung besteht aus drei Ansichten, zwischen denen über React Router navigiert wird:

### Startseite

- Eingabe eines Ausflugsortes und eines Ausflugsdatums.
- Zentrale Verwaltung der Auswahl im State und Weitergabe an die weiteren Ansichten.
- Direkter Übergang in die Wetterübersicht.

### Wetterübersicht

- Umwandlung des Ortsnamens in geografische Koordinaten über die Open-Meteo Geocoding API und Abruf der Wettervorhersage über die Open-Meteo Forecast API.
- Darstellung der Wetterdaten in der Komponente `WetterKarte.tsx` (Datum, Tiefst- und Höchsttemperatur, Regenwahrscheinlichkeit, Wetterlage).
- Behandlung der Zustände *Loading*, *Success* und *Error* inklusive „Neu laden“-Button und Rückkehr zur Startseite bei fehlenden oder ungültigen Wetterdaten.

### KI-Ausflugsberater

- Berücksichtigung von Ort, Datum, Wetterdaten sowie frei wählbaren Interessen, gewünschten Aktivitäten und optionalen Nachfragen.
- Aufbau eines System-Prompts und Anbindung der Google Gemini API mit Streaming-Ausgabe über `fetch()` und `ReadableStream`.
- Behandlung von Lade-/Streaming-Zuständen, Fehlermeldungen, Verlauf-Reset sowie klare Kennzeichnung als KI-generierte Empfehlung.

## 3. Verwendete Technologien

| Technologie | Verwendung |
|---|---|
| React & TypeScript | Komponentenmodell, Zustandsverwaltung und statische Typisierung |
| Vite | Entwicklungsumgebung, Dev-Server und Produktions-Build |
| React Router (`react-router-dom`) | Clientseitiges Routing zwischen Startseite, Wetterübersicht und KI-Ausflugsberater |
| CSS (`src/index.css`) | Einheitliches Layout, Typografie und Gestaltung aller Ansichten |
| Open-Meteo Geocoding & Forecast API | Öffentliche REST-API zur Ortsauflösung und Wettervorhersage |
| Google Gemini API | LLM-API für individuelle Ausflugsempfehlungen inkl. Streaming |
| ESLint & Git / GitHub | Statische Code-Prüfung, Versionsverwaltung und Gruppenarbeit |


## 4. Projektstruktur

src/
  hooks/
    useAI.ts
    useWetter.ts
  komponenten/
    Navigation.tsx
    WetterKarte.tsx
  seiten/
    KIBerater.tsx
    Startseite.tsx
    Wetterseite.tsx
  typen/
    ausflug.ts
    ki.ts
    wetter.ts
  utils/
    kiClient.ts
    openMeteo.ts
  App.tsx
  index.css
  main.tsx

## 5. Installation und Ausführung

Voraussetzung ist eine aktuelle, mit Vite kompatible Node.js-Version mit npm.

Repository klonen und in das Projektverzeichnis wechseln. Anschließend die Abhängigkeiten installieren:

Lokale Umgebungsvariable für den Gemini-API-Schlüssel anlegen:
Erstellt im Projekt-Hauptverzeichnis eine .env-Datei (diese ist in .gitignore eingetragen und wird nicht ins GitHub-Repository committet)
```
VITE_GEMINI_API_KEY=dein-gemini-api-schluessel
```

```bash
npm install
```

Entwicklungsserver starten:

```bash
npm run dev
```

Produktions-Build erstellen:

```bash
npm run build
```

Code mit ESLint überprüfen:

```bash
npm run lint
```

Die Anwendung kann über die im Terminal angezeigte lokale Adresse geöffnet werden.

## 6. Aufgabenverteilung

### Gruppenmitglied Martin Biela-Sattler - React-Anwendung und Benutzerinteraktion

- Erstellung des GitHub-Repositories und Einrichtung der Entwicklungsumgebung.
- Aufbau der React-Anwendung mit TypeScript und Vite.
- Einrichtung der Navigation mit React Router.
- Entwicklung der drei Ansichten.
- Erstellung wiederverwendbarer React-Komponenten.
- Implementierung der Ortssuche und Datumsauswahl.
- Zustandsverwaltung und Weitergabe der Benutzereingaben.
- Vorbereitung der Wetteranzeige und der Schnittstellen für die API-Integration.
- Erstellung und Pflege der Projektdokumentation.

### Gruppenmitglied Rainer Frauenschiel - Datenanbindung, KI und Design

- Integration der Open-Meteo-REST-API.
- Entwicklung der API-Logik mit Custom Hooks.
- Verarbeitung und Darstellung der Wetterdaten.
- Implementierung der Ladezustände und Fehlerbehandlung.
- Integration einer LLM-API.
- Entwicklung der individuellen KI-Ausflugsempfehlungen.
- Implementierung des KI-Streamings.
- Abschließende Gestaltung der Benutzeroberfläche.

### Gemeinsame Aufgaben

- Abstimmung der Schnittstellen, Typen und Datenflüsse zwischen den Komponenten und Hooks.
- Gemeinsames Testen der Anwendung, Beheben von Lint-/TypeScript-Hinweisen und Abgleich mit den ESA-2-Anforderungen.
- Nachvollziehbare Entwicklung über regelmäßige Git-Commits beider Gruppenmitglieder.

## 7. Einsatz von KI

### KI in der Anwendung (Laufzeit)

- Verwendete API: Google Gemini API (streamGenerateContent mit SSE-Streaming) über src/utils/kiClient.ts und src/hooks/useAI.ts.
- Übertragene Daten: Ausgewählter Ort, gewähltes Datum, abgerufene Wetterdaten (falls vorhanden), eingegebene Interessen/Aktivitäten sowie die aktuelle Nachricht/Konversation aus dem KI-Ausflugsberater. Persönliche Daten werden nicht gezielt abgefragt.
- Verarbeitung und Transparenz: Die Antworten werden gestreamt in der Oberfläche dargestellt; im KI-Ausflugsberater wird darauf hingewiesen, dass Empfehlungen KI-generiert sind und Angaben vor Ort geprüft werden sollten.
- Schutz von Zugangsdaten: Der API-Schlüssel wird lokal über VITE_GEMINI_API_KEY in .env hinterlegt und nicht in den Quellcode oder ins GitHub-Repository übernommen.

### KI-Unterstützung während der Entwicklung

- Während der Entwicklung wurden KI-gestützte Werkzeuge zur Unterstützung bei Code-Entwürfen, Strukturierung, Debugging (z. B. Behebung von ESLint- und Streaming-Details) sowie Formulierung von Texten eingesetzt.
- Sämtlicher generierter Code wurde durch die Gruppenmitglieder geprüft, angepasst, getestet und fachlich nachvollzogen, bevor er übernommen wurde.

## 8. Projektstatus

Die Kernfunktionen von TripWise - Orts- und Datumsauswahl, Open-Meteo-Wetterabruf mit Custom Hook und allen drei Zuständen, KI-Ausflugsberater mit Gemini-Streaming und useAI-Hook sowie das einheitliche Layout - sind umgesetzt. Vor der finalen Abgabe (05.12.2026, 23:59 Uhr) erfolgen noch der abschließende Gesamttest sowie die Überprüfung aller Commits und Abgabepunkte.