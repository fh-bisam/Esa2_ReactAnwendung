
# TripWise - Entwicklungsübergabe

## 1. Aktueller Projektstand

TripWise ist eine React-Anwendung mit TypeScript und Vite zur Planung von Ausflügen und Kurzreisen.

Die grundlegende Benutzeroberfläche wurde erstellt und für die weitere Entwicklung vorbereitet.

### Bereits umgesetzte Funktionen

- React-Projekt mit TypeScript und Vite eingerichtet.
- Navigation zwischen drei Ansichten (`Startseite`, `Wetter`, `KI-Berater`) mit React Router (`react-router-dom`).
- Startseite mit Eingabe eines Ausflugsortes und Datums sowie zentraler Zustandsverwaltung in `App.tsx`.
- Anbindung der Open-Meteo-REST-API (Geocoding und Wettervorhersage) über den Custom Hook `useWetter` und `src/utils/openMeteo.ts`.
- Behandlung der Zustände *Loading*, *Success* und *Error* inklusive „Neu laden“-Button sowie Rücknavigation zur Startseite bei fehlenden oder ungültigen Wetterdaten.
- Darstellung der Wetterinformationen über die wiederverwendbare Komponente `WetterKarte.tsx`.
- Integration der Google Gemini API über `src/utils/kiClient.ts` und den Custom Hook `useAI` inklusive System-Prompt, Interessen-Eingabe und SSE-Streaming.
- Einheitliches Styling aller drei Ansichten in `src/index.css`.
- Aktualisierte `README.md` mit Projektbeschreibung, Installationsanleitung, Aufgabenverteilung und Dokumentation des KI-Einsatzes.

Die Anwendung wurde lokal getestet.

## 2. Wichtige Dateien und Komponenten

| Datei | Beschreibung |
|---|---|
| `src/App.tsx` | Zentrale Zustandsverwaltung (`ort`, `datum`, `useWetter`) und React Router |
| `src/seiten/Startseite.tsx` | Ortseingabe und Datumsauswahl |
| `src/seiten/Wetterseite.tsx` | Wetterübersicht mit Loading-, Error- und Success-Zustand |
| `src/seiten/KIBerater.tsx` | KI-Ausflugsberater mit Interessen-Eingabe und Streaming-Ausgabe |
| `src/komponenten/Navigation.tsx` | Navigation zwischen den drei Ansichten |
| `src/komponenten/WetterKarte.tsx` | Wiederverwendbare Wetterkomponente |
| `src/hooks/useWetter.ts` | Custom Hook für den Open-Meteo-Datenabruf |
| `src/hooks/useAI.ts` | Custom Hook für Konversationsverlauf und Gemini-Streaming |
| `src/utils/openMeteo.ts` | Geocoding- und Wettervorhersage-Anfragen für Open-Meteo |
| `src/utils/kiClient.ts` | System-Prompt-Erstellung und Streaming-Client für Google Gemini |
| `src/typen/ausflug.ts` | Interface für Ort und Datum |
| `src/typen/wetter.ts` | Interfaces für Wetterdaten und Open-Meteo-Antworten |
| `src/typen/ki.ts` | Interfaces und Typen für den KI-Ausflugsberater |
| `src/index.css` | Einheitliches CSS-Layout für alle Ansichten |
| `README.md` | Vollständige Projektdokumentation für die Abgabe |

## 3. Lokale Ausführung

Nach dem Klonen des Repositories die Abhängigkeiten installieren:

```bash
npm install
```

Anschließend den Entwicklungsserver starten:

```bash
npm run dev
```

Produktions-Build überprüfen:

```bash
npm run build
```

ESLint ausführen:

```bash
npm run lint
```
## 4. Abschließende Kontrolle

Vor der Abgabe müssen folgende Anforderungen überprüft werden:

- Mindestens drei Ansichten mit React Router.
- Funktionierende externe REST-API.
- Vollständige Behandlung von Loading, Success und Error.
- Sinnvolle Integration einer LLM-API.
- Funktionierendes Streaming bei längeren KI-Antworten.
- Wiederverwendbare Custom Hooks.
- Korrekte TypeScript-Typisierung ohne Fehler.
- Erfolgreicher Produktions-Build.
- Erfolgreiche ESLint-Prüfung.
- Gleichwertige und nachvollziehbare Git-Commits beider Gruppenmitglieder.
- Aktualisierte README mit verwendeten APIs und dokumentiertem KI-Einsatz.
- Keine vertraulichen API-Schlüssel im Repository.
