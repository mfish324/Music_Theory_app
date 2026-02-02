import { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity, Platform } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { FAB, Text, IconButton, Surface, useTheme, ActivityIndicator, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { useCameraStore } from '@/stores/useCameraStore';

export default function CameraScreen() {
  const theme = useTheme();
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const [permission, requestPermission] = useCameraPermissions();
  const { flashMode, toggleFlashMode, setIsCapturing, isCapturing } = useCameraStore();
  const { setCurrentImage } = useAnalysisStore();

  // Mark component as ready after mount
  useEffect(() => {
    setIsReady(true);
  }, []);

  // Show error if any
  if (error) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Surface style={styles.permissionCard} elevation={2}>
          <MaterialCommunityIcons name="alert-circle" size={64} color={theme.colors.error} />
          <Text variant="headlineSmall" style={styles.permissionTitle}>
            Error
          </Text>
          <Text variant="bodyMedium" style={styles.permissionText}>
            {error}
          </Text>
          <Button
            mode="contained"
            onPress={() => setError(null)}
            style={{ marginTop: 16 }}
          >
            Try Again
          </Button>
        </Surface>
      </SafeAreaView>
    );
  }

  const [isLoading, setIsLoading] = useState(false);

  const handleWebImagePick = async () => {
    setIsLoading(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      });
      if (!result.canceled && result.assets[0]) {
        setCurrentImage(result.assets[0].uri);
        router.push('/modal/crop');
      }
    } catch (err) {
      console.error('Failed to pick image:', err);
      setError(`Failed to pick image: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Web doesn't support native camera well - show picker only
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Surface style={styles.permissionCard} elevation={2}>
          <MaterialCommunityIcons name="camera" size={64} color={theme.colors.primary} />
          <Text variant="headlineSmall" style={styles.permissionTitle}>
            Sheet Music Analyzer
          </Text>
          <Text variant="bodyMedium" style={styles.permissionText}>
            Select an image of sheet music to analyze
          </Text>
          <Button
            mode="contained"
            icon="image"
            onPress={handleWebImagePick}
            loading={isLoading}
            disabled={isLoading}
            style={{ marginTop: 16 }}
          >
            Choose Image
          </Button>
          <Text variant="bodySmall" style={{ marginTop: 24, opacity: 0.5 }}>
            For the best experience, use the Expo Go app
          </Text>
        </Surface>
      </SafeAreaView>
    );
  }

  const handleCapture = async () => {
    if (!cameraRef.current || isCapturing) return;

    setIsCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: true,
      });

      if (photo?.uri) {
        setCurrentImage(photo.uri);
        router.push('/modal/crop');
      }
    } catch (err) {
      console.error('Failed to capture photo:', err);
      setError(`Failed to capture photo: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsCapturing(false);
    }
  };

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.8,
        base64: true,
      });

      if (!result.canceled && result.assets[0]) {
        setCurrentImage(result.assets[0].uri);
        router.push('/modal/crop');
      }
    } catch (err) {
      console.error('Failed to pick image:', err);
      setError(`Failed to pick image: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  const [isRequestingPermission, setIsRequestingPermission] = useState(false);

  const handleRequestPermission = async () => {
    console.log('Requesting camera permission...');
    setIsRequestingPermission(true);
    try {
      const result = await requestPermission();
      console.log('Permission result:', result);
      if (!result.granted) {
        setError('Camera permission was denied. Please enable it in your device settings.');
      }
    } catch (err) {
      console.error('Failed to request permission:', err);
      setError(`Failed to request camera permission: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsRequestingPermission(false);
    }
  };

  if (!permission) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" />
        <Text variant="bodyMedium" style={{ marginTop: 16, opacity: 0.7 }}>
          Checking camera permissions...
        </Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Surface style={styles.permissionCard} elevation={2}>
          <MaterialCommunityIcons
            name="camera-off"
            size={64}
            color={theme.colors.outline}
          />
          <Text variant="headlineSmall" style={styles.permissionTitle}>
            Camera Access Required
          </Text>
          <Text variant="bodyMedium" style={styles.permissionText}>
            We need camera access to photograph sheet music for analysis.
          </Text>
          <Button
            mode="contained"
            icon="camera"
            onPress={handleRequestPermission}
            loading={isRequestingPermission}
            disabled={isRequestingPermission}
            style={{ marginTop: 16 }}
          >
            Grant Permission
          </Button>
        </Surface>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
        flash={flashMode}
      >
        {/* Viewfinder Guide */}
        <View style={styles.viewfinderOverlay}>
          <View style={styles.viewfinderGuide}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
          <Text style={styles.guideText}>
            Align sheet music within the frame
          </Text>
        </View>

        {/* Controls */}
        <View style={styles.controlsContainer}>
          {/* Top Controls */}
          <View style={styles.topControls}>
            <IconButton
              icon={flashMode === 'off' ? 'flash-off' : flashMode === 'on' ? 'flash' : 'flash-auto'}
              iconColor="white"
              size={28}
              onPress={toggleFlashMode}
              style={styles.controlButton}
            />
          </View>

          {/* Bottom Controls */}
          <View style={styles.bottomControls}>
            <IconButton
              icon="image"
              iconColor="white"
              size={32}
              onPress={handlePickImage}
              style={styles.controlButton}
            />

            <TouchableOpacity
              style={styles.captureButton}
              onPress={handleCapture}
              disabled={isCapturing}
            >
              <View style={styles.captureButtonInner}>
                {isCapturing && (
                  <ActivityIndicator color={theme.colors.primary} />
                )}
              </View>
            </TouchableOpacity>

            <View style={{ width: 48 }} />
          </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  viewfinderOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewfinderGuide: {
    width: '85%',
    aspectRatio: 1.4,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: 'white',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  guideText: {
    color: 'white',
    marginTop: 16,
    fontSize: 14,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  controlsContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 40,
    paddingHorizontal: 32,
  },
  controlButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  captureButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionCard: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    margin: 24,
  },
  permissionTitle: {
    marginTop: 16,
    textAlign: 'center',
  },
  permissionText: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
});
