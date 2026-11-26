import { useState, useEffect } from 'react';
import type { WetterDaten, WetterZustand } from '../typen/wetter';
import { ladeWetterDaten } from '../utils/openMeteo';

function useWetter(ort: string, datum: string): WetterZustand {
  const [wetter, setWetter] = useState<WetterDaten | null>(null);
  const [wirdGeladen, setWirdGeladen] = useState<boolean>(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [ladeZaehler, setLadeZaehler] = useState<number>(0);

  const gesuchterOrt = ort.trim();
  const hatGueltigeEingabe = Boolean(gesuchterOrt && datum);

  useEffect(() => {
    if (!hatGueltigeEingabe) {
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
  }, [gesuchterOrt, datum, hatGueltigeEingabe, ladeZaehler]);

  function neuLaden(): void {
    setLadeZaehler(function erhoeheZaehler(vorher): number {
      return vorher + 1;
    });
  }

  return {
    wetter: hatGueltigeEingabe ? wetter : null,
    wirdGeladen: hatGueltigeEingabe ? wirdGeladen : false,
    fehler: hatGueltigeEingabe ? fehler : null,
    neuLaden
  };
}

export default useWetter;