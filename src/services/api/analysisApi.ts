import * as ImageManipulator from 'expo-image-manipulator';
import * as Crypto from 'expo-crypto';
import { AnalysisResult, AnalysisOptions, AnalysisApiResponse } from '@/types/analysis';

// Generate a UUID using expo-crypto
const generateUUID = (): string => {
  return Crypto.randomUUID();
};

// API configuration
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
}

/**
 * Analyze a sheet music image
 */
export async function analyzeImage(
  imageUri: string,
  options?: AnalysisOptions
): Promise<AnalysisResult> {
  console.log('Starting analysis for image:', imageUri);
  console.log('API Base URL:', API_BASE_URL);

  try {
    // Convert image to base64
    console.log('Converting image to base64...');
    const base64 = await imageUriToBase64(imageUri);
    console.log('Base64 length:', base64.length);

    // Call backend API
    console.log('Calling backend API...');
    const response = await fetch(`${API_BASE_URL}/api/analysis/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageBase64: base64,
        options,
      }),
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error response:', errorText);
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText };
      }
      throw new Error(errorData.details || errorData.error || `HTTP ${response.status}`);
    }

    const result: ApiResponse<AnalysisApiResponse> = await response.json();
    console.log('Response success:', result.success);

    if (!result.success || !result.data) {
      throw new Error(result.error || 'Analysis failed');
    }

    // Transform API response to AnalysisResult
    return transformApiResponse(result.data, imageUri);
  } catch (error) {
    console.error('Analysis error:', error);
    throw error;
  }
}

/**
 * Get explanation for a key signature
 */
export async function explainKey(key: string, context?: string): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/analysis/explain-key`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ key, context }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const result: ApiResponse<{ explanation: string }> = await response.json();

    if (!result.success || !result.data) {
      throw new Error(result.error || 'Failed to get explanation');
    }

    return result.data.explanation;
  } catch (error) {
    console.error('Explain key error:', error);
    throw error;
  }
}

/**
 * Check API health
 */
export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Convert image URI to base64
 */
async function imageUriToBase64(uri: string): Promise<string> {
  console.log('imageUriToBase64 called with:', uri);
  try {
    // Use ImageManipulator to get base64
    const result = await ImageManipulator.manipulateAsync(
      uri,
      [],
      { base64: true, format: ImageManipulator.SaveFormat.JPEG }
    );

    if (!result.base64) {
      throw new Error('Failed to convert image to base64');
    }

    console.log('Successfully converted to base64, length:', result.base64.length);
    return result.base64;
  } catch (error) {
    console.error('Failed to convert image to base64:', error);
    throw new Error(`Failed to process image: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Transform API response to frontend AnalysisResult type
 */
function transformApiResponse(
  apiData: AnalysisApiResponse,
  imageUri: string
): AnalysisResult {
  return {
    id: generateUUID(),
    timestamp: new Date(),
    imageUri,
    keySignature: {
      key: apiData.keySignature.key,
      sharps: apiData.keySignature.sharps,
      flats: apiData.keySignature.flats,
      confidence: apiData.keySignature.confidence,
      reasoning: apiData.keySignature.reasoning,
    },
    timeSignature: apiData.timeSignature,
    scale: {
      notes: apiData.scale.notes,
      type: apiData.scale.type as any,
      relativeKey: apiData.scale.relativeKey,
    },
    notes: apiData.notes?.map(note => ({
      pitch: note.pitch,
      scaleDegree: note.scaleDegree,
      solfege: note.solfege,
      isAccidental: note.isAccidental,
      isOutOfKey: note.isOutOfKey,
      position: note.position,
    })) || [],
    chords: apiData.chords?.map(chord => ({
      name: chord.name,
      romanNumeral: chord.romanNumeral,
      notes: chord.notes,
      position: chord.position,
      function: chord.function as any,
    })) || [],
    cadences: apiData.cadences?.map(cadence => ({
      type: cadence.type as any,
      chords: cadence.chords,
      measure: cadence.measure,
    })) || [],
    diatonicChords: {
      triads: apiData.diatonicChords.triads,
      sevenths: apiData.diatonicChords.sevenths,
    },
    analysis: {
      summary: apiData.analysis.summary,
      keyExplanation: apiData.analysis.keyExplanation || '',
      harmonicAnalysis: apiData.analysis.harmonicAnalysis || '',
      suggestions: apiData.analysis.suggestions || [],
    },
  };
}
