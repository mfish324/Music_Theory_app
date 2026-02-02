// Note names
export type NoteName =
  | 'C' | 'C#' | 'Db'
  | 'D' | 'D#' | 'Eb'
  | 'E' | 'Fb' | 'E#'
  | 'F' | 'F#' | 'Gb'
  | 'G' | 'G#' | 'Ab'
  | 'A' | 'A#' | 'Bb'
  | 'B' | 'Cb' | 'B#';

export type NaturalNote = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';

// Interval types
export type IntervalQuality =
  | 'perfect'
  | 'major'
  | 'minor'
  | 'augmented'
  | 'diminished';

export interface Interval {
  semitones: number;
  quality: IntervalQuality;
  number: number;  // 1 = unison, 2 = second, etc.
  name: string;    // e.g., "perfect fifth"
}

// Mode definitions
export type ModeName =
  | 'ionian'
  | 'dorian'
  | 'phrygian'
  | 'lydian'
  | 'mixolydian'
  | 'aeolian'
  | 'locrian';

export interface Mode {
  name: ModeName;
  displayName: string;
  intervals: number[];     // Semitones from root
  character: string;       // "bright", "dark", etc.
  chordQuality: string;    // Chord built on first degree
  description: string;
}

// Chord types
export type ChordQuality =
  | 'major'
  | 'minor'
  | 'diminished'
  | 'augmented'
  | 'major7'
  | 'minor7'
  | 'dominant7'
  | 'half_diminished7'
  | 'diminished7'
  | 'sus2'
  | 'sus4'
  | 'add9';

export interface ChordDefinition {
  root: string;
  quality: ChordQuality;
  intervals: number[];
  notes: string[];
  symbol: string;          // e.g., "Cmaj7", "Dm", "G7"
}

// Circle of fifths position
export interface CircleOfFifthsPosition {
  key: string;
  position: number;        // 0-11 (clock positions)
  majorKey: string;
  minorKey: string;
  sharps: number;
  flats: number;
  angle: number;           // Degrees for rendering
}

// Scale degree info
export interface ScaleDegreeInfo {
  degree: number;
  name: string;
  romanNumeral: string;
  function: 'tonic' | 'predominant' | 'dominant';
  color: string;
}

// Roman numeral chord representation
export interface RomanNumeralChord {
  numeral: string;
  quality: string;
  degree: number;
}

// Key signature definition
export interface KeySignatureDefinition {
  key: string;
  sharps: number;
  flats: number;
  accidentals: string[];
  relativeKey: string;
  parallelKey: string;
}
