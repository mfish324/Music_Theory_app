import { StyleSheet, View, ScrollView, Image, Dimensions } from 'react-native';
import { Text, Surface, Card, Chip, Button, useTheme, ActivityIndicator, ProgressBar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { useAudioPlayback } from '@/hooks/useAudioPlayback';
import { SCALE_DEGREE_COLORS, SCALE_DEGREE_NAMES } from '@/constants/musicConstants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function AnalysisScreen() {
  const theme = useTheme();
  const router = useRouter();
  const {
    currentAnalysis,
    currentImageUri,
    isAnalyzing,
    analysisError,
    showOverlay,
    toggleOverlay,
  } = useAnalysisStore();
  const { playScale, playChord, isPlaying } = useAudioPlayback();

  if (!currentImageUri && !currentAnalysis) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="music-note-off"
            size={80}
            color={theme.colors.outline}
          />
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            No Analysis Yet
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            Take a photo of sheet music to analyze its key signature and harmony.
          </Text>
          <Button
            mode="contained"
            icon="camera"
            onPress={() => router.push('/(tabs)')}
            style={{ marginTop: 24 }}
          >
            Open Camera
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  if (isAnalyzing) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" />
          <Text variant="titleMedium" style={{ marginTop: 16 }}>
            Analyzing sheet music...
          </Text>
          <Text variant="bodySmall" style={{ marginTop: 8, opacity: 0.7 }}>
            Detecting key signature and harmony
          </Text>
          <ProgressBar
            indeterminate
            style={{ width: 200, marginTop: 24 }}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (analysisError) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ScrollView contentContainerStyle={styles.emptyState}>
          <MaterialCommunityIcons
            name="alert-circle"
            size={80}
            color={theme.colors.error}
          />
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            Analysis Failed
          </Text>
          <Surface style={{ padding: 16, margin: 16, borderRadius: 8 }} elevation={1}>
            <Text variant="labelSmall" style={{ opacity: 0.7 }}>Error details:</Text>
            <Text variant="bodySmall" style={{ marginTop: 4 }} selectable>
              {analysisError}
            </Text>
          </Surface>
          <Button
            mode="contained"
            icon="refresh"
            onPress={() => router.push('/(tabs)')}
            style={{ marginTop: 24 }}
          >
            Try Again
          </Button>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Sheet Music Preview */}
      {currentImageUri && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: currentImageUri }}
            style={styles.sheetImage}
            resizeMode="contain"
          />
          <Button
            mode="outlined"
            icon={showOverlay ? 'eye-off' : 'eye'}
            onPress={toggleOverlay}
            style={styles.overlayToggle}
            compact
          >
            {showOverlay ? 'Hide Overlay' : 'Show Overlay'}
          </Button>
        </View>
      )}

      {currentAnalysis && (
        <View style={styles.resultsContainer}>
          {/* Key Signature Card */}
          <Card style={styles.card}>
            <Card.Title
              title="Key Signature"
              left={(props) => (
                <MaterialCommunityIcons
                  name="music-clef-treble"
                  size={24}
                  color={theme.colors.primary}
                />
              )}
            />
            <Card.Content>
              <View style={styles.keyRow}>
                <Text variant="displaySmall" style={styles.keyText}>
                  {currentAnalysis.keySignature.key}
                </Text>
                <Chip
                  mode="flat"
                  style={[
                    styles.confidenceChip,
                    {
                      backgroundColor:
                        currentAnalysis.keySignature.confidence > 80
                          ? theme.colors.primaryContainer
                          : currentAnalysis.keySignature.confidence > 50
                          ? theme.colors.secondaryContainer
                          : theme.colors.errorContainer,
                    },
                  ]}
                >
                  {currentAnalysis.keySignature.confidence}% confidence
                </Chip>
              </View>

              <View style={styles.signatureInfo}>
                {currentAnalysis.keySignature.sharps > 0 && (
                  <Chip icon="music-accidental-sharp" style={styles.accidentalChip}>
                    {currentAnalysis.keySignature.sharps} sharp{currentAnalysis.keySignature.sharps > 1 ? 's' : ''}
                  </Chip>
                )}
                {currentAnalysis.keySignature.flats > 0 && (
                  <Chip icon="music-accidental-flat" style={styles.accidentalChip}>
                    {currentAnalysis.keySignature.flats} flat{currentAnalysis.keySignature.flats > 1 ? 's' : ''}
                  </Chip>
                )}
                {currentAnalysis.keySignature.sharps === 0 && currentAnalysis.keySignature.flats === 0 && (
                  <Chip style={styles.accidentalChip}>
                    No sharps or flats
                  </Chip>
                )}
              </View>

              {currentAnalysis.keySignature.reasoning && (
                <Surface style={styles.reasoningBox} elevation={0}>
                  <Text variant="labelMedium" style={{ color: theme.colors.primary }}>
                    Why this key?
                  </Text>
                  <Text variant="bodySmall" style={{ marginTop: 4 }}>
                    {currentAnalysis.keySignature.reasoning}
                  </Text>
                </Surface>
              )}
            </Card.Content>
          </Card>

          {/* Scale Display Card */}
          <Card style={styles.card}>
            <Card.Title
              title="Scale"
              left={(props) => (
                <MaterialCommunityIcons
                  name="sine-wave"
                  size={24}
                  color={theme.colors.primary}
                />
              )}
            />
            <Card.Content>
              <View style={styles.scaleNotes}>
                {currentAnalysis.scale.notes.map((note, index) => (
                  <View key={index} style={styles.scaleNoteContainer}>
                    <Surface
                      style={[
                        styles.scaleNote,
                        { backgroundColor: SCALE_DEGREE_COLORS[index + 1] || theme.colors.surfaceVariant }
                      ]}
                      elevation={1}
                    >
                      <Text variant="titleMedium" style={styles.noteText}>
                        {note}
                      </Text>
                    </Surface>
                    <Text variant="labelSmall" style={styles.degreeLabel}>
                      {SCALE_DEGREE_NAMES[index + 1]}
                    </Text>
                  </View>
                ))}
              </View>

              <Button
                mode="tonal"
                icon="play"
                onPress={() => playScale(currentAnalysis.scale.notes)}
                disabled={isPlaying}
                style={{ marginTop: 16 }}
              >
                Play Scale
              </Button>
            </Card.Content>
          </Card>

          {/* Diatonic Chords Card */}
          <Card style={styles.card}>
            <Card.Title
              title="Diatonic Chords"
              left={(props) => (
                <MaterialCommunityIcons
                  name="music"
                  size={24}
                  color={theme.colors.primary}
                />
              )}
            />
            <Card.Content>
              <Text variant="labelMedium" style={{ marginBottom: 8 }}>
                Triads
              </Text>
              <View style={styles.chordsRow}>
                {currentAnalysis.diatonicChords.triads.map((chord, index) => (
                  <Chip
                    key={index}
                    mode="outlined"
                    style={styles.chordChip}
                    onPress={() => {/* Play chord */}}
                  >
                    {chord}
                  </Chip>
                ))}
              </View>

              {currentAnalysis.diatonicChords.sevenths && (
                <>
                  <Text variant="labelMedium" style={{ marginTop: 16, marginBottom: 8 }}>
                    Seventh Chords
                  </Text>
                  <View style={styles.chordsRow}>
                    {currentAnalysis.diatonicChords.sevenths.map((chord, index) => (
                      <Chip
                        key={index}
                        mode="outlined"
                        style={styles.chordChip}
                        onPress={() => {/* Play chord */}}
                      >
                        {chord}
                      </Chip>
                    ))}
                  </View>
                </>
              )}
            </Card.Content>
          </Card>

          {/* Analysis Summary */}
          {currentAnalysis.analysis && (
            <Card style={styles.card}>
              <Card.Title
                title="Analysis Summary"
                left={(props) => (
                  <MaterialCommunityIcons
                    name="text-box-outline"
                    size={24}
                    color={theme.colors.primary}
                  />
                )}
              />
              <Card.Content>
                <Text variant="bodyMedium">
                  {currentAnalysis.analysis.summary}
                </Text>

                {currentAnalysis.analysis.suggestions && (
                  <View style={{ marginTop: 16 }}>
                    <Text variant="labelMedium" style={{ marginBottom: 8 }}>
                      Common Progressions in {currentAnalysis.keySignature.key}
                    </Text>
                    {currentAnalysis.analysis.suggestions.map((suggestion, index) => (
                      <Text key={index} variant="bodySmall" style={{ marginTop: 4 }}>
                        • {suggestion}
                      </Text>
                    ))}
                  </View>
                )}
              </Card.Content>
            </Card>
          )}
        </View>
      )}
    </ScrollView>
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
    padding: 32,
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    marginTop: 16,
    textAlign: 'center',
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 0.7,
    backgroundColor: '#000',
  },
  sheetImage: {
    width: '100%',
    height: '100%',
  },
  overlayToggle: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  resultsContainer: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  keyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  keyText: {
    fontWeight: 'bold',
  },
  confidenceChip: {
    height: 28,
  },
  signatureInfo: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  accidentalChip: {
    height: 32,
  },
  reasoningBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(103, 80, 164, 0.08)',
  },
  scaleNotes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  scaleNoteContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  scaleNote: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteText: {
    color: 'white',
    fontWeight: 'bold',
  },
  degreeLabel: {
    marginTop: 4,
    fontSize: 10,
    opacity: 0.7,
  },
  chordsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chordChip: {
    marginBottom: 4,
  },
});
