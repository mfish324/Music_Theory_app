import Anthropic from '@anthropic-ai/sdk';
import { v4 as uuidv4 } from 'uuid';
import { AnalysisResult, AnalysisOptions } from '../types';
import { buildAnalysisPrompt, buildKeyExplanationPrompt } from '../utils/prompts';

// Lazy initialization of Anthropic client
let anthropic: Anthropic | null = null;

function getAnthropicClient(): Anthropic {
  if (!anthropic) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    console.log('Initializing Anthropic client with key:', apiKey ? `${apiKey.substring(0, 10)}...` : 'MISSING');
    if (!apiKey) {
      throw new Error('ANTHROPIC_API_KEY environment variable is not set');
    }
    anthropic = new Anthropic({ apiKey });
  }
  return anthropic;
}

/**
 * Analyze sheet music image using Claude Vision
 */
export async function analyzeSheetMusic(
  imageBase64: string,
  options: AnalysisOptions = {}
): Promise<AnalysisResult> {
  const prompt = buildAnalysisPrompt(options);

  // Clean up base64 if it has data URI prefix
  let cleanBase64 = imageBase64;
  if (imageBase64.startsWith('data:image/')) {
    cleanBase64 = imageBase64.split(',')[1];
  }

  try {
    const response = await getAnthropicClient().messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/jpeg',
                data: cleanBase64,
              },
            },
            {
              type: 'text',
              text: prompt,
            },
          ],
        },
      ],
    });

    // Extract text from response
    const textContent = response.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text response from Claude');
    }

    // Parse the response
    const analysisData = parseAnalysisResponse(textContent.text);

    // Add metadata
    return {
      id: uuidv4(),
      timestamp: new Date(),
      imageUri: '', // Will be set by client
      ...analysisData,
    };
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to analyze sheet music'
    );
  }
}

/**
 * Get explanation for a key signature
 */
export async function explainKeySignature(
  key: string,
  context?: string
): Promise<string> {
  const prompt = buildKeyExplanationPrompt(key, context);

  try {
    const response = await getAnthropicClient().messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const textContent = response.content.find(c => c.type === 'text');
    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text response from Claude');
    }

    return textContent.text;
  } catch (error) {
    console.error('Claude API error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to explain key signature'
    );
  }
}

/**
 * Parse Claude's response into structured analysis data
 */
function parseAnalysisResponse(responseText: string): Omit<AnalysisResult, 'id' | 'timestamp' | 'imageUri'> {
  // Try to extract JSON from the response
  let jsonData: any;

  // Check for JSON in code blocks
  const jsonMatch = responseText.match(/```(?:json)?\n?([\s\S]*?)\n?```/);
  if (jsonMatch) {
    try {
      jsonData = JSON.parse(jsonMatch[1]);
    } catch (e) {
      // Fall through to try other methods
    }
  }

  // Try parsing the entire response as JSON
  if (!jsonData) {
    try {
      jsonData = JSON.parse(responseText);
    } catch (e) {
      // Create default response with extracted info
      jsonData = createDefaultAnalysis(responseText);
    }
  }

  // Ensure all required fields exist with defaults
  return {
    keySignature: {
      key: jsonData.keySignature?.key || 'C major',
      sharps: jsonData.keySignature?.sharps || 0,
      flats: jsonData.keySignature?.flats || 0,
      confidence: jsonData.keySignature?.confidence || 50,
      reasoning: jsonData.keySignature?.reasoning || 'Unable to determine reasoning',
    },
    timeSignature: jsonData.timeSignature,
    scale: {
      notes: jsonData.scale?.notes || ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
      type: jsonData.scale?.type || 'major',
      relativeKey: jsonData.scale?.relativeKey || null,
    },
    notes: jsonData.notes || [],
    chords: jsonData.chords || [],
    cadences: jsonData.cadences || [],
    diatonicChords: {
      triads: jsonData.diatonicChords?.triads || ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
      sevenths: jsonData.diatonicChords?.sevenths || ['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7'],
    },
    analysis: {
      summary: jsonData.analysis?.summary || 'Analysis completed',
      keyExplanation: jsonData.analysis?.keyExplanation || '',
      harmonicAnalysis: jsonData.analysis?.harmonicAnalysis || '',
      suggestions: jsonData.analysis?.suggestions || [],
    },
  };
}

/**
 * Create default analysis when JSON parsing fails
 */
function createDefaultAnalysis(text: string): any {
  // Try to extract key information from text
  const keyMatch = text.match(/([A-G][#b]?)\s*(major|minor)/i);
  const key = keyMatch ? `${keyMatch[1]} ${keyMatch[2].toLowerCase()}` : 'C major';

  const isMajor = key.includes('major');
  const root = key.split(' ')[0];

  return {
    keySignature: {
      key,
      sharps: 0,
      flats: 0,
      confidence: 30,
      reasoning: 'Extracted from text analysis',
    },
    scale: {
      notes: getDefaultScale(root, isMajor),
      type: isMajor ? 'major' : 'natural_minor',
      relativeKey: null,
    },
    diatonicChords: {
      triads: isMajor
        ? ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°']
        : ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
      sevenths: isMajor
        ? ['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7']
        : ['i7', 'iiø7', 'IIImaj7', 'iv7', 'v7', 'VImaj7', 'VII7'],
    },
    analysis: {
      summary: text.slice(0, 200),
      suggestions: [],
    },
  };
}

/**
 * Get default scale notes for a key
 */
function getDefaultScale(root: string, isMajor: boolean): string[] {
  const noteOrder = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const rootIndex = noteOrder.indexOf(root.charAt(0));

  if (rootIndex === -1) return ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

  const scale: string[] = [];
  for (let i = 0; i < 7; i++) {
    scale.push(noteOrder[(rootIndex + i) % 7]);
  }

  return scale;
}
