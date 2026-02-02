import { create } from 'zustand';

// Flash mode type for expo-camera SDK 54
type FlashMode = 'off' | 'on' | 'auto';

interface CameraState {
  // Camera settings
  flashMode: FlashMode;
  isReady: boolean;
  hasPermission: boolean | null;

  // Capture state
  isCapturing: boolean;
  lastCapturedUri: string | null;

  // Actions
  toggleFlashMode: () => void;
  setIsReady: (ready: boolean) => void;
  setHasPermission: (permission: boolean) => void;
  setIsCapturing: (capturing: boolean) => void;
  setLastCapturedUri: (uri: string | null) => void;
}

export const useCameraStore = create<CameraState>((set, get) => ({
  // Initial state
  flashMode: 'off' as FlashMode,
  isReady: false,
  hasPermission: null,
  isCapturing: false,
  lastCapturedUri: null,

  // Actions
  toggleFlashMode: () => set(state => {
    const modes: FlashMode[] = ['off', 'on', 'auto'];
    const currentIndex = modes.indexOf(state.flashMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    return { flashMode: modes[nextIndex] };
  }),

  setIsReady: (ready) => set({ isReady: ready }),
  setHasPermission: (permission) => set({ hasPermission: permission }),
  setIsCapturing: (capturing) => set({ isCapturing: capturing }),
  setLastCapturedUri: (uri) => set({ lastCapturedUri: uri }),
}));
