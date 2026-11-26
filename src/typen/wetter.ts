export interface WetterDaten {
  datum: string;
  temperaturMin: number;
  temperaturMax: number;
  niederschlagsWahrscheinlichkeit: number;
  beschreibung: string;
}

export interface OrtTreffer {
  name: string;
  breitengrad: number;
  laengengrad: number;
  land?: string;
}

export interface OrtSucheAntwort {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  }>;
}

export interface TagesWerteAntwort {
  daily?: {
    time: string[];
    temperature_2m_min: number[];
    temperature_2m_max: number[];
    precipitation_probability_max?: number[];
    weather_code: number[];
  };
}

export interface WetterZustand {
  wetter: WetterDaten | null;
  wirdGeladen: boolean;
  fehler: string | null;
  neuLaden: () => void;
}