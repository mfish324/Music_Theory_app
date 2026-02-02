import { CircleOfFifthsPosition, ScaleDegreeInfo, Mode } from '@/types/musicTheory';

// Scale degree colors for visualization
export const SCALE_DEGREE_COLORS: Record<number, string> = {
  1: '#22c55e',  // Tonic - green
  2: '#f97316',  // Supertonic - orange
  3: '#eab308',  // Mediant - yellow
  4: '#3b82f6',  // Subdominant - blue
  5: '#8b5cf6',  // Dominant - purple
  6: '#ec4899',  // Submediant - pink
  7: '#ef4444',  // Leading Tone - red
};

// Scale degree names
export const SCALE_DEGREE_NAMES: Record<number, string> = {
  1: 'Tonic',
  2: 'Super',
  3: 'Mediant',
  4: 'Sub',
  5: 'Dom',
  6: 'Submed',
  7: 'Leading',
};

// Full scale degree names
export const SCALE_DEGREE_FULL_NAMES: Record<number, string> = {
  1: 'Tonic',
  2: 'Supertonic',
  3: 'Mediant',
  4: 'Subdominant',
  5: 'Dominant',
  6: 'Submediant',
  7: 'Leading Tone',
};

// Scale degree info with all details
export const SCALE_DEGREES: ScaleDegreeInfo[] = [
  { degree: 1, name: 'Tonic', romanNumeral: 'I', function: 'tonic', color: '#22c55e' },
  { degree: 2, name: 'Supertonic', romanNumeral: 'ii', function: 'predominant', color: '#f97316' },
  { degree: 3, name: 'Mediant', romanNumeral: 'iii', function: 'tonic', color: '#eab308' },
  { degree: 4, name: 'Subdominant', romanNumeral: 'IV', function: 'predominant', color: '#3b82f6' },
  { degree: 5, name: 'Dominant', romanNumeral: 'V', function: 'dominant', color: '#8b5cf6' },
  { degree: 6, name: 'Submediant', romanNumeral: 'vi', function: 'tonic', color: '#ec4899' },
  { degree: 7, name: 'Leading Tone', romanNumeral: 'vii°', function: 'dominant', color: '#ef4444' },
];

// Note names (sharps)
export const NOTE_NAMES_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Note names (flats)
export const NOTE_NAMES_FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Natural notes only
export const NATURAL_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

// Enharmonic equivalents mapping
export const ENHARMONIC_MAP: Record<string, string> = {
  'Db': 'C#', 'Eb': 'D#', 'Fb': 'E', 'Gb': 'F#',
  'Ab': 'G#', 'Bb': 'A#', 'Cb': 'B', 'E#': 'F', 'B#': 'C',
};

// Circle of fifths positions
export const CIRCLE_OF_FIFTHS: CircleOfFifthsPosition[] = [
  { key: 'C/Am', majorKey: 'C major', minorKey: 'A minor', sharps: 0, flats: 0, position: 0, angle: 0 },
  { key: 'G/Em', majorKey: 'G major', minorKey: 'E minor', sharps: 1, flats: 0, position: 1, angle: 30 },
  { key: 'D/Bm', majorKey: 'D major', minorKey: 'B minor', sharps: 2, flats: 0, position: 2, angle: 60 },
  { key: 'A/F#m', majorKey: 'A major', minorKey: 'F# minor', sharps: 3, flats: 0, position: 3, angle: 90 },
  { key: 'E/C#m', majorKey: 'E major', minorKey: 'C# minor', sharps: 4, flats: 0, position: 4, angle: 120 },
  { key: 'B/G#m', majorKey: 'B major', minorKey: 'G# minor', sharps: 5, flats: 0, position: 5, angle: 150 },
  { key: 'F#/D#m', majorKey: 'F# major', minorKey: 'D# minor', sharps: 6, flats: 0, position: 6, angle: 180 },
  { key: 'Db/Bbm', majorKey: 'Db major', minorKey: 'Bb minor', sharps: 0, flats: 5, position: 7, angle: 210 },
  { key: 'Ab/Fm', majorKey: 'Ab major', minorKey: 'F minor', sharps: 0, flats: 4, position: 8, angle: 240 },
  { key: 'Eb/Cm', majorKey: 'Eb major', minorKey: 'C minor', sharps: 0, flats: 3, position: 9, angle: 270 },
  { key: 'Bb/Gm', majorKey: 'Bb major', minorKey: 'G minor', sharps: 0, flats: 2, position: 10, angle: 300 },
  { key: 'F/Dm', majorKey: 'F major', minorKey: 'D minor', sharps: 0, flats: 1, position: 11, angle: 330 },
];

