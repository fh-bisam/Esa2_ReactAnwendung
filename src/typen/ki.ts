import type { WetterDaten } from './wetter';

export type KonversationsRolle = 'system' | 'user' | 'assistant';

export interface KiNachricht {
  role: KonversationsRolle;
  content: string;
}

export interface AusflugsKontext {
  ort: string;
  datum: string;
  wetter: WetterDaten | null;
  interessen: string;
}

export interface GeminiStreamChunk {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

export interface KiZustand {
  nachrichten: KiNachricht[];
  wirdGestreamt: boolean;
  fehler: string | null;
  sendeNachricht: (inhalt: string, kontext: AusflugsKontext) => Promise<void>;
  zuruecksetzen: () => void;
}