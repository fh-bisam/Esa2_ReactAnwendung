
# TripWise – Intelligenter Ausflugsplaner

## 1. Projektbeschreibung

TripWise ist eine Webanwendung mit React und TypeScript zur Planung von Ausflügen und Kurzreisen. Die Anwendung verbindet Wettervorhersagen mit künstlicher Intelligenz, um passende Aktivitäten für einen ausgewählten Ort und ein bestimmtes Datum vorzuschlagen.

Nutzer können einen Ort auswählen, die Wetterbedingungen abrufen und individuelle Empfehlungen erhalten. Dabei werden sowohl die Wetterdaten als auch persönliche Interessen berücksichtigt.

Die Anwendung richtet sich an Personen, die Tagesausflüge oder Kurzreisen planen und wetterabhängige sowie interessengerechte Vorschläge erhalten möchten. Das Projekt wurde im Rahmen der Lehrveranstaltung Front-End Development als Gruppenarbeit entwickelt.

## 2. Funktionen

Die Anwendung besteht aus drei Ansichten, zwischen denen über React Router navigiert wird.

### Startseite

- Eingabe eines Ausflugsortes und eines Ausflugsdatums.
- Zentrale Verwaltung der Auswahl im React-State und Weitergabe an die weiteren Ansichten.
- Direkter Übergang in die Wetterübersicht.

### Wetterübersicht

- Umwandlung des Ortsnamens in geografische Koordinaten über die Open-Meteo Geocoding API.
- Abruf der Wettervorhersage über die Open-Meteo Forecast API.
- Darstellung der Wetterdaten in der Komponente `WetterKarte.tsx` mit Datum, Tiefst- und Höchsttemperatur, Regenwahrscheinlichkeit und Wetterlage.
- Behandlung der Zustände Loading, Success und Error.
- Möglichkeit zum erneuten Laden der Wetterdaten.
- Verständliche Fehlermeldungen bei ungültigen oder nicht verfügbaren Wetterdaten.

### KI-Ausflugsberater

- Berücksichtigung von Ort, Datum, Wetterdaten sowie frei wählbaren Interessen und Aktivitäten.
- Möglichkeit für zusätzliche Fragen und Wünsche.
- Anbindung der Google Gemini API zur Erstellung individueller Ausflugsempfehlungen.
- Streaming der generierten Antworten über `fetch()` und `ReadableStream`.
- Behandlung von Ladezuständen und Fehlern.
- Möglichkeit zum Zurücksetzen des Gesprächsverlaufs.
- Kennzeichnung der Empfehlungen als KI-generierte Inhalte.

## 3. Verwendete Technologien und APIs

| Technologie | Verwendung |
|---|---|
| React | Komponentenbasierte Benutzeroberfläche |
| TypeScript | Typisierung und Programmlogik |
| Vite | Entwicklungsserver und Produktions-Build |
| React Router | Navigation zwischen den drei Ansichten |
| CSS | Gestaltung der Benutzeroberfläche |
| Open-Meteo Geocoding API | Umwandlung von Ortsnamen in geografische Koordinaten |
| Open-Meteo Forecast API | Abruf der Wettervorhersage |
| Google Gemini API | Generierung individueller Ausflugsempfehlungen mit Streaming |
| ESLint | Statische Codeprüfung |
| Git und GitHub | Versionsverwaltung und Gruppenarbeit |

## 4. Projektstruktur

```text
src/
├── hooks/
│   ├── useAI.ts
│   └── useWetter.ts
├── komponenten/
│   ├── Navigation.tsx
│   └── WetterKarte.tsx
├── seiten/
│   ├── KIBerater.tsx
│   ├── Startseite.tsx
│   └── Wetterseite.tsx
├── typen/
│   ├── ausflug.ts
│   ├── ki.ts
│   └── wetter.ts
├── utils/
│   ├── kiClient.ts
│   └── openMeteo.ts
├── App.tsx
├── index.css
└── main.tsx
```

## 5. Installation und Ausführung

Voraussetzung ist eine mit Vite kompatible Node.js-Version mit npm.

### 5.1 Repository klonen

Das GitHub-Repository lokal klonen und anschließend in das Projektverzeichnis wechseln.

### 5.2 API-Schlüssel konfigurieren

Im Hauptverzeichnis des Projekts, neben der `package.json`, muss eine Datei mit dem Namen `.env` erstellt werden.

Diese enthält folgenden Eintrag:

```dotenv
VITE_GEMINI_API_KEY=DEIN_GEMINI_API_KEY
```

Der Platzhalter muss durch einen eigenen gültigen API-Schlüssel für Google Gemini ersetzt werden.

Die `.env`-Datei wird durch `.gitignore` ausgeschlossen und nicht im GitHub-Repository gespeichert.

**Sicherheitshinweis:** Die aktuelle Gemini-Anbindung verwendet eine Vite-Umgebungsvariable mit dem Präfix `VITE_`. Diese ist im ausgelieferten Browser-Code zugänglich. Die Konfiguration ist daher für lokale Entwicklung und Tests vorgesehen. Für eine öffentliche Bereitstellung müsste die Gemini-Anbindung über einen sicheren serverseitigen Endpunkt erfolgen.

