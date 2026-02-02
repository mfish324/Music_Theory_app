import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Surface, useTheme, Chip } from 'react-native-paper';
import {
  getDiatonicTriads,
  getDiatonicSevenths,
  getDiatonicTriadNames,
  getDiatonicSeventhNames,
  buildChord,
} from '@/utils/musicTheory/chords';
import { SCALE_DEGREE_COLORS } from '@/constants/musicConstants';

interface ChordChartProps {
  keyName: string;
  onChordPress?: (chord: string, notes: string[]) => void;
  showSevenths?: boolean;
}

export function ChordChart({
  keyName,
  onChordPress,
  showSevenths = true,
}: ChordChartProps) {
  const theme = useTheme();

  const romanTriads = getDiatonicTriads(keyName);
  const romanSevenths = getDiatonicSevenths(keyName);
  const triadNames = getDiatonicTriadNames(keyName);
  const seventhNames = getDiatonicSeventhNames(keyName);

  const handleChordPress = (chordName: string, quality: string) => {
    const root = chordName.replace(/[mM°ø+].*$/, '').replace('7', '');
    const notes = buildChord(root, quality);
    onChordPress?.(chordName, notes);
  };

  const getChordQuality = (romanNumeral: string): string => {
    if (romanNumeral.includes('°')) return 'diminished';
    if (romanNumeral.includes('ø')) return 'half_diminished7';
    if (romanNumeral.includes('7') && romanNumeral === romanNumeral.toUpperCase()) return 'dominant7';
    if (romanNumeral.includes('maj7')) return 'major7';
    if (romanNumeral.includes('7')) return 'minor7';
    if (romanNumeral === romanNumeral.toUpperCase()) return 'major';
    return 'minor';
  };

  const renderChordRow = (
    label: string,
    romanNumerals: string[],
    chordNames: string[]
  ) => (
    <View style={styles.section}>
      <Text variant="labelMedium" style={styles.sectionLabel}>
        {label}
      </Text>
      <View style={styles.chordGrid}>
        {romanNumerals.map((roman, index) => {
          const degree = index + 1;
          const color = SCALE_DEGREE_COLORS[degree];

          return (
            <Pressable
              key={`${label}-${index}`}
              onPress={() => handleChordPress(chordNames[index], getChordQuality(roman))}
              style={({ pressed }) => [
                styles.chordCard,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Surface style={styles.chordSurface} elevation={1}>
                {/* Scale Degree Indicator */}
                <View style={[styles.degreeIndicator, { backgroundColor: color }]}>
                  <Text style={styles.degreeText}>{degree}</Text>
                </View>

                {/* Roman Numeral */}
                <Text variant="titleMedium" style={styles.romanNumeral}>
                  {roman}
                </Text>

                {/* Chord Name */}
                <Text variant="bodySmall" style={styles.chordName}>
                  {chordNames[index]}
                </Text>
              </Surface>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Current Key */}
      <View style={styles.keyHeader}>
        <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
          Chords in
        </Text>
        <Chip mode="flat" style={{ marginLeft: 8 }}>
          {keyName}
        </Chip>
      </View>

      {/* Triads */}
      {renderChordRow('Triads', romanTriads, triadNames)}

      {/* Sevenths */}
      {showSevenths && renderChordRow('Seventh Chords', romanSevenths, seventhNames)}

      {/* Legend */}
      <View style={styles.legend}>
        <Text variant="labelSmall" style={{ opacity: 0.7 }}>
          Tap a chord to hear it
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  keyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    opacity: 0.7,
  },
  chordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chordCard: {
    width: '13%',
    minWidth: 44,
    aspectRatio: 0.9,
  },
  chordSurface: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 4,
    gap: 2,
  },
  degreeIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  degreeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
  },
  romanNumeral: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  chordName: {
    fontSize: 9,
    opacity: 0.7,
  },
  legend: {
    alignItems: 'center',
    marginTop: 8,
  },
});
