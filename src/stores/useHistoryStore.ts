import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnalysisResult } from '@/types/analysis';

interface HistoryEntry {
  id: string;
  timestamp: Date;
  imageUri: string;
  keySignature: string;
  thumbnail?: string;
}

interface HistoryState {
  // History data
  entries: HistoryEntry[];
  maxEntries: number;

  // Actions
  addEntry: (analysis: AnalysisResult) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  getEntry: (id: string) => HistoryEntry | undefined;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      // Initial state
      entries: [],
      maxEntries: 50,

      // Actions
      addEntry: (analysis) => set(state => {
        const entry: HistoryEntry = {
          id: analysis.id,
          timestamp: new Date(),
          imageUri: analysis.imageUri,
          keySignature: analysis.keySignature.key,
        };

        const newEntries = [entry, ...state.entries]
          .slice(0, state.maxEntries);

        return { entries: newEntries };
      }),

      removeEntry: (id) => set(state => ({
        entries: state.entries.filter(e => e.id !== id),
      })),

      clearHistory: () => set({ entries: [] }),

      getEntry: (id) => get().entries.find(e => e.id === id),
    }),
    {
      name: 'history-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
