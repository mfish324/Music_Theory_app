import { StyleSheet, View, ScrollView } from 'react-native';
import { Text, List, Switch, useTheme, Divider, Surface } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useAnalysisStore } from '@/stores/useAnalysisStore';
import { useAudioStore } from '@/stores/useAudioStore';

export default function SettingsModal() {
  const theme = useTheme();
  const {
    showNoteColors,
    showRomanNumerals,
    showCadences,
    toggleNoteColors,
    toggleRomanNumerals,
    toggleCadences,
    overlayOpacity,
    setOverlayOpacity,
  } = useAnalysisStore();

  const { tempo, volume, setTempo, setVolume, instrument, setInstrument } = useAudioStore();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Overlay Settings */}
      <List.Section>
        <List.Subheader>Analysis Overlay</List.Subheader>
        <List.Item
          title="Note Colors"
          description="Color-code notes by scale degree"
          left={(props) => <List.Icon {...props} icon="palette" />}
          right={() => (
            <Switch value={showNoteColors} onValueChange={toggleNoteColors} />
          )}
        />
        <List.Item
          title="Roman Numerals"
          description="Show chord analysis labels"
          left={(props) => <List.Icon {...props} icon="roman-numeral-1" />}
          right={() => (
            <Switch value={showRomanNumerals} onValueChange={toggleRomanNumerals} />
          )}
        />
        <List.Item
          title="Cadence Highlights"
          description="Highlight cadence patterns"
          left={(props) => <List.Icon {...props} icon="music-note" />}
          right={() => (
            <Switch value={showCadences} onValueChange={toggleCadences} />
          )}
        />
      </List.Section>

      <Divider />

      {/* Audio Settings */}
      <List.Section>
        <List.Subheader>Audio</List.Subheader>
        <List.Item
          title="Tempo"
          description={`${tempo} BPM`}
          left={(props) => <List.Icon {...props} icon="metronome" />}
        />
        <List.Item
          title="Volume"
          description={`${Math.round(volume * 100)}%`}
          left={(props) => <List.Icon {...props} icon="volume-high" />}
        />
        <List.Item
          title="Instrument"
          description={instrument.charAt(0).toUpperCase() + instrument.slice(1)}
          left={(props) => <List.Icon {...props} icon="piano" />}
        />
      </List.Section>

      <Divider />

      {/* About */}
      <List.Section>
        <List.Subheader>About</List.Subheader>
        <List.Item
          title="Sheet Music Analyzer"
          description="Version 1.0.0"
          left={(props) => <List.Icon {...props} icon="information" />}
        />
        <List.Item
          title="Powered by Claude"
          description="AI-powered music theory analysis"
          left={(props) => <List.Icon {...props} icon="robot" />}
        />
      </List.Section>

      {/* Scale Degree Colors Legend */}
      <Surface style={styles.legendContainer} elevation={1}>
        <Text variant="titleMedium" style={{ marginBottom: 12 }}>
          Scale Degree Colors
        </Text>
        <View style={styles.legendGrid}>
          {[
            { degree: 1, name: 'Tonic', color: '#22c55e' },
            { degree: 2, name: 'Supertonic', color: '#f97316' },
            { degree: 3, name: 'Mediant', color: '#eab308' },
            { degree: 4, name: 'Subdominant', color: '#3b82f6' },
            { degree: 5, name: 'Dominant', color: '#8b5cf6' },
            { degree: 6, name: 'Submediant', color: '#ec4899' },
            { degree: 7, name: 'Leading', color: '#ef4444' },
          ].map((item) => (
            <View key={item.degree} style={styles.legendItem}>
              <View style={[styles.colorDot, { backgroundColor: item.color }]} />
              <Text variant="bodySmall">{item.name}</Text>
            </View>
          ))}
        </View>
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  legendContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
    marginBottom: 8,
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
});
