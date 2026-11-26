import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

import type { AusflugsAuswahl } from '../typen/ausflug';
import type { WetterDaten } from '../typen/wetter';
import useAI from '../hooks/useAI';

interface KIBeraterProps extends AusflugsAuswahl {
  wetter: WetterDaten | null;
}

function KIBerater({
  ort,
  datum,
  wetter
}: KIBeraterProps) {
  const [interessen, setInteressen] = useState<string>('');
  const [nachrichtEingabe, setNachrichtEingabe] = useState<string>('');

  const {
    nachrichten,
    wirdGestreamt,
    fehler,
    sendeNachricht,
    zuruecksetzen
  } = useAI();

  async function formularAbsenden(
    ereignis: FormEvent<HTMLFormElement>
  ): Promise<void> {
    ereignis.preventDefault();

    if (wirdGestreamt) {
      return;
    }

    const promptText =
      nachrichtEingabe.trim() ||
      'Erstelle mir passende Ausflugsvorschläge für diesen Tag inklusive einer Alternative bei Wetterwechsel.';

    setNachrichtEingabe('');

    await sendeNachricht(promptText, {
      ort,
      datum,
      wetter,
      interessen
    });
  }

  return (
    <section>
      <h2>KI-Ausflugsberater</h2>

      <p className="ki-hinweis">
        Hinweis: Empfehlungen werden mithilfe einer KI erstellt und können ungenaue Angaben enthalten.
      </p>

      {ort.trim() && datum ? (
        <>
          <p>
            Dein Ausflugsziel: <strong>{ort}</strong>
          </p>

          <p>
            Geplantes Datum: <strong>{datum}</strong>
          </p>

          {wetter ? (
            <div className="ki-wetter-box">
              <h3>Wetterinformationen</h3>

              <p>
                Temperatur: {wetter.temperaturMin} bis {wetter.temperaturMax} °C
              </p>

              <p>
                Regenwahrscheinlichkeit: {wetter.niederschlagsWahrscheinlichkeit} %
              </p>

              <p>
                Wetterlage: {wetter.beschreibung}
              </p>
            </div>
          ) : (
            <p>Keine Wetterdaten vorhanden.</p>
          )}

          <form
            className="ki-formular"
            onSubmit={formularAbsenden}
          >
            <div className="formular-feld">
              <label htmlFor="interessen">
                Interessen und gewünschte Aktivitäten
              </label>

              <input
                id="interessen"
                type="text"
                placeholder="z. B. Wandern, Kultur, Kulinarik, Familie"
                value={interessen}
                onChange={function handleInteressenChange(e): void {
                  setInteressen(e.target.value);
                }}
                disabled={wirdGestreamt}
              />
            </div>

            <div className="formular-feld">
              <label htmlFor="ki-frage">
                Wunsch oder Nachfrage (optional)
              </label>

              <input
                id="ki-frage"
                type="text"
                placeholder="z. B. Suche einen halbtägigen Ausflug mit guter Öffi-Anbindung"
                value={nachrichtEingabe}
                onChange={function handleNachrichtChange(e): void {
                  setNachrichtEingabe(e.target.value);
                }}
                disabled={wirdGestreamt}
              />
            </div>

            <div className="ki-aktionen">
              <button
                type="submit"
                disabled={wirdGestreamt}
              >
                {wirdGestreamt ? 'Antwort wird gestreamt...' : 'Empfehlung erstellen'}
              </button>

              {nachrichten.length > 0 && (
                <button
                  type="button"
                  onClick={zuruecksetzen}
                  disabled={wirdGestreamt}
                >
                  Verlauf leeren
                </button>
              )}
            </div>
          </form>

          {fehler && (
            <div className="fehler-box" role="alert">
              <p>Fehler: {fehler}</p>
            </div>
          )}

          <div
            className="ki-verlauf"
            aria-live="polite"
          >
            <h3>Deine Ausflugsempfehlung</h3>

            {nachrichten.length === 0 && !wirdGestreamt && (
              <p>
                Gib optional deine Interessen an und klicke auf „Empfehlung erstellen“, um individuelle Vorschläge zu erhalten.
              </p>
            )}

            {nachrichten.map(function renderNachricht(eintrag, index): React.JSX.Element {
              const istNutzer = eintrag.role === 'user';
              return (
                <article
                  key={index}
                  className={istNutzer ? 'ki-nachricht ki-nutzer' : 'ki-nachricht ki-assistent'}
                >
                  <strong>{istNutzer ? 'Deine Anfrage:' : 'KI-Empfehlung:'}</strong>
                  <p className="ki-text">
                    {eintrag.content || (wirdGestreamt ? 'Antwort wird vorbereitet...' : '')}
                  </p>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <p>
            Bitte wähle zuerst auf der Startseite
            einen Ort und ein Datum aus.
          </p>

          <Link to="/">Zur Startseite</Link>
        </>
      )}
    </section>
  );
}

export default KIBerater;