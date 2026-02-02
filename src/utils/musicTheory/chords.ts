import { NOTE_NAMES_SHARPS, NOTE_NAMES_FLATS, CHORD_FORMULAS } from '@/constants/musicConstants';
import { normalizeNote, getNoteIndex, buildScale } from './scales';
import { ChordQuality } from '@/types/musicTheory';

/**
 * Build a chord from a root note and quality
 */
export function buildChord(root: string, quality: string): string[] {
  const rootIndex = getNoteIndex(root);
  if (rootIndex === -1) return [];

  const formula = CHORD_FORMULAS[quality];
  if (!formula) return [];

  return formula.intervals.map(interval =>
    NOTE_NAMES_SHARPS[(rootIndex + interval) % 12]
  );
}

/**
 * Get the chord symbol for a given root and quality
 */
export function getChordSymbol(root: string, quality: string): string {
  const formula = CHORD_FORMULAS[quality];
  if (!formula) return root;
  return `${root}${formula.symbol}`;
}

/**
 * Get diatonic triads for a key
 */
export function getDiatonicTriads(key: string): string[] {
  const isMajor = key.toLowerCase().includes('major');

  if (isMajor) {
    return ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
  } else {
    return ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];
  }
}

/**
 * Get diatonic seventh chords for a key
 */
export function getDiatonicSevenths(key: string): string[] {
  const isMajor = key.toLowerCase().includes('major');

  if (isMajor) {
    return ['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7'];
  } else {
    return ['i7', 'iiø7', 'IIImaj7', 'iv7', 'v7', 'VImaj7', 'VII7'];
  }
}

/**
 * Get actual chord names for diatonic triads
 */
export function getDiatonicTriadNames(key: string): string[] {
  const root = key.split(' ')[0];
  const isMajor = key.toLowerCase().includes('major');
  const scaleType = isMajor ? 'major' : 'natural_minor';
  const scale = buildScale(root, scaleType);

  const majorTriadQualities = ['major', 'minor', 'minor', 'major', 'major', 'minor', 'diminished'];
  const minorTriadQualities = ['minor', 'diminished', 'major', 'minor', 'minor', 'major', 'major'];
  const qualities = isMajor ? majorTriadQualities : minorTriadQualities;

  return scale.map((note, index) => getChordSymbol(note, qualities[index]));
}

/**
 * Get actual chord names for diatonic sevenths
 */
export function getDiatonicSeventhNames(key: string): string[] {
  const root = key.split(' ')[0];
  const isMajor = key.toLowerCase().includes('major');
  const scaleType = isMajor ? 'major' : 'natural_minor';
  const scale = buildScale(root, scaleType);

  const majorSeventhQualities = ['major7', 'minor7', 'minor7', 'major7', 'dominant7', 'minor7', 'half_diminished7'];
  const minorSeventhQualities = ['minor7', 'half_diminished7', 'major7', 'minor7', 'minor7', 'major7', 'dominant7'];
  const qualities = isMajor ? majorSeventhQualities : minorSeventhQualities;

  return scale.map((note, index) => getChordSymbol(note, qualities[index]));
}

/**
 * Analyze a chord to determine its quality
 */
export function analyzeChordQuality(notes: string[]): ChordQuality | null {
  if (notes.length < 3) return null;

  const normalizedNotes = notes.map(normalizeNote);
  const rootIndex = getNoteIndex(normalizedNotes[0]);

  // Calculate intervals from root
  const intervals = normalizedNotes.map(note => {
    const noteIndex = getNoteIndex(note);
    return (noteIndex - rootIndex + 12) % 12;
  }).sort((a, b) => a - b);

  // Check against known formulas
  for (const [quality, formula] of Object.entries(CHORD_FORMULAS)) {
    if (arraysEqual(intervals, formula.intervals)) {
      return quality as ChordQuality;
    }
  }

  return null;
}

/**
 * Get chord tones with specified octave
 */
export function getChordWithOctaves(root: string, quality: string, octave: number = 4): string[] {
  const notes = buildChord(root, quality);
  const rootIndex = getNoteIndex(root);
  let currentOctave = octave;

  return notes.map((note, index) => {
    if (index > 0) {
      const currentNoteIndex = getNoteIndex(note);
      // If current note index is less than root, it's in the next octave
      if (currentNoteIndex < rootIndex) {
        return `${note}${currentOctave + 1}`;
      }
    }
    return `${note}${currentOctave}`;
  });
}

/**
 * Get inversion of a chord
 */
export function getChordInversion(notes: string[], inversion: number): string[] {
  const rotated = [...notes];
  for (let i = 0; i < inversion; i++) {
    const first = rotated.shift();
    if (first) rotated.push(first);
  }
  return rotated;
}

/**
 * Identify chord function (tonic, subdominant, dominant)
 */
export function getChordFunction(romanNumeral: string): 'tonic' | 'subdominant' | 'dominant' | 'other' {
  const numeral = romanNumeral.replace(/[^iIvV°ø]/g, '').toLowerCase();

  if (['i', 'iii', 'vi'].includes(numeral)) return 'tonic';
  if (['ii', 'iv'].includes(numeral)) return 'subdominant';
  if (['v', 'vii'].includes(numeral)) return 'dominant';

  return 'other';
}

// Helper function
function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((val, index) => val === b[index]);
}
