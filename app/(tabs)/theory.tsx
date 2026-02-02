import { useState } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { Text, Surface, SegmentedButtons, useTheme, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PianoKeyboard } from '@/components/theory/PianoKeyboard';
import { CircleOfFifths } from '@/components/theory/CircleOfFifths';
import { ChordChart } from '@/components/theory/ChordChart';
import { ScaleDisplay } from '@/components/theory/ScaleDisplay';
import { useTheoryStore } from '@/stores/useTheoryStore';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { buildScale } from '@/utils/musicTheory/scales';

export default function TheoryScreen() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('piano');
  const { selectedKey, setSelectedKey, highlightedNotes, setHighlightedNotes } = useTheoryStore();
  const { currentAnalysis } = useAnalysisStore();

  // Use analyzed key or default to C major
  const activeKey = selectedKey || currentAnalysis?.keySignature.key || 'C major';
  const activeScale = currentAnalysis?.scale.notes || buildScale(activeKey.split(' ')[0], 'major');

  const handleKeySelect = (key: string) => {
    setSelectedKey(key);
    const root = key.split(' ')[0];
    const type = key.includes('minor') ? 'natural_minor' : 'major';
    const scale = buildScale(root, type);
    setHighlightedNotes(scale);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tab Selector */}
        <SegmentedButtons
          value={activeTab}
          onValueChange={setActiveTab}
          buttons={[
            { value: 'piano', label: 'Piano', icon: 'piano' },
            { value: 'circle', label: 'Circle', icon: 'circle-outline' },
            { value: 'chords', label: 'Chords', icon: 'music' },
          ]}
          style={styles.segmentedButtons}
        />

        {/* Current Key Display */}
        <Surface style={styles.keyDisplay} elevation={1}>
          <Text variant="labelMedium" style={{ opacity: 0.7 }}>
            Current Key
          </Text>
          <Text variant="headlineMedium" style={{ fontWeight: 'bold' }}>
            {activeKey}
          </Text>
        </Surface>

        {/* Piano Tab */}
        {activeTab === 'piano' && (
          <Card style={styles.card}>
            <Card.Title title="Interactive Piano" />
            <Card.Content>
              <PianoKeyboard
                highlightedNotes={activeScale}
                onNotePress={(note) => console.log('Pressed:', note)}
              />
              <ScaleDisplay
                scale={activeScale}
                keyName={activeKey}
                style={{ marginTop: 16 }}
              />
            </Card.Content>
          </Card>
        )}

        {/* Circle of Fifths Tab */}
        {activeTab === 'circle' && (
          <Card style={styles.card}>
            <Card.Title title="Circle of Fifths" />
            <Card.Content>
              <CircleOfFifths
                selectedKey={activeKey}
                onKeySelect={handleKeySelect}
              />
            </Card.Content>
          </Card>
        )}

        {/* Chords Tab */}
        {activeTab === 'chords' && (
          <Card style={styles.card}>
            <Card.Title title="Diatonic Chords" />
            <Card.Content>
              <ChordChart
                keyName={activeKey}
                onChordPress={(chord) => console.log('Chord:', chord)}
              />
            </Card.Content>
          </Card>
        )}

        {/* Modes Section */}
        <Card style={styles.card}>
          <Card.Title title="Available Modes" />
          <Card.Content>
            <Text variant="bodySmall" style={{ opacity: 0.7 }}>
              From the root of {activeKey}, you can play these modes:
            </Text>
            <View style={styles.modesContainer}>
              {['Ionian', 'Dorian', 'Phrygian', 'Lydian', 'Mixolydian', 'Aeolian', 'Locrian'].map((mode, index) => (
                <Surface key={mode} style={styles.modeChip} elevation={1}>
                  <Text variant="labelSmall">{index + 1}. {mode}</Text>
                </Surface>
              ))}
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  segmentedButtons: {
    marginBottom: 16,
  },
  keyDisplay: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  modesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  modeChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
});
