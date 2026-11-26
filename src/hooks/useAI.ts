import { useState, useCallback } from 'react';
import type {
  AusflugsKontext,
  KiNachricht,
  KiZustand
} from '../typen/ki';
import {
  erstelleSystemPrompt,
  streameKiAntwort
} from '../utils/kiClient';

const MAX_VERLAUF_NACHRICHTEN = 20;

function useAI(): KiZustand {
  const [nachrichten, setNachrichten] = useState<KiNachricht[]>([]);
  const [wirdGestreamt, setWirdGestreamt] = useState<boolean>(false);
  const [fehler, setFehler] = useState<string | null>(null);

  const sendeNachricht = useCallback(
    async function ausfuehren(
      inhalt: string,
      kontext: AusflugsKontext
    ): Promise<void> {
      const bereinigterInhalt = inhalt.trim();
      if (!bereinigterInhalt || wirdGestreamt) {
        return;
      }

      const neueBenutzerNachricht: KiNachricht = {
        role: 'user',
        content: bereinigterInhalt
      };

      const bisherigerVerlauf = nachrichten.slice(-MAX_VERLAUF_NACHRICHTEN);
      const aktualisierterVerlauf: KiNachricht[] = [
        ...bisherigerVerlauf,
        neueBenutzerNachricht
      ];

      const leereAssistentenNachricht: KiNachricht = {
        role: 'assistant',
        content: ''
      };

      setFehler(null);
      setWirdGestreamt(true);
      setNachrichten([...aktualisierterVerlauf, leereAssistentenNachricht]);

      const systemPrompt = erstelleSystemPrompt(kontext);
      const anfrageNachrichten: KiNachricht[] = [
        { role: 'system', content: systemPrompt },
        ...aktualisierterVerlauf
      ];

      await streameKiAntwort(
        anfrageNachrichten,
        function beiTextTeil(textTeil: string): void {
          setNachrichten(
            function aktualisiereAntwort(vorher: KiNachricht[]): KiNachricht[] {
              if (vorher.length === 0) {
                return vorher;
              }
              const kopie = [...vorher];
              const letzteNachricht = kopie[kopie.length - 1];
              kopie[kopie.length - 1] = {
                ...letzteNachricht,
                content: letzteNachricht.content + textTeil
              };
              return kopie;
            }
          );
        },
        function beiAbschluss(): void {
          setWirdGestreamt(false);
        },
        function beiFehler(err: Error): void {
          setFehler(err.message);
          setWirdGestreamt(false);
        }
      );
    },
    [nachrichten, wirdGestreamt]
  );

  const zuruecksetzen = useCallback(function leereVerlauf(): void {
    setNachrichten([]);
    setFehler(null);
    setWirdGestreamt(false);
  }, []);

  return {
    nachrichten,
    wirdGestreamt,
    fehler,
    sendeNachricht,
    zuruecksetzen
  };
}

export default useAI;