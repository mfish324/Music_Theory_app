import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { Text, Surface, useTheme } from 'react-native-paper';
import { SCALE_DEGREE_COLORS, SCALE_DEGREE_FULL_NAMES, SOLFEGE_MAJOR, SOLFEGE_MINOR } from '@/constants/musicConstants';

interface ScaleDisplayProps {
  scale: string[];
  keyName: string;
  onNotePress?: (note: string, degree: number) => void;
  showSolfege?: boolean;
  showDegreeNames?: boolean;
  style?: ViewStyle;
}

export function ScaleDisplay({
  scale,
  keyName,
  onNotePress,
  showSolfege = true,
  showDegreeNames = false,
  style,
}: ScaleDisplayProps) {
  const theme = useTheme();
  const isMajor = keyName.toLowerCase().includes('major');
  const solfege = isMajor ? SOLFEGE_MAJOR : SOLFEGE_MINOR;

  return (
    <View style={[styles.container, style]}>
      {/* Scale Key Label */}
      <View style={styles.header}>
        <Text variant="labelMedium" style={styles.headerLabel}>
          {keyName} Scale
        </Text>
      </View>

      {/* Scale Notes */}
      <View style={styles.scaleRow}>
        {scale.map((note, index) => {
          const degree = index + 1;
          const color = SCALE_DEGREE_COLORS[degree];
          const degreeName = SCALE_DEGREE_FULL_NAMES[degree];
          const solfegeNote = solfege[index];

          return (
            <Pressable
              key={`${note}-${index}`}
              onPress={() => onNotePress?.(note, degree)}
              style={({ pressed }) => [
                styles.noteContainer,
                pressed && { opacity: 0.7 },
              ]}
            >
              {/* Note Circle */}
              <Surface
                style={[styles.noteCircle, { backgroundColor: color }]}
                elevation={2}
              >
                <Text style={styles.noteText}>{note}</Text>
              </Surface>

              {/* Degree Number */}
              <Text variant="labelSmall" style={styles.degreeNumber}>
                {degree}
              </Text>

              {/* Solfege */}
              {showSolfege && (
                <Text variant="labelSmall" style={styles.solfegeText}>
                  {solfegeNote}
                </Text>
              )}

              {/* Degree Name */}
              {showDegreeNames && (
                <Text variant="labelSmall" style={styles.degreeName} numberOfLines={1}>
                  {degreeName}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>

      {/* Intervals Row */}
      <View style={styles.intervalsRow}>
        {scale.map((_, index) => {
          if (index === scale.length - 1) return null;

          // Calculate interval (whole or half step)
          const intervals = isMajor
            ? ['W', 'W', 'H', 'W', 'W', 'W', 'H']
            : ['W', 'H', 'W', 'W', 'H', 'W', 'W'];

          return (
            <View key={`interval-${index}`} style={styles.intervalContainer}>
              <View style={styles.intervalLine} />
              <Text variant="labelSmall" style={styles.intervalText}>
                {intervals[index]}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <Text variant="labelSmall" style={{ opacity: 0.6 }}>
            W = Whole step
          </Text>
        </View>
        <View style={styles.legendItem}>
          <Text variant="labelSmall" style={{ opacity: 0.6 }}>
            H = Half step
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 4,
  },
  headerLabel: {
    opacity: 0.7,
  },
  scaleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  noteContainer: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  noteCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  degreeNumber: {
    opacity: 0.7,
    fontSize: 11,
  },
  solfegeText: {
    fontStyle: 'italic',
    opacity: 0.6,
    fontSize: 10,
  },
  degreeName: {
    opacity: 0.5,
    fontSize: 8,
    textAlign: 'center',
  },
  intervalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    marginTop: 4,
  },
  intervalContainer: {
    alignItems: 'center',
    flex: 1,
  },
  intervalLine: {
    width: '80%',
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 2,
  },
  intervalText: {
    fontSize: 10,
    opacity: 0.6,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
