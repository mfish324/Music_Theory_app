import { useState } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import { Text, Button, useTheme, IconButton, Surface } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { analyzeImage } from '@/services/api/analysisApi';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CropModal() {
  const theme = useTheme();
  const router = useRouter();
  const {
    currentImageUri,
    setAnalysisResult,
    setAnalysisError,
    startAnalysis,
    isAnalyzing,
  } = useAnalysisStore();

  const handleAnalyze = async () => {
    if (!currentImageUri) return;

    startAnalysis();
    router.replace('/(tabs)/analysis');

    try {
      const result = await analyzeImage(currentImageUri);
      setAnalysisResult(result);
    } catch (error) {
      setAnalysisError(
        error instanceof Error ? error.message : 'Failed to analyze image'
      );
    }
  };

  const handleCancel = () => {
    router.back();
  };

  if (!currentImageUri) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.emptyState}>
          <Text>No image selected</Text>
          <Button mode="contained" onPress={handleCancel}>
            Go Back
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Image Preview */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: currentImageUri }}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Crop Overlay (simplified - just shows the image for now) */}
        <View style={styles.cropOverlay}>
          <View style={styles.cropGuide}>
            <View style={[styles.cropCorner, styles.topLeft]} />
            <View style={[styles.cropCorner, styles.topRight]} />
            <View style={[styles.cropCorner, styles.bottomLeft]} />
            <View style={[styles.cropCorner, styles.bottomRight]} />
          </View>
        </View>
      </View>

      {/* Instructions */}
      <Surface style={styles.instructions} elevation={1}>
        <Text variant="bodyMedium" style={{ textAlign: 'center' }}>
          Position the sheet music within the frame for best results.
          Make sure the key signature is clearly visible.
        </Text>
      </Surface>

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          mode="outlined"
          onPress={handleCancel}
          style={styles.actionButton}
        >
          Cancel
        </Button>
        <Button
          mode="contained"
          onPress={handleAnalyze}
          loading={isAnalyzing}
          disabled={isAnalyzing}
          style={styles.actionButton}
          icon="magnify"
        >
          Analyze
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  imageContainer: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cropOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cropGuide: {
    width: '90%',
    aspectRatio: 1.5,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderStyle: 'dashed',
    position: 'relative',
  },
  cropCorner: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderColor: 'white',
  },
  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  instructions: {
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  actionButton: {
    flex: 1,
  },
});
