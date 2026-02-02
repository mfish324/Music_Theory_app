import { CIRCLE_OF_FIFTHS } from '@/constants/musicConstants';
import { CircleOfFifthsPosition } from '@/types/musicTheory';

/**
 * Get the position on the circle of fifths for a given key
 */
export function getCirclePosition(key: string): CircleOfFifthsPosition | undefined {
  return CIRCLE_OF_FIFTHS.find(
    pos => pos.majorKey === key || pos.minorKey === key
  );
}

/**
 * Get the index position (0-11) for a key on the circle
 */
export function getCircleIndex(key: string): number {
  const position = getCirclePosition(key);
  return position?.position ?? 0;
}

/**
 * Get related keys from circle of fifths (neighboring keys)
 */
export function getCircleNeighbors(key: string): {
  fifthUp: { major: string; minor: string };
  fifthDown: { major: string; minor: string };
} {
  const index = getCircleIndex(key);

  const nextIndex = (index + 1) % 12;
  const prevIndex = (index - 1 + 12) % 12;

  const next = CIRCLE_OF_FIFTHS[nextIndex];
  const prev = CIRCLE_OF_FIFTHS[prevIndex];

  return {
    fifthUp: { major: next.majorKey, minor: next.minorKey },
    fifthDown: { major: prev.majorKey, minor: prev.minorKey },
  };
}

/**
 * Get all closely related keys (within 1 step on circle)
 */
export function getCloselyRelatedKeys(key: string): string[] {
  const position = getCirclePosition(key);
  if (!position) return [];

  const index = position.position;
  const isMajor = key.includes('major');

  const relatedPositions = [
    CIRCLE_OF_FIFTHS[(index - 1 + 12) % 12],
    CIRCLE_OF_FIFTHS[index],
    CIRCLE_OF_FIFTHS[(index + 1) % 12],
  ];

  const keys: string[] = [];
  relatedPositions.forEach(pos => {
    keys.push(pos.majorKey);
    keys.push(pos.minorKey);
  });

  // Remove duplicates and the original key
  return [...new Set(keys)].filter(k => k !== key);
}

/**
 * Calculate the distance between two keys on the circle
 * Returns the minimum number of steps (0-6)
 */
export function getCircleDistance(key1: string, key2: string): number {
  const index1 = getCircleIndex(key1);
  const index2 = getCircleIndex(key2);

  const diff = Math.abs(index1 - index2);
  return Math.min(diff, 12 - diff);
}

/**
 * Determine if two keys are enharmonic equivalents
 */
export function areEnharmonicKeys(key1: string, key2: string): boolean {
  const enharmonicPairs: [string, string][] = [
    ['F# major', 'Gb major'],
    ['C# major', 'Db major'],
    ['D# minor', 'Eb minor'],
    ['G# minor', 'Ab minor'],
  ];

  return enharmonicPairs.some(
    ([a, b]) => (key1 === a && key2 === b) || (key1 === b && key2 === a)
  );
}

/**
 * Get the angle in degrees for rendering a key on the circle
 */
export function getKeyAngle(key: string): number {
  const position = getCirclePosition(key);
  return position?.angle ?? 0;
}

/**
 * Convert circle index to angle
 */
export function indexToAngle(index: number): number {
  return index * 30; // 360 / 12 = 30 degrees per position
}

/**
 * Get coordinates on a circle for a given angle
 */
export function getCircleCoordinates(
  angle: number,
  radius: number,
  centerX: number,
  centerY: number
): { x: number; y: number } {
  // Convert to radians and adjust for 12 o'clock start
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(radians),
    y: centerY + radius * Math.sin(radians),
  };
}

/**
 * Get ordered list of keys going clockwise from C
 */
export function getOrderedKeys(startFromKey?: string): CircleOfFifthsPosition[] {
  if (!startFromKey) return CIRCLE_OF_FIFTHS;

  const startIndex = getCircleIndex(startFromKey);
  return [
    ...CIRCLE_OF_FIFTHS.slice(startIndex),
    ...CIRCLE_OF_FIFTHS.slice(0, startIndex),
  ];
}

/**
 * Get keys with the same number of sharps/flats
 */
export function getKeysWithSameSignature(key: string): string[] {
  const position = getCirclePosition(key);
  if (!position) return [key];

  return [position.majorKey, position.minorKey];
}
