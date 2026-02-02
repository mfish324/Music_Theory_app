import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { analyzeImage } from '@/services/api/analysisApi';
import { AnalysisOptions } from '@/types/analysis';

export function useAnalysis() {
  const router = useRouter();
  const {
    currentImageUri,
    currentAnalysis,
    isAnalyzing,
    analysisError,
    setCurrentImage,
    startAnalysis,
    setAnalysisResult,
    setAnalysisError,
    clearAnalysis,
  } = useAnalysisStore();

  const { addEntry } = useHistoryStore();

  /**
   * Analyze the current image
   */
  const analyze = useCallback(async (options?: AnalysisOptions) => {
    if (!currentImageUri) {
      setAnalysisError('No image selected');
      return;
    }

    startAnalysis();

    try {
      const result = await analyzeImage(currentImageUri, options);
      setAnalysisResult(result);

      // Add to history
      addEntry(result);

      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Analysis failed';
      setAnalysisError(message);
      throw error;
    }
  }, [currentImageUri, startAnalysis, setAnalysisResult, setAnalysisError, addEntry]);

  /**
   * Capture and analyze flow
   */
  const captureAndAnalyze = useCallback(async (imageUri: string, options?: AnalysisOptions) => {
    setCurrentImage(imageUri);
    startAnalysis();
    router.push('/(tabs)/analysis');

    try {
      const result = await analyzeImage(imageUri, options);
      setAnalysisResult(result);
      addEntry(result);
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Analysis failed';
      setAnalysisError(message);
      throw error;
    }
  }, [setCurrentImage, startAnalysis, setAnalysisResult, setAnalysisError, addEntry, router]);

  /**
   * Reset analysis state
   */
  const reset = useCallback(() => {
    clearAnalysis();
  }, [clearAnalysis]);

  return {
    // State
    currentImageUri,
    currentAnalysis,
    isAnalyzing,
    analysisError,

    // Actions
    analyze,
    captureAndAnalyze,
    setImage: setCurrentImage,
    reset,
  };
}
