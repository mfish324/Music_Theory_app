import { NOTE_NAMES_SHARPS, NOTE_NAMES_FLATS, ENHARMONIC_MAP, SOLFEGE_MAJOR, SOLFEGE_MINOR } from '@/constants/musicConstants';

// Scale patterns (semitones from root)
export interface ScaleDefinition {
  intervals: number[];
  solfege: string[];
}

export const SCALE_PATTERNS: Record<string, ScaleDefinition> = {
  major: {
    intervals: [0, 2, 4, 5, 7, 9, 11],
    solfege: SOLFEGE_MAJOR,
  },
  natural_minor: {
    intervals: [0, 2, 3, 5, 7, 8, 10],
    solfege: SOLFEGE_MINOR,
  },
  harmonic_minor: {
    intervals: [0, 2, 3, 5, 7, 8, 11],
    solfege: ['do', 're', 'me', 'fa', 'sol', 'le', 'ti'],
  },
  melodic_minor: {
    intervals: [0, 2, 3, 5, 7, 9, 11],
    solfege: ['do', 're', 'me', 'fa', 'sol', 'la', 'ti'],
  },
  pentatonic_major: {
    intervals: [0, 2, 4, 7, 9],
    solfege: ['do', 're', 'mi', 'sol', 'la'],
  },
  pentatonic_minor: {
    intervals: [0, 3, 5, 7, 10],
    solfege: ['do', 'me', 'fa', 'sol', 'te'],
  },
  blues: {
    intervals: [0, 3, 5, 6, 7, 10],
    solfege: ['do', 'me', 'fa', 'fi', 'sol', 'te'],
  },
};

/**
 * Normalize a note name to its sharp equivalent
 */
export function normalizeNote(note: string): string {
  return ENHARMONIC_MAP[note] || note;
}

/**
 * Get the index of a note in the chromatic scale (0-11)
 */
export function getNoteIndex(note: string): number {
  const normalized = normalizeNote(note);
  const index = NOTE_NAMES_SHARPS.indexOf(normalized);
  if (index === -1) {
    // Try without normalization
    return NOTE_NAMES_SHARPS.indexOf(note);
  }
  return index;
}

/**
 * Build a scale from a root note
 */
export function buildScale(root: string, scaleType: string, useFlats: boolean = false): string[] {
  const noteNames = useFlats ? NOTE_NAMES_FLATS : NOTE_NAMES_SHARPS;
  const rootIndex = getNoteIndex(root);

  if (rootIndex === -1) return [];

  const pattern = SCALE_PATTERNS[scaleType];
  if (!pattern) return [];

  return pattern.intervals.map(interval =>
    noteNames[(rootIndex + interval) % 12]
  );
}

/**
 * Get the scale degree of a note within a scale (1-indexed)
 */
export function getScaleDegree(note: string, scale: string[]): number {
  const normalizedNote = normalizeNote(note);
  const index = scale.findIndex(n => normalizeNote(n) === normalizedNote);
  return index === -1 ? 0 : index + 1;
}

/**
 * Check if a note is in a given scale
 */
export function isNoteInScale(note: string, scale: string[]): boolean {
  return getScaleDegree(note, scale) > 0;
}

/**
 * Get solfege syllable for a scale degree
 */
export function getSolfege(degree: number, isMajor: boolean = true): string {
  const solfege = isMajor ? SOLFEGE_MAJOR : SOLFEGE_MINOR;
  return solfege[(degree - 1) % 7] || '';
}

/**
 * Get the relative minor key from a major key
 */
export function getRelativeMinor(majorKey: string): string {
  const root = majorKey.replace(' major', '').replace(' Major', '');
  const rootIndex = getNoteIndex(root);
  const minorRootIndex = (rootIndex + 9) % 12;
  const minorRoot = NOTE_NAMES_SHARPS[minorRootIndex];
  return `${minorRoot} minor`;
}

/**
 * Get the relative major key from a minor key
 */
export function getRelativeMajor(minorKey: string): string {
  const root = minorKey.replace(' minor', '').replace(' Minor', '');
  const rootIndex = getNoteIndex(root);
  const majorRootIndex = (rootIndex + 3) % 12;
  const majorRoot = NOTE_NAMES_SHARPS[majorRootIndex];
  return `${majorRoot} major`;
}

/**
 * Get the parallel minor of a major key
 */
export function getParallelMinor(majorKey: string): string {
  const root = majorKey.replace(' major', '').replace(' Major', '');
  return `${root} minor`;
}

/**
 * Get the parallel major of a minor key
 */
export function getParallelMajor(minorKey: string): string {
  const root = minorKey.replace(' minor', '').replace(' Minor', '');
  return `${root} major`;
}

/**
 * Determine if a key uses flats or sharps
 */
export function keyUsesFlats(key: string): boolean {
  const flatKeys = ['F major', 'Bb major', 'Eb major', 'Ab major', 'Db major', 'Gb major', 'Cb major',
                    'D minor', 'G minor', 'C minor', 'F minor', 'Bb minor', 'Eb minor', 'Ab minor'];
  return flatKeys.some(k => key.toLowerCase().includes(k.toLowerCase()));
}

/**
 * Get the notes of a scale with octave numbers
 */
export function getScaleWithOctaves(root: string, scaleType: string, startOctave: number = 4): string[] {
  const scale = buildScale(root, scaleType);
  const rootIndex = getNoteIndex(root);
  let currentOctave = startOctave;

  return scale.map((note, index) => {
    if (index > 0) {
      const prevNoteIndex = getNoteIndex(scale[index - 1]);
      const currentNoteIndex = getNoteIndex(note);
      // If current note index is less than previous, we've crossed an octave
      if (currentNoteIndex < prevNoteIndex) {
        currentOctave++;
      }
    }
    return `${note}${currentOctave}`;
  });
}
