import type {
  OrtSucheAntwort,
  OrtTreffer,
  TagesWerteAntwort,
  WetterDaten
} from '../typen/wetter';

function beschreibeWetterCode(code: number): string {
  switch (code) {
    case 0:
      return 'Klarer Himmel';
    case 1:
    case 2:
    case 3:
      return 'Teilweise bewölkt bis bewölkt';
    case 45:
    case 48:
      return 'Nebel';
    case 51:
    case 53:
    case 55:
      return 'Nieselregen';
    case 61:
    case 63:
    case 65:
      return 'Regen';
    case 71:
    case 73:
    case 75:
      return 'Schneefall';
    case 80:
    case 81:
    case 82:
      return 'Regenschauer';
    case 95:
    case 96:
    case 99:
      return 'Gewitter';
    default:
      return 'Wechselhaft';
  }
}

export async function sucheOrtKoordinaten(ort: string): Promise<OrtTreffer> {
  const gesuchterOrt = ort.trim();
  const adresse =
    'https://geocoding-api.open-meteo.com/v1/search?name=' +
    encodeURIComponent(gesuchterOrt) +
    '&count=1&language=de&format=json';

  const antwort = await fetch(adresse);
  if (!antwort.ok) {
    throw new Error('Ortssuche fehlgeschlagen (Status ' + antwort.status + ').');
  }

  const daten: OrtSucheAntwort = await antwort.json();
  const ersterTreffer = daten.results?.[0];

  if (!ersterTreffer) {
    throw new Error('Für "' + gesuchterOrt + '" wurde kein Ort gefunden.');
  }

  return {
    name: ersterTreffer.name,
    breitengrad: ersterTreffer.latitude,
    laengengrad: ersterTreffer.longitude,
    land: ersterTreffer.country
  };
}

export async function ladeWetterDaten(
  ort: string,
  datum: string
): Promise<WetterDaten> {
  const standort = await sucheOrtKoordinaten(ort);

  const adresse =
    'https://api.open-meteo.com/v1/forecast' +
    '?latitude=' +
    standort.breitengrad +
    '&longitude=' +
    standort.laengengrad +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
    '&timezone=auto' +
    '&forecast_days=16';

  const antwort = await fetch(adresse);
  if (!antwort.ok) {
    throw new Error('Wetterdaten konnten nicht geladen werden (Status ' + antwort.status + ').');
  }

  const daten: TagesWerteAntwort = await antwort.json();
  const tagesWerte = daten.daily;

  if (!tagesWerte || tagesWerte.time.length === 0) {
    throw new Error('Keine Tageswerte von Open-Meteo erhalten.');
  }

  const trefferIndex = tagesWerte.time.indexOf(datum);
  if (trefferIndex === -1) {
    const letztesDatum = tagesWerte.time[tagesWerte.time.length - 1];
    throw new Error(
      'Für ' + datum + ' liegt keine Vorhersage vor (verfügbar bis ' + letztesDatum + ').'
    );
  }

  return {
    datum: tagesWerte.time[trefferIndex],
    temperaturMin: Math.round(tagesWerte.temperature_2m_min[trefferIndex]),
    temperaturMax: Math.round(tagesWerte.temperature_2m_max[trefferIndex]),
    niederschlagsWahrscheinlichkeit:
      tagesWerte.precipitation_probability_max?.[trefferIndex] ?? 0,
    beschreibung: beschreibeWetterCode(tagesWerte.weather_code[trefferIndex])
  };
}