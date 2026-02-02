import { KeySignatureDefinition } from '@/types/musicTheory';

// Complete key signature definitions
export const KEY_SIGNATURES: Record<string, { sharps: number; flats: number; accidentals: string[] }> = {
  // Major keys
  'C major': { sharps: 0, flats: 0, accidentals: [] },
  'G major': { sharps: 1, flats: 0, accidentals: ['F#'] },
  'D major': { sharps: 2, flats: 0, accidentals: ['F#', 'C#'] },
  'A major': { sharps: 3, flats: 0, accidentals: ['F#', 'C#', 'G#'] },
  'E major': { sharps: 4, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#'] },
  'B major': { sharps: 5, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#'] },
  'F# major': { sharps: 6, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#'] },
  'C# major': { sharps: 7, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'] },
  'F major': { sharps: 0, flats: 1, accidentals: ['Bb'] },
  'Bb major': { sharps: 0, flats: 2, accidentals: ['Bb', 'Eb'] },
  'Eb major': { sharps: 0, flats: 3, accidentals: ['Bb', 'Eb', 'Ab'] },
  'Ab major': { sharps: 0, flats: 4, accidentals: ['Bb', 'Eb', 'Ab', 'Db'] },
  'Db major': { sharps: 0, flats: 5, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'] },
  'Gb major': { sharps: 0, flats: 6, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'] },
  'Cb major': { sharps: 0, flats: 7, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'] },

  // Minor keys
  'A minor': { sharps: 0, flats: 0, accidentals: [] },
  'E minor': { sharps: 1, flats: 0, accidentals: ['F#'] },
  'B minor': { sharps: 2, flats: 0, accidentals: ['F#', 'C#'] },
  'F# minor': { sharps: 3, flats: 0, accidentals: ['F#', 'C#', 'G#'] },
  'C# minor': { sharps: 4, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#'] },
  'G# minor': { sharps: 5, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#'] },
  'D# minor': { sharps: 6, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#'] },
  'A# minor': { sharps: 7, flats: 0, accidentals: ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'] },
  'D minor': { sharps: 0, flats: 1, accidentals: ['Bb'] },
  'G minor': { sharps: 0, flats: 2, accidentals: ['Bb', 'Eb'] },
  'C minor': { sharps: 0, flats: 3, accidentals: ['Bb', 'Eb', 'Ab'] },
  'F minor': { sharps: 0, flats: 4, accidentals: ['Bb', 'Eb', 'Ab', 'Db'] },
  'Bb minor': { sharps: 0, flats: 5, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb'] },
  'Eb minor': { sharps: 0, flats: 6, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'] },
  'Ab minor': { sharps: 0, flats: 7, accidentals: ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'] },
};

/**
 * Get key signature info for a given key
 */
export function getKeySignature(key: string): { sharps: number; flats: number; accidentals: string[] } | null {
  return KEY_SIGNATURES[key] || null;
}

/**
 * Get the key from a given number of sharps or flats
 */
export function getKeyFromSignature(sharps: number, flats: number, preferMajor: boolean = true): string {
  // Find matching keys
  const matchingKeys = Object.entries(KEY_SIGNATURES).filter(
    ([_, sig]) => sig.sharps === sharps && sig.flats === flats
  );

  if (matchingKeys.length === 0) return 'C major';

  // Prefer major or minor based on parameter
  const majorKey = matchingKeys.find(([key]) => key.includes('major'));
  const minorKey = matchingKeys.find(([key]) => key.includes('minor'));

  if (preferMajor && majorKey) return majorKey[0];
  if (!preferMajor && minorKey) return minorKey[0];

  return matchingKeys[0][0];
}

/**
 * Get all possible keys for a given signature
 */
export function getKeysFromSignature(sharps: number, flats: number): string[] {
  return Object.entries(KEY_SIGNATURES)
    .filter(([_, sig]) => sig.sharps === sharps && sig.flats === flats)
    .map(([key]) => key);
}

/**
 * Get the dominant key (key of V)
 */
export function getDominantKey(key: string): string {
  const fifthsMap: Record<string, string> = {
    'C major': 'G major', 'G major': 'D major', 'D major': 'A major',
    'A major': 'E major', 'E major': 'B major', 'B major': 'F# major',
    'F# major': 'C# major', 'F major': 'C major', 'Bb major': 'F major',
    'Eb major': 'Bb major', 'Ab major': 'Eb major', 'Db major': 'Ab major',
    'Gb major': 'Db major',
    'A minor': 'E minor', 'E minor': 'B minor', 'B minor': 'F# minor',
    'F# minor': 'C# minor', 'C# minor': 'G# minor', 'G# minor': 'D# minor',
    'D minor': 'A minor', 'G minor': 'D minor', 'C minor': 'G minor',
    'F minor': 'C minor', 'Bb minor': 'F minor', 'Eb minor': 'Bb minor',
  };
  return fifthsMap[key] || key;
}

/**
 * Get the subdominant key (key of IV)
 */
export function getSubdominantKey(key: string): string {
  const fourthsMap: Record<string, string> = {
    'C major': 'F major', 'G major': 'C major', 'D major': 'G major',
    'A major': 'D major', 'E major': 'A major', 'B major': 'E major',
    'F# major': 'B major', 'F major': 'Bb major', 'Bb major': 'Eb major',
    'Eb major': 'Ab major', 'Ab major': 'Db major', 'Db major': 'Gb major',
    'A minor': 'D minor', 'E minor': 'A minor', 'B minor': 'E minor',
    'F# minor': 'B minor', 'C# minor': 'F# minor', 'G# minor': 'C# minor',
    'D minor': 'G minor', 'G minor': 'C minor', 'C minor': 'F minor',
    'F minor': 'Bb minor', 'Bb minor': 'Eb minor',
  };
  return fourthsMap[key] || key;
}

/**
 * Get all related keys for a given key
 */
export function getRelatedKeys(key: string): {
  relative: string;
  parallel: string;
  dominant: string;
  subdominant: string;
} {
  const isMajor = key.toLowerCase().includes('major');
  const root = key.split(' ')[0];

  // Import these from scales.ts to avoid circular dependency
  const relative = isMajor
    ? `${getRelativeMinorRoot(root)} minor`
    : `${getRelativeMajorRoot(root)} major`;

  const parallel = isMajor ? `${root} minor` : `${root} major`;

  return {
    relative,
    parallel,
    dominant: getDominantKey(key),
    subdominant: getSubdominantKey(key),
  };
}

// Helper functions to avoid circular imports
function getRelativeMinorRoot(majorRoot: string): string {
  const map: Record<string, string> = {
    'C': 'A', 'G': 'E', 'D': 'B', 'A': 'F#', 'E': 'C#', 'B': 'G#', 'F#': 'D#',
    'F': 'D', 'Bb': 'G', 'Eb': 'C', 'Ab': 'F', 'Db': 'Bb', 'Gb': 'Eb', 'Cb': 'Ab',
  };
  return map[majorRoot] || 'A';
}

function getRelativeMajorRoot(minorRoot: string): string {
  const map: Record<string, string> = {
    'A': 'C', 'E': 'G', 'B': 'D', 'F#': 'A', 'C#': 'E', 'G#': 'B', 'D#': 'F#',
    'D': 'F', 'G': 'Bb', 'C': 'Eb', 'F': 'Ab', 'Bb': 'Db', 'Eb': 'Gb', 'Ab': 'Cb',
  };
  return map[minorRoot] || 'C';
}

/**
 * Check if a note is diatonic to a key
 */
export function isNoteDiatonic(note: string, key: string): boolean {
  const keySignature = getKeySignature(key);
  if (!keySignature) return false;

  // Simplified check - would need scale building for full accuracy
  return true; // Implement properly with scale checking
}

/**
 * Get list of all major keys
 */
export function getAllMajorKeys(): string[] {
  return Object.keys(KEY_SIGNATURES).filter(key => key.includes('major'));
}

/**
 * Get list of all minor keys
 */
export function getAllMinorKeys(): string[] {
  return Object.keys(KEY_SIGNATURES).filter(key => key.includes('minor'));
}
