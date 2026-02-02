import React from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { SCALE_DEGREE_COLORS, NOTE_NAMES_SHARPS } from '@/constants/musicConstants';
import { getScaleDegree } from '@/utils/musicTheory/scales';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface PianoKeyboardProps {
  highlightedNotes?: string[];
  pressedNotes?: string[];
  onNotePress?: (note: string, octave: number) => void;
  showLabels?: boolean;
  startOctave?: number;
  numOctaves?: number;
  scale?: string[];
}

const WHITE_KEYS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const BLACK_KEYS = ['C#', 'D#', null, 'F#', 'G#', 'A#', null];

export function PianoKeyboard({
  highlightedNotes = [],
  pressedNotes = [],
  onNotePress,
  showLabels = true,
  startOctave = 4,
  numOctaves = 2,
  scale = [],
}: PianoKeyboardProps) {
  const theme = useTheme();

  // Calculate dimensions
  const keyboardWidth = SCREEN_WIDTH - 32;
  const whiteKeyWidth = keyboardWidth / (7 * numOctaves);
  const whiteKeyHeight = 120;
  const blackKeyWidth = whiteKeyWidth * 0.6;
  const blackKeyHeight = whiteKeyHeight * 0.6;

  // Check if a note should be highlighted
  const isHighlighted = (note: string): boolean => {
    return highlightedNotes.some(n => n.replace(/\d/, '') === note);
  };

  // Get the highlight color for a note
  const getHighlightColor = (note: string): string | undefined => {
    if (!scale.length) return theme.colors.primary;

    const degree = getScaleDegree(note, scale);
    if (degree > 0) {
      return SCALE_DEGREE_COLORS[degree];
    }
    return undefined;
  };

  // Render a single white key
  const renderWhiteKey = (note: string, octave: number, index: number) => {
    const x = index * whiteKeyWidth;
    const highlighted = isHighlighted(note);
    const pressed = pressedNotes.includes(`${note}${octave}`);
    const highlightColor = highlighted ? getHighlightColor(note) : undefined;

    return (
      <Pressable
        key={`${note}${octave}`}
        onPress={() => onNotePress?.(note, octave)}
        style={({ pressed: isPressed }) => [
          styles.whiteKey,
          {
            left: x,
            width: whiteKeyWidth - 1,
            height: whiteKeyHeight,
            backgroundColor: highlighted
              ? highlightColor
              : pressed || isPressed
              ? theme.colors.primaryContainer
              : '#FFFFFF',
          },
        ]}
      >
        {showLabels && (
          <Text
            style={[
              styles.keyLabel,
              {
                color: highlighted ? '#FFFFFF' : theme.colors.onSurface,
              },
            ]}
          >
            {note}
          </Text>
        )}
      </Pressable>
    );
  };

  // Render a single black key
  const renderBlackKey = (note: string | null, octave: number, index: number) => {
    if (!note) return null;

    const x = index * whiteKeyWidth + whiteKeyWidth - blackKeyWidth / 2;
    const highlighted = isHighlighted(note);
    const pressed = pressedNotes.includes(`${note}${octave}`);
    const highlightColor = highlighted ? getHighlightColor(note) : undefined;

    return (
      <Pressable
        key={`${note}${octave}`}
        onPress={() => onNotePress?.(note, octave)}
        style={({ pressed: isPressed }) => [
          styles.blackKey,
          {
            left: x,
            width: blackKeyWidth,
            height: blackKeyHeight,
            backgroundColor: highlighted
              ? highlightColor
              : pressed || isPressed
              ? theme.colors.outline
              : '#1C1B1F',
          },
        ]}
      >
        {showLabels && (
          <Text
            style={[
              styles.blackKeyLabel,
              { color: '#FFFFFF' },
            ]}
          >
            {note.replace('#', '♯')}
          </Text>
        )}
      </Pressable>
    );
  };

  // Render all keys for all octaves
  const renderKeys = () => {
    const keys: React.ReactNode[] = [];

    // First render all white keys
    for (let octave = 0; octave < numOctaves; octave++) {
      WHITE_KEYS.forEach((note, noteIndex) => {
        const globalIndex = octave * 7 + noteIndex;
        keys.push(renderWhiteKey(note, startOctave + octave, globalIndex));
      });
    }

    // Then render all black keys on top
    for (let octave = 0; octave < numOctaves; octave++) {
      BLACK_KEYS.forEach((note, noteIndex) => {
        const globalIndex = octave * 7 + noteIndex;
        keys.push(renderBlackKey(note, startOctave + octave, globalIndex));
      });
    }

    return keys;
  };

  return (
    <View style={[styles.container, { width: keyboardWidth }]}>
      <View style={[styles.keyboard, { height: whiteKeyHeight }]}>
        {renderKeys()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
  keyboard: {
    position: 'relative',
    flexDirection: 'row',
  },
  whiteKey: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 8,
  },
  blackKey: {
    position: 'absolute',
    top: 0,
    borderRadius: 0,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 4,
    zIndex: 1,
  },
  keyLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  blackKeyLabel: {
    fontSize: 8,
    fontWeight: '500',
  },
});
