import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnalysisResult } from '@/types/analysis';

interface AnalysisState {
  // Current analysis
  currentAnalysis: AnalysisResult | null;
  isAnalyzing: boolean;
  analysisError: string | null;

  // Current image
  currentImageUri: string | null;
  currentImageBase64: string | null;

  // Overlay settings
  showOverlay: boolean;
  overlayOpacity: number;
  showNoteColors: boolean;
  showRomanNumerals: boolean;
  showCadences: boolean;

  // Actions
  setCurrentImage: (uri: string, base64?: string) => void;
  startAnalysis: () => void;
  setAnalysisResult: (result: AnalysisResult) => void;
  setAnalysisError: (error: string) => void;
  clearAnalysis: () => void;

  // Overlay actions
  toggleOverlay: () => void;
  setOverlayOpacity: (opacity: number) => void;
  toggleNoteColors: () => void;
  toggleRomanNumerals: () => void;
  toggleCadences: () => void;
}

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentAnalysis: null,
      isAnalyzing: false,
      analysisError: null,
      currentImageUri: null,
      currentImageBase64: null,
      showOverlay: true,
      overlayOpacity: 0.8,
      showNoteColors: true,
      showRomanNumerals: true,
      showCadences: true,

      // Actions
      setCurrentImage: (uri, base64) => set({
        currentImageUri: uri,
        currentImageBase64: base64 || null,
        analysisError: null,
      }),

      startAnalysis: () => set({
        isAnalyzing: true,
        analysisError: null,
      }),

      setAnalysisResult: (result) => set({
        currentAnalysis: result,
        isAnalyzing: false,
      }),

      setAnalysisError: (error) => set({
        analysisError: error,
        isAnalyzing: false,
      }),

      clearAnalysis: () => set({
        currentAnalysis: null,
        currentImageUri: null,
        currentImageBase64: null,
        analysisError: null,
      }),

      // Overlay actions
      toggleOverlay: () => set(state => ({
        showOverlay: !state.showOverlay,
      })),

      setOverlayOpacity: (opacity) => set({ overlayOpacity: opacity }),

      toggleNoteColors: () => set(state => ({
        showNoteColors: !state.showNoteColors,
      })),

      toggleRomanNumerals: () => set(state => ({
        showRomanNumerals: !state.showRomanNumerals,
      })),

      toggleCadences: () => set(state => ({
        showCadences: !state.showCadences,
      })),
    }),
    {
      name: 'analysis-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        // Only persist overlay settings
        showOverlay: state.showOverlay,
        overlayOpacity: state.overlayOpacity,
        showNoteColors: state.showNoteColors,
        showRomanNumerals: state.showRomanNumerals,
        showCadences: state.showCadences,
      }),
    }
  )
);