// Mode definitions
export const MODES: Mode[] = [
  {
    name: 'ionian',
    displayName: 'Ionian (Major)',
    intervals: [0, 2, 4, 5, 7, 9, 11],
    character: 'bright',
    chordQuality: 'major',
    description: 'The standard major scale. Bright and happy.',
  },
  {
    name: 'dorian',
    displayName: 'Dorian',
    intervals: [0, 2, 3, 5, 7, 9, 10],
    character: 'minor-bright',
    chordQuality: 'minor',
    description: 'Minor scale with a raised 6th. Jazzy, sophisticated.',
  },
  {
    name: 'phrygian',
    displayName: 'Phrygian',
    intervals: [0, 1, 3, 5, 7, 8, 10],
    character: 'dark',
    chordQuality: 'minor',
    description: 'Minor scale with a lowered 2nd. Spanish, exotic.',
  },
  {
    name: 'lydian',
    displayName: 'Lydian',
    intervals: [0, 2, 4, 6, 7, 9, 11],
    character: 'very-bright',
    chordQuality: 'major',
    description: 'Major scale with a raised 4th. Dreamy, floaty.',
  },
  {
    name: 'mixolydian',
    displayName: 'Mixolydian',
    intervals: [0, 2, 4, 5, 7, 9, 10],
    character: 'major-dark',
    chordQuality: 'major',
    description: 'Major scale with a lowered 7th. Bluesy, rock.',
  },
  {
    name: 'aeolian',
    displayName: 'Aeolian (Natural Minor)',
    intervals: [0, 2, 3, 5, 7, 8, 10],
    character: 'dark',
    chordQuality: 'minor',
    description: 'The natural minor scale. Sad, melancholic.',
  },
  {
    name: 'locrian',
    displayName: 'Locrian',
    intervals: [0, 1, 3, 5, 6, 8, 10],
    character: 'very-dark',
    chordQuality: 'diminished',
    description: 'Diminished scale. Unstable, tense.',
  },
];

// Common chord progressions
export const COMMON_PROGRESSIONS = {
  pop: [
    { name: 'I-V-vi-IV', chords: ['I', 'V', 'vi', 'IV'], description: 'The most common pop progression' },
    { name: 'vi-IV-I-V', chords: ['vi', 'IV', 'I', 'V'], description: 'Sensitive/emotional pop' },
    { name: 'I-IV-V-I', chords: ['I', 'IV', 'V', 'I'], description: 'Classic rock progression' },
  ],
  jazz: [
    { name: 'ii-V-I', chords: ['ii7', 'V7', 'Imaj7'], description: 'The most important jazz progression' },
    { name: 'I-vi-ii-V', chords: ['Imaj7', 'vi7', 'ii7', 'V7'], description: 'Rhythm changes' },
    { name: 'iii-vi-ii-V', chords: ['iii7', 'vi7', 'ii7', 'V7'], description: 'Extended turnaround' },
  ],
  classical: [
    { name: 'I-IV-V-I', chords: ['I', 'IV', 'V', 'I'], description: 'Authentic cadence' },
    { name: 'I-V-vi-iii-IV-I-IV-V', chords: ['I', 'V', 'vi', 'iii', 'IV', 'I', 'IV', 'V'], description: 'Canon progression' },
  ],
  blues: [
    { name: '12-bar blues', chords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V'], description: 'Standard 12-bar blues' },
  ],
};

// Interval names
export const INTERVAL_NAMES: Record<number, string> = {
  0: 'Unison',
  1: 'Minor 2nd',
  2: 'Major 2nd',
  3: 'Minor 3rd',
  4: 'Major 3rd',
  5: 'Perfect 4th',
  6: 'Tritone',
  7: 'Perfect 5th',
  8: 'Minor 6th',
  9: 'Major 6th',
  10: 'Minor 7th',
  11: 'Major 7th',
  12: 'Octave',
};

// Chord formulas (intervals from root)
export const CHORD_FORMULAS: Record<string, { intervals: number[]; symbol: string }> = {
  major: { intervals: [0, 4, 7], symbol: '' },
  minor: { intervals: [0, 3, 7], symbol: 'm' },
  diminished: { intervals: [0, 3, 6], symbol: '°' },
  augmented: { intervals: [0, 4, 8], symbol: '+' },
  major7: { intervals: [0, 4, 7, 11], symbol: 'maj7' },
  minor7: { intervals: [0, 3, 7, 10], symbol: 'm7' },
  dominant7: { intervals: [0, 4, 7, 10], symbol: '7' },
  half_diminished7: { intervals: [0, 3, 6, 10], symbol: 'ø7' },
  diminished7: { intervals: [0, 3, 6, 9], symbol: '°7' },
  sus2: { intervals: [0, 2, 7], symbol: 'sus2' },
  sus4: { intervals: [0, 5, 7], symbol: 'sus4' },
  add9: { intervals: [0, 4, 7, 14], symbol: 'add9' },
};

// Solfege syllables
export const SOLFEGE_MAJOR = ['do', 're', 'mi', 'fa', 'sol', 'la', 'ti'];
export const SOLFEGE_MINOR = ['do', 're', 'me', 'fa', 'sol', 'le', 'te'];
