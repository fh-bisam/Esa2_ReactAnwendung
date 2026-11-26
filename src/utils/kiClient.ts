import type {
  AusflugsKontext,
  GeminiStreamChunk,
  KiNachricht
} from '../typen/ki';

const GEMINI_MODELL = 'gemini-3.5-flash';
const GEMINI_STREAM_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/' +
  GEMINI_MODELL +
  ':streamGenerateContent?alt=sse';

export function erstelleSystemPrompt(kontext: AusflugsKontext): string {
  const ortText = kontext.ort.trim() || 'nicht angegeben';
  const datumText = kontext.datum || 'nicht angegeben';
  const interessenText =
    kontext.interessen.trim() || 'allgemeine Ausflüge und Aktivitäten';

  let wetterText = 'Keine Wetterdaten verfügbar.';
  if (kontext.wetter) {
    wetterText =
      'Datum: ' +
      kontext.wetter.datum +
      ', Temperatur: ' +
      kontext.wetter.temperaturMin +
      ' °C bis ' +
      kontext.wetter.temperaturMax +
      ' °C, Regenwahrscheinlichkeit: ' +
      kontext.wetter.niederschlagsWahrscheinlichkeit +
      ' %, Wetterlage: ' +
      kontext.wetter.beschreibung +
      '.';
  }

  return [
    'Du bist ein freundlicher und praxisnaher KI-Ausflugsberater für die Webanwendung TripWise.',
    'DEINE AUFGABE:',
    'Erstelle passende Ausflugsempfehlungen und Aktivitätsideen basierend auf Ort, Datum, Wetterlage und den Interessen der Nutzenden.',
    'KONTEXT:',
    '- Ausflugsort: ' + ortText,
    '- Datum: ' + datumText,
    '- Wetterdaten: ' + wetterText,
    '- Interessen / gewünschte Aktivitäten: ' + interessenText,
    'FORMAT:',
    '- Antworte immer auf Deutsch.',
    '- Gliedere längere Empfehlungen übersichtlich mit kurzen Absätzen oder Aufzählungen.',
    'EINSCHRÄNKUNGEN:',
    '- Beziehe die Wetterlage sinnvoll ein (z. B. Indoor-Alternativen bei hoher Regenwahrscheinlichkeit).',
    '- Erfinde keine garantierten Öffnungszeiten oder Preise; weise bei Bedarf auf eine kurze Prüfung vor Ort hin.'
  ].join('\n');
}

function wandleNachrichtenInGeminiContents(nachrichten: KiNachricht[]): Array<{
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}> {
  return nachrichten
    .filter(function nurDialogNachrichten(eintrag): boolean {
      return eintrag.role === 'user' || eintrag.role === 'assistant';
    })
    .map(function baueContent(eintrag) {
      return {
        role: eintrag.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: eintrag.content }]
      };
    });
}

export async function streameKiAntwort(
  nachrichten: KiNachricht[],
  beiTextTeil: (textTeil: string) => void,
  beiAbschluss: () => void,
  beiFehler: (fehler: Error) => void
): Promise<void> {
  const apiSchluessel = import.meta.env.VITE_GEMINI_API_KEY as
    | string
    | undefined;

  if (!apiSchluessel || !apiSchluessel.trim()) {
    beiFehler(
      new Error(
        'API-Schlüssel fehlt. Bitte VITE_GEMINI_API_KEY in der lokalen .env-Datei hinterlegen.'
      )
    );
    return;
  }

  const systemNachricht = nachrichten.find(function sucheSystem(eintrag): boolean {
    return eintrag.role === 'system';
  });

  const requestBody: {
    contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;
    systemInstruction?: { parts: Array<{ text: string }> };
    generationConfig: { temperature: number };
  } = {
    contents: wandleNachrichtenInGeminiContents(nachrichten),
    generationConfig: {
      temperature: 0.7
    }
  };

  if (systemNachricht && systemNachricht.content.trim()) {
    requestBody.systemInstruction = {
      parts: [{ text: systemNachricht.content }]
    };
  }

  try {
    const antwort = await fetch(GEMINI_STREAM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiSchluessel
      },
      body: JSON.stringify(requestBody)
    });

    if (!antwort.ok) {
      const fehlerDetails = await antwort.text();
      throw new Error(
        'Gemini-API-Fehler (Status ' +
          antwort.status +
          ')' +
          (fehlerDetails ? ': ' + fehlerDetails : '')
      );
    }

    const leser = antwort.body?.getReader();
    if (!leser) {
      throw new Error('Vom Server wurde kein Stream bereitgestellt.');
    }

    const dekodierer = new TextDecoder();
    let puffer = '';

    while (true) {
      const { done, value } = await leser.read();
      if (done) {
        break;
      }

      puffer += dekodierer.decode(value, { stream: true });
      const zeilen = puffer.split('\n');
      puffer = zeilen.pop() ?? '';

      for (const zeile of zeilen) {
        const bereinigteZeile = zeile.trim();
        if (!bereinigteZeile.startsWith('data: ')) {
          continue;
        }

        const nutzlast = bereinigteZeile.slice(6).trim();
        if (!nutzlast || nutzlast === '[DONE]') {
          continue;
        }

        try {
          const geparst: GeminiStreamChunk = JSON.parse(nutzlast);
          const textTeil = geparst.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textTeil) {
            beiTextTeil(textTeil);
          }
        } catch {
          // Unvollständige JSON-Zeilen überspringen
        }
      }
    }

    beiAbschluss();
  } catch (err) {
    if (err instanceof Error) {
      beiFehler(err);
    } else {
      beiFehler(
        new Error('Unbekannter Fehler beim Streamen der Gemini-Antwort.')
      );
    }
  }
}