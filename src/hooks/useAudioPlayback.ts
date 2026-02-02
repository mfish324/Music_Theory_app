import { useCallback, useRef, useEffect } from 'react';
import { Audio } from 'expo-av';
import { Platform } from 'react-native';
import { useAudioStore } from '@/stores/useAudioStore';

// Note frequencies for octave 4 (A4 = 440Hz)
const BASE_FREQUENCIES: Record<string, number> = {
  'C': 261.63, 'C#': 277.18, 'Db': 277.18,
  'D': 293.66, 'D#': 311.13, 'Eb': 311.13,
  'E': 329.63, 'Fb': 329.63,
  'F': 349.23, 'E#': 349.23, 'F#': 369.99, 'Gb': 369.99,
  'G': 392.00, 'G#': 415.30, 'Ab': 415.30,
  'A': 440.00, 'A#': 466.16, 'Bb': 466.16,
  'B': 493.88, 'Cb': 493.88,
};

function getFrequency(note: string, octave: number): number {
  const baseFreq = BASE_FREQUENCIES[note] || 440;
  // Adjust for octave (base frequencies are for octave 4)
  return baseFreq * Math.pow(2, octave - 4);
}

// Web Audio context for generating tones (web only)
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (Platform.OS === 'web') {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContext;
  }
  return null;
}

// Generate a simple piano-like tone using Web Audio (for web)
function playToneWeb(frequency: number, duration: number, volume: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  // Use a slightly more pleasant waveform
  oscillator.type = 'triangle';
  oscillator.frequency.value = frequency;

  // ADSR-like envelope for piano sound
  const now = ctx.currentTime;
  const attackTime = 0.02;
  const decayTime = 0.1;
  const sustainLevel = 0.3;
  const releaseTime = 0.3;

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(volume / 100, now + attackTime);
  gainNode.gain.linearRampToValueAtTime(sustainLevel * (volume / 100), now + attackTime + decayTime);
  gainNode.gain.linearRampToValueAtTime(0, now + duration / 1000);

  oscillator.start(now);
  oscillator.stop(now + duration / 1000 + releaseTime);
}

export function useAudioPlayback() {
  const { isPlaying, setIsPlaying, tempo, volume } = useAudioStore();
  const isStoppedRef = useRef(false);

  // Initialize audio mode for native
  const initAudio = useCallback(async () => {
    if (Platform.OS !== 'web') {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
        });
      } catch (error) {
        console.error('Failed to initialize audio:', error);
      }
    }
  }, []);

  // Initialize on mount
  useEffect(() => {
    initAudio();
  }, [initAudio]);

  // Play a tone
  const playTone = useCallback(async (note: string, octave: number, duration: number = 400): Promise<void> => {
    const frequency = getFrequency(note, octave);

    if (Platform.OS === 'web') {
      playToneWeb(frequency, duration, volume);
    } else {
      // Native audio tone generation requires bundled samples
      // For now, log the note being "played"
      console.log(`♪ ${note}${octave} (${frequency.toFixed(0)}Hz)`);
    }
  }, [volume]);

  // Play a single note
  const playNote = useCallback(async (note: string, octave: number = 4, duration: number = 500) => {
    setIsPlaying(true);
    isStoppedRef.current = false;

    try {
      await playTone(note, octave, duration);
      await new Promise(resolve => setTimeout(resolve, duration));
    } catch (error) {
      console.error('Failed to play note:', error);
    } finally {
      setIsPlaying(false);
    }
  }, [setIsPlaying, playTone]);

  // Play a scale
  const playScale = useCallback(async (notes: string[], startOctave: number = 4) => {
    setIsPlaying(true);
    isStoppedRef.current = false;
    const noteDuration = Math.max(300, 60000 / tempo);

    try {
      // Play ascending
      for (let i = 0; i < notes.length && !isStoppedRef.current; i++) {
        const note = notes[i];
        const octave = startOctave + (i >= 7 ? 1 : 0);
        await playTone(note, octave, noteDuration);
        await new Promise(resolve => setTimeout(resolve, noteDuration * 0.8));
      }

      // Play octave note
      if (!isStoppedRef.current && notes.length > 0) {
        await playTone(notes[0], startOctave + 1, noteDuration);
        await new Promise(resolve => setTimeout(resolve, noteDuration * 0.8));
      }

      // Play descending
      for (let i = notes.length - 1; i >= 0 && !isStoppedRef.current; i--) {
        const note = notes[i];
        const octave = startOctave + (i >= 7 ? 1 : 0);
        await playTone(note, octave, noteDuration);
        await new Promise(resolve => setTimeout(resolve, noteDuration * 0.8));
      }
    } catch (error) {
      console.error('Failed to play scale:', error);
    } finally {
      setIsPlaying(false);
    }
  }, [tempo, setIsPlaying, playTone]);

  // Play a chord (multiple notes simultaneously)
  const playChord = useCallback(async (notes: string[], octave: number = 4, duration: number = 1000) => {
    setIsPlaying(true);
    isStoppedRef.current = false;

    try {
      // Play all notes simultaneously
      notes.forEach(note => playTone(note, octave, duration));
      await new Promise(resolve => setTimeout(resolve, duration));
    } catch (error) {
      console.error('Failed to play chord:', error);
    } finally {
      setIsPlaying(false);
    }
  }, [setIsPlaying, playTone]);

  // Play a chord progression
  const playProgression = useCallback(async (chords: string[][], options: { tempo?: number } = {}) => {
    setIsPlaying(true);
    isStoppedRef.current = false;
    const chordDuration = (60000 / (options.tempo || tempo)) * 2;

    try {
      for (const chord of chords) {
        if (isStoppedRef.current) break;
        await playChord(chord, 4, chordDuration);
      }
    } catch (error) {
      console.error('Failed to play progression:', error);
    } finally {
      setIsPlaying(false);
    }
  }, [tempo, setIsPlaying, playChord]);

  // Stop playback
  const stop = useCallback(async () => {
    isStoppedRef.current = true;
    setIsPlaying(false);
  }, [setIsPlaying]);

  return {
    isPlaying,
    playNote,
    playScale,
    playChord,
    playProgression,
    stop,
    initAudio,
  };
}
