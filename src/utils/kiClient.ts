import type {
  AusflugsKontext,
  KiNachricht,
  StreamChunkAntwort
} from '../typen/ki';

const KI_ENDPUNKT = 'https://api.openai.com/v1/chat/completions';
const KI_MODELL = 'gpt-4o-mini';

export function erstelleSystemPrompt(kontext: AusflugsKontext): string {
  const ortText = kontext.ort.trim() || 'nicht angegeben';
  const datumText = kontext.datum || 'nicht angegeben';
  const interessenText = kontext.interessen.trim() || 'allgemeine Ausflüge und Aktivitäten';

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

export async function streameKiAntwort(
  nachrichten: KiNachricht[],
  beiTextTeil: (textTeil: string) => void,
  beiAbschluss: () => void,
  beiFehler: (fehler: Error) => void
): Promise<void> {
  const apiSchluessel = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;

  if (!apiSchluessel || !apiSchluessel.trim()) {
    beiFehler(
      new Error(
        'API-Schlüssel fehlt. Bitte VITE_OPENAI_API_KEY in der lokalen .env-Datei hinterlegen.'
      )
    );
    return;
  }

  try {
    const antwort = await fetch(KI_ENDPUNKT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + apiSchluessel
      },
      body: JSON.stringify({
        model: KI_MODELL,
        messages: nachrichten,
        temperature: 0.7,
        stream: true
      })
    });

    if (!antwort.ok) {
      const fehlerDetails = await antwort.text();
      throw new Error(
        'KI-API-Fehler (Status ' +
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

        const nutzlast = bereinigteZeile.slice(6);
        if (nutzlast === '[DONE]') {
          beiAbschluss();
          return;
        }

        try {
          const geparst: StreamChunkAntwort = JSON.parse(nutzlast);
          const textTeil = geparst.choices?.[0]?.delta?.content;
          if (textTeil) {
            beiTextTeil(textTeil);
          }
        } catch {
          // Unvollständige JSON-Zeilen oder Keep-Alive-Pakete überspringen
        }
      }
    }

    beiAbschluss();
  } catch (err) {
    if (err instanceof Error) {
      beiFehler(err);
    } else {
      beiFehler(new Error('Unbekannter Fehler beim Streamen der KI-Antwort.'));
    }
  }
}