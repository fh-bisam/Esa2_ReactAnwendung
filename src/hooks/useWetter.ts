import { useState, useEffect } from 'react';
import type { WetterDaten, WetterZustand } from '../typen/wetter';
import { ladeWetterDaten } from '../utils/openMeteo';

function useWetter(ort: string, datum: string): WetterZustand {
  const [wetter, setWetter] = useState<WetterDaten | null>(null);
  const [wirdGeladen, setWirdGeladen] = useState<boolean>(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [ladeZaehler, setLadeZaehler] = useState<number>(0);

  useEffect(() => {
    const gesuchterOrt = ort.trim();
    if (!gesuchterOrt || !datum) {
      setWetter(null);
      setFehler(null);
      setWirdGeladen(false);
      return;
    }

    let istAbgebrochen = false;

    async function holeDaten(): Promise<void> {
      setWirdGeladen(true);
      setFehler(null);

      try {
        const ergebnis = await ladeWetterDaten(gesuchterOrt, datum);
        if (!istAbgebrochen) {
          setWetter(ergebnis);
        }
      } catch (err) {
        if (!istAbgebrochen) {
          setWetter(null);
          if (err instanceof Error) {
            setFehler(err.message);
          } else {
            setFehler('Unbekannter Fehler beim Laden der Wetterdaten.');
          }
        }
      } finally {
        if (!istAbgebrochen) {
          setWirdGeladen(false);
        }
      }
    }

    holeDaten();

    return function bereinigen(): void {
      istAbgebrochen = true;
    };
  }, [ort, datum, ladeZaehler]);

  function neuLaden(): void {
    setLadeZaehler(function erhoeheZaehler(vorher): number {
      return vorher + 1;
    });
  }

  return { wetter, wirdGeladen, fehler, neuLaden };
}

export default useWetter;