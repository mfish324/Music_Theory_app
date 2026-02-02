// Analysis result types (mirrored from frontend)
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

export interface KeySignature {
  key: string;
  sharps: number;
  flats: number;
  confidence: number;
  reasoning: string;
}

export interface TimeSignature {
  numerator: number;
  denominator: number;
  confidence: number;
}

export interface Scale {
  notes: string[];
  type: string;
  relativeKey: string | null;
}

export interface Note {
  pitch: string;
  scaleDegree: number;
  solfege: string;
  isAccidental: boolean;
  isOutOfKey: boolean;
  position: NotePosition;
}

export interface NotePosition {
  x: number;
  y: number;
  measure: number;
  beat: number;
}

export interface Chord {
  name: string;
  romanNumeral: string;
  notes: string[];
  position: ChordPosition;
  function: string;
}

export interface ChordPosition {
  measure: number;
  beat: number;
}

export interface Cadence {
  type: string;
  chords: string[];
  measure: number;
}

export interface DiatonicChords {
  triads: string[];
  sevenths: string[];
}

export interface AnalysisSummary {
  summary: string;
  keyExplanation?: string;
  harmonicAnalysis?: string;
  suggestions?: string[];
}

// Analysis options
export interface AnalysisOptions {
  detailed?: boolean;
  focusOnChords?: boolean;
  detectMelody?: boolean;
}

// API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
}
