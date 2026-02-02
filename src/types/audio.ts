export interface AudioSample {
  id: string;
  note: string;
  octave: number;
  instrument: InstrumentType;
  uri: string;
  duration: number;
}

export type InstrumentType = 'piano' | 'synth' | 'organ';

export interface PlaybackState {
  isPlaying: boolean;
  currentNote: string | null;
  tempo: number;           // BPM
  volume: number;          // 0-1
}

export interface PlaybackOptions {
  tempo?: number;
  instrument?: InstrumentType;
  arpeggio?: boolean;
  loop?: boolean;
  duration?: number;
}

export interface AudioQueueItem {
  note: string;
  octave: number;
  duration: number;        // milliseconds
  delay: number;           // delay before playing
}
