// Core note representation
export interface Note {
  pitch: string;           // e.g., "C4", "F#5"
  scaleDegree: number;     // 1-7
  solfege: string;         // do, re, mi, fa, sol, la, ti
  isAccidental: boolean;   // Has sharp/flat not in key
  isOutOfKey: boolean;     // Chromatic note
  position: NotePosition;
}

export interface NotePosition {
  x: number;               // Pixel x coordinate
  y: number;               // Pixel y coordinate
  measure: number;
  beat: number;
}

// Key signature
export interface KeySignature {
  key: string;             // e.g., "C major", "A minor"
  sharps: number;
  flats: number;
  confidence: number;      // 0-100
  reasoning: string;
}

// Time signature
export interface TimeSignature {
  numerator: number;
  denominator: number;
  confidence: number;
}

// Scale information
export interface Scale {
  notes: string[];
  type: ScaleType;
  relativeKey: string | null;
}

export type ScaleType =
  | 'major'
  | 'natural_minor'
  | 'harmonic_minor'
  | 'melodic_minor';

// Chord representation
export interface Chord {
  name: string;            // e.g., "C major", "Dm7"
  romanNumeral: string;    // e.g., "I", "ii", "V7"
  notes: string[];
  position: ChordPosition;
  function: ChordFunction;
}

export interface ChordPosition {
  measure: number;
  beat: number;
}

export type ChordFunction =
  | 'tonic'
  | 'subdominant'
  | 'dominant'
  | 'other';

// Cadence detection
export interface Cadence {
  type: CadenceType;
  chords: string[];
  measure: number;
}

export type CadenceType =
  | 'authentic'
  | 'perfect_authentic'
  | 'imperfect_authentic'
  | 'half'
  | 'plagal'
  | 'deceptive';

// Diatonic chord set
export interface DiatonicChords {
  triads: string[];
  sevenths: string[];
}

// Analysis summary
export interface AnalysisSummary {
  summary: string;
  keyExplanation: string;
  harmonicAnalysis: string;
  suggestions: string[];
}

// Complete analysis result
export interface AnalysisResult {
  id: string;
  timestamp: Date;
  imageUri: string;
  keySignature: KeySignature;
  timeSignature?: TimeSignature;
  scale: Scale;
  notes: Note[];
  chords: Chord[];
  cadences: Cadence[];
  diatonicChords: DiatonicChords;
  analysis: AnalysisSummary;
}

// Analysis options
export interface AnalysisOptions {
  detailed?: boolean;
  focusOnChords?: boolean;
  detectMelody?: boolean;
}

// API response types
export interface AnalysisApiResponse {
  keySignature: {
    key: string;
    sharps: number;
    flats: number;
    confidence: number;
    reasoning: string;
  };
  timeSignature?: {
    numerator: number;
    denominator: number;
    confidence: number;
  };
  scale: {
    notes: string[];
    type: string;
    relativeKey: string | null;
  };
  notes?: Array<{
    pitch: string;
    scaleDegree: number;
    solfege: string;
    isAccidental: boolean;
    isOutOfKey: boolean;
    position: { x: number; y: number; measure: number; beat: number };
  }>;
  chords?: Array<{
    name: string;
    romanNumeral: string;
    notes: string[];
    position: { measure: number; beat: number };
    function: string;
  }>;
  cadences?: Array<{
    type: string;
    chords: string[];
    measure: number;
  }>;
  diatonicChords: {
    triads: string[];
    sevenths: string[];
  };
  analysis: {
    summary: string;
    keyExplanation?: string;
    harmonicAnalysis?: string;
    suggestions?: string[];
  };
}
