import { AnalysisOptions } from '../types';

/**
 * Build the analysis prompt for Claude Vision
 */
export function buildAnalysisPrompt(options: AnalysisOptions): string {
  return `Analyze this sheet music image and provide a comprehensive music theory analysis.

Return your analysis as a JSON object with this exact structure:

{
  "keySignature": {
    "key": "C major",
    "sharps": 0,
    "flats": 0,
    "confidence": 95,
    "reasoning": "Explanation of how you determined the key"
  },
  "timeSignature": {
    "numerator": 4,
    "denominator": 4,
    "confidence": 90
  },
  "scale": {
    "notes": ["C", "D", "E", "F", "G", "A", "B"],
    "type": "major",
    "relativeKey": "A minor"
  },
  "notes": [
    {
      "pitch": "C4",
      "scaleDegree": 1,
      "solfege": "do",
      "isAccidental": false,
      "isOutOfKey": false,
      "position": { "x": 100, "y": 200, "measure": 1, "beat": 1 }
    }
  ],
  "chords": [
    {
      "name": "C major",
      "romanNumeral": "I",
      "notes": ["C", "E", "G"],
      "position": { "measure": 1, "beat": 1 },
      "function": "tonic"
    }
  ],
  "cadences": [
    {
      "type": "authentic",
      "chords": ["V", "I"],
      "measure": 4
    }
  ],
  "diatonicChords": {
    "triads": ["I", "ii", "iii", "IV", "V", "vi", "vii°"],
    "sevenths": ["Imaj7", "ii7", "iii7", "IVmaj7", "V7", "vi7", "viiø7"]
  },
  "analysis": {
    "summary": "Brief summary of the piece's harmonic content",
    "keyExplanation": "Detailed explanation of why this key was identified",
    "harmonicAnalysis": "Overview of the harmonic structure",
    "suggestions": ["Common progression 1", "Common progression 2"]
  }
}

Guidelines:
1. Examine the key signature at the beginning of the staff to determine sharps or flats
2. Look at the notes and their relationships to confirm the key
3. Identify any accidentals that might indicate borrowed chords or modulations
4. If you see chord symbols or Roman numerals, include them in your analysis
5. Provide a confidence score (0-100) for your key signature determination
6. Include reasoning explaining how you identified the key

${options.detailed ? '- Provide the most detailed analysis possible, including every visible note with positions.' : ''}
${options.focusOnChords ? '- Focus particularly on chord identification and harmonic analysis.' : ''}

IMPORTANT: Respond ONLY with the JSON object. No additional text before or after.`;
}

/**
 * Build prompt for key signature explanation
 */
export function buildKeyExplanationPrompt(key: string, context?: string): string {
  return `Explain the key signature of ${key} in a way that's educational and easy to understand.

${context ? `Additional context: ${context}` : ''}

Please include:
1. How many sharps or flats are in this key signature and which notes they are
2. The notes in the major/minor scale
3. The relative major or minor key
4. Common chord progressions used in this key
5. Famous songs or pieces written in this key (if applicable)
6. Any interesting characteristics or "mood" associated with this key

Keep the explanation concise but informative, suitable for a music student.`;
}

/**
 * Build prompt for chord progression suggestions
 */
export function buildProgressionPrompt(key: string, style?: string): string {
  return `Suggest chord progressions for the key of ${key}${style ? ` in a ${style} style` : ''}.

Provide 5 progressions with:
1. The Roman numeral notation
2. The actual chord names
3. A brief description of when/how to use it
4. Any variations or extensions

Format as JSON:
{
  "progressions": [
    {
      "name": "Pop Four Chord",
      "romanNumerals": ["I", "V", "vi", "IV"],
      "chords": ["C", "G", "Am", "F"],
      "description": "The most common pop progression",
      "variations": ["Add sevenths for a jazz feel"]
    }
  ]
}`;
}