### 5.3 Abhängigkeiten installieren

```bash
npm install
```

### 5.4 Entwicklungsserver starten

```bash
npm run dev
```

Die Anwendung kann anschließend über die im Terminal angezeigte lokale Adresse geöffnet werden.

### 5.5 Produktions-Build erstellen

```bash
npm run build
```

### 5.6 Codeprüfung durchführen

```bash
npm run lint
```

## 6. Aufgabenverteilung

### Gruppenmitglied Martin Biela-Sattler – React-Anwendung und Benutzerinteraktion

- Erstellung des GitHub-Repositories und Einrichtung der Entwicklungsumgebung.
- Aufbau der React-Anwendung mit TypeScript und Vite.
- Einrichtung der Navigation mit React Router.
- Entwicklung der drei grundlegenden Ansichten.
- Erstellung wiederverwendbarer React-Komponenten.
- Implementierung der Ortssuche und Datumsauswahl.
- Zustandsverwaltung und Weitergabe der Benutzereingaben.
- Vorbereitung der Wetteranzeige und der Schnittstellen für die API-Integration.
- Erstellung und Pflege der Projektdokumentation.

### Gruppenmitglied Rainer Frauenschiel – Datenanbindung, KI und Design

- Integration der Open-Meteo-REST-API.
- Entwicklung der API-Logik mit Custom Hooks.
- Verarbeitung und Darstellung der Wetterdaten.
- Implementierung der Ladezustände und Fehlerbehandlung.
- Integration der Google Gemini API.
- Entwicklung der individuellen KI-Ausflugsempfehlungen.
- Implementierung des KI-Streamings.
- Abschließende Gestaltung der Benutzeroberfläche.

### Gemeinsame Aufgaben

- Abstimmung der Schnittstellen, Typen und Datenflüsse.
- Integration der einzelnen Entwicklungsschritte.
- Gemeinsame Funktionstests und Fehlerbehebung.
- Überprüfung der Anforderungen aus der ESA 2.
- Nachvollziehbare Entwicklung durch regelmäßige Git-Commits beider Gruppenmitglieder.

## 7. Einsatz von künstlicher Intelligenz

### 7.1 KI innerhalb der Anwendung

TripWise verwendet die Google Gemini API zur Erstellung individueller Ausflugsempfehlungen.

Die KI erhält Informationen über den ausgewählten Ort, das Ausflugsdatum, die verfügbaren Wetterdaten sowie die Interessen und Wünsche der Nutzer.

Auf dieser Grundlage werden passende Aktivitäten und Ausflugsmöglichkeiten vorgeschlagen.

Die technische Integration erfolgt über `src/utils/kiClient.ts` und den Custom Hook `src/hooks/useAI.ts`.

Längere Antworten werden mittels Streaming schrittweise in der Benutzeroberfläche dargestellt.

Die Anwendung kennzeichnet die Empfehlungen als KI-generierte Inhalte. Die Nutzer werden darauf hingewiesen, dass Angaben und Vorschläge vor Ort überprüft werden sollten.

### 7.2 KI-Unterstützung während der Entwicklung

**ChatGPT (GPT-6)** wurde unterstützend bei der Projektplanung, Strukturierung und schrittweisen Umsetzung eingesetzt. Dazu gehörten Hilfestellungen bei React und TypeScript, die Analyse von Fehlermeldungen sowie die sprachliche Überarbeitung der Projektdokumentation.

Die Unterstützung führte zu einer strukturierten Umsetzung der Anwendung, nachvollziehbaren Codevorschlägen und einer verständlichen Dokumentation der Entwicklungsschritte.

KI-generierte Vorschläge wurden durch die Gruppenmitglieder überprüft, angepasst und lokal getestet, bevor sie in die Anwendung übernommen wurden.

## 8. Projektstatus

Die Entwicklung von **TripWise ist abgeschlossen**. Die Anwendung wurde lokal getestet und ist funktionsfähig.

Alle vorgesehenen Kernfunktionen wurden umgesetzt:

- Orts- und Datumsauswahl mit zentraler Zustandsverwaltung.
- Navigation zwischen drei Ansichten mit React Router.
- Anbindung der Open-Meteo Geocoding und Forecast APIs.
- Darstellung der Wettervorhersage mit Ladezuständen und Fehlerbehandlung.
- Wiederverwendbare React-Komponenten und Custom Hooks.
- Integration des KI-Ausflugsberaters mit Google Gemini.
- Streaming der KI-generierten Empfehlungen.
- Einheitliche Gestaltung der Benutzeroberfläche.

Die Entwicklung erfolgte gemeinsam durch beide Gruppenmitglieder und wurde durch Git-Commits dokumentiert.

Das GitHub-Repository enthält den vollständigen Quellcode sowie die Projektdokumentation. Vertrauliche Zugangsdaten sind nicht Bestandteil des Repositories.

Für den lokalen Betrieb muss lediglich ein eigener gültiger Gemini-API-Schlüssel in einer `.env`-Datei hinterlegt werden.
