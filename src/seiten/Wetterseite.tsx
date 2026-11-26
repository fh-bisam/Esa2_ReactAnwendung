import { Link } from 'react-router-dom';

import type { AusflugsAuswahl } from '../typen/ausflug';
import type { WetterDaten } from '../typen/wetter';
import WetterKarte from '../komponenten/WetterKarte';

interface WetterseiteProps extends AusflugsAuswahl {
  wetter: WetterDaten | null;
  wirdGeladen: boolean;
  fehler: string | null;
  onNeuLaden: () => void;
}

function Wetterseite({
  ort,
  datum,
  wetter,
  wirdGeladen,
  fehler,
  onNeuLaden
}: WetterseiteProps) {
  return (
    <section>
      <h2>Wetterübersicht</h2>

      {ort.trim() && datum ? (
        <>
          <p>
            Ausgewählter Ort: <strong>{ort}</strong>
          </p>

          <p>
            Ausflugsdatum: <strong>{datum}</strong>
          </p>

          {wirdGeladen && <p>Wetterdaten werden geladen...</p>}

          {!wirdGeladen && fehler && (
            <div role="alert">
              <p>Fehler: {fehler}</p>
              <button type="button" onClick={onNeuLaden}>
                Neu laden
              </button>
            </div>
          )}

          {!wirdGeladen && !fehler && wetter && (
            <>
              <WetterKarte wetter={wetter} />
              <p>
                <Link to="/ki-berater">
                  Weiter zum KI-Ausflugsberater
                </Link>
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <p>
            Bitte wähle zuerst einen Ort
            und ein Datum aus.
          </p>

          <Link to="/">Zur Startseite</Link>
        </>
      )}
    </section>
  );
}

export default Wetterseite;