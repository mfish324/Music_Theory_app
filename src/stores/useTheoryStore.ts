import { create } from 'zustand';

interface TheoryState {
  // Selected elements
  selectedKey: string | null;
  selectedScale: string | null;
  selectedChord: string | null;
  selectedMode: string | null;

  // Circle of fifths
  circleHighlightedKey: string | null;

  // Piano keyboard
  highlightedNotes: string[];
  pressedNotes: string[];

  // Actions
  setSelectedKey: (key: string | null) => void;
  setSelectedScale: (scale: string | null) => void;
  setSelectedChord: (chord: string | null) => void;
  setSelectedMode: (mode: string | null) => void;
  setCircleHighlightedKey: (key: string | null) => void;
  setHighlightedNotes: (notes: string[]) => void;
  setPressedNotes: (notes: string[]) => void;
  addPressedNote: (note: string) => void;
  removePressedNote: (note: string) => void;
  clearSelections: () => void;
}

export const useTheoryStore = create<TheoryState>((set) => ({
  // Initial state
  selectedKey: null,
  selectedScale: null,
  selectedChord: null,
  selectedMode: null,
  circleHighlightedKey: null,
  highlightedNotes: [],
  pressedNotes: [],

  // Actions
  setSelectedKey: (key) => set({ selectedKey: key }),
  setSelectedScale: (scale) => set({ selectedScale: scale }),
  setSelectedChord: (chord) => set({ selectedChord: chord }),
  setSelectedMode: (mode) => set({ selectedMode: mode }),
  setCircleHighlightedKey: (key) => set({ circleHighlightedKey: key }),
  setHighlightedNotes: (notes) => set({ highlightedNotes: notes }),
  setPressedNotes: (notes) => set({ pressedNotes: notes }),

  addPressedNote: (note) => set(state => ({
    pressedNotes: [...state.pressedNotes, note],
  })),

  removePressedNote: (note) => set(state => ({
    pressedNotes: state.pressedNotes.filter(n => n !== note),
  })),

  clearSelections: () => set({
    selectedKey: null,
    selectedScale: null,
    selectedChord: null,
    selectedMode: null,
    highlightedNotes: [],
  }),
}));
