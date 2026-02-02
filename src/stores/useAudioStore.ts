import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { InstrumentType } from '@/types/audio';

interface AudioState {
  // Playback state
  isPlaying: boolean;
  currentlyPlaying: string | null;

  // Settings
  tempo: number;
  volume: number;
  instrument: InstrumentType;

  // Actions
  setIsPlaying: (playing: boolean) => void;
  setCurrentlyPlaying: (item: string | null) => void;
  setTempo: (tempo: number) => void;
  setVolume: (volume: number) => void;
  setInstrument: (instrument: InstrumentType) => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      // Initial state
      isPlaying: false,
      currentlyPlaying: null,
      tempo: 120,
      volume: 0.8,
      instrument: 'piano',

      // Actions
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setCurrentlyPlaying: (item) => set({ currentlyPlaying: item }),
      setTempo: (tempo) => set({ tempo: Math.max(40, Math.min(208, tempo)) }),
      setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
      setInstrument: (instrument) => set({ instrument }),
    }),
    {
      name: 'audio-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
