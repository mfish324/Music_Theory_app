import React from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Svg, { G, Path, Text as SvgText, Circle as SvgCircle } from 'react-native-svg';
import { CIRCLE_OF_FIFTHS } from '@/constants/musicConstants';
import { getCircleCoordinates } from '@/utils/musicTheory/circleOfFifths';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CircleOfFifthsProps {
  selectedKey?: string;
  onKeySelect?: (key: string) => void;
  showMinorKeys?: boolean;
  highlightRelated?: boolean;
}

export function CircleOfFifths({
  selectedKey,
  onKeySelect,
  showMinorKeys = true,
  highlightRelated = true,
}: CircleOfFifthsProps) {
  const theme = useTheme();

  // Calculate dimensions
  const size = Math.min(SCREEN_WIDTH - 64, 320);
  const centerX = size / 2;
  const centerY = size / 2;
  const outerRadius = size / 2 - 10;
  const innerRadius = outerRadius * 0.65;
  const minorRadius = outerRadius * 0.45;

  // Get selected position
  const selectedPosition = CIRCLE_OF_FIFTHS.find(
    pos => pos.majorKey === selectedKey || pos.minorKey === selectedKey
  );

  // Check if a key is related to the selected key
  const isRelatedKey = (key: string): boolean => {
    if (!selectedPosition || !highlightRelated) return false;
    const position = CIRCLE_OF_FIFTHS.find(
      pos => pos.majorKey === key || pos.minorKey === key
    );
    if (!position) return false;

    const diff = Math.abs(position.position - selectedPosition.position);
    return diff === 1 || diff === 11; // Adjacent on circle
  };

  // Draw a segment of the circle
  const drawSegment = (
    startAngle: number,
    endAngle: number,
    innerR: number,
    outerR: number
  ): string => {
    const startOuter = getCircleCoordinates(startAngle, outerR, centerX, centerY);
    const endOuter = getCircleCoordinates(endAngle, outerR, centerX, centerY);
    const startInner = getCircleCoordinates(startAngle, innerR, centerX, centerY);
    const endInner = getCircleCoordinates(endAngle, innerR, centerX, centerY);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `
      M ${startOuter.x} ${startOuter.y}
      A ${outerR} ${outerR} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y}
      L ${endInner.x} ${endInner.y}
      A ${innerR} ${innerR} 0 ${largeArc} 0 ${startInner.x} ${startInner.y}
      Z
    `;
  };

  // Render a key segment
  const renderSegment = (position: typeof CIRCLE_OF_FIFTHS[0], isMajor: boolean) => {
    const segmentAngle = 30;
    const startAngle = position.angle - segmentAngle / 2;
    const endAngle = position.angle + segmentAngle / 2;

    const radius = isMajor ? outerRadius : innerRadius;
    const innerR = isMajor ? innerRadius + 2 : minorRadius;

    const key = isMajor ? position.majorKey : position.minorKey;
    const isSelected = key === selectedKey;
    const isRelated = isRelatedKey(key);

    const fillColor = isSelected
      ? theme.colors.primary
      : isRelated
      ? theme.colors.primaryContainer
      : isMajor
      ? theme.colors.surfaceVariant
      : theme.colors.surface;

    const textColor = isSelected
      ? theme.colors.onPrimary
      : theme.colors.onSurface;

    // Calculate text position
    const textRadius = isMajor
      ? (outerRadius + innerRadius) / 2
      : (innerRadius + minorRadius) / 2;
    const textPos = getCircleCoordinates(position.angle, textRadius, centerX, centerY);

    // Extract key name (e.g., "C" from "C major")
    const keyName = isMajor
      ? position.majorKey.replace(' major', '')
      : position.minorKey.replace(' minor', 'm');

    return (
      <G key={`${key}-segment`}>
        <Path
          d={drawSegment(startAngle, endAngle, innerR, radius)}
          fill={fillColor}
          stroke={theme.colors.outline}
          strokeWidth={1}
          onPress={() => onKeySelect?.(key)}
        />
        <SvgText
          x={textPos.x}
          y={textPos.y}
          fill={textColor}
          fontSize={isMajor ? 12 : 10}
          fontWeight={isSelected ? 'bold' : 'normal'}
          textAnchor="middle"
          alignmentBaseline="middle"
          onPress={() => onKeySelect?.(key)}
        >
          {keyName}
        </SvgText>
      </G>
    );
  };

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Background circles */}
        <SvgCircle
          cx={centerX}
          cy={centerY}
          r={outerRadius}
          fill="none"
          stroke={theme.colors.outline}
          strokeWidth={1}
        />
        <SvgCircle
          cx={centerX}
          cy={centerY}
          r={innerRadius}
          fill="none"
          stroke={theme.colors.outline}
          strokeWidth={1}
        />
        {showMinorKeys && (
          <SvgCircle
            cx={centerX}
            cy={centerY}
            r={minorRadius}
            fill="none"
            stroke={theme.colors.outline}
            strokeWidth={1}
          />
        )}

        {/* Key segments */}
        {CIRCLE_OF_FIFTHS.map(position => (
          <G key={position.key}>
            {renderSegment(position, true)}
            {showMinorKeys && renderSegment(position, false)}
          </G>
        ))}

        {/* Center circle */}
        <SvgCircle
          cx={centerX}
          cy={centerY}
          r={minorRadius - 10}
          fill={theme.colors.surface}
          stroke={theme.colors.outline}
          strokeWidth={1}
        />

        {/* Center label */}
        {selectedKey && (
          <>
            <SvgText
              x={centerX}
              y={centerY - 8}
              fill={theme.colors.onSurface}
              fontSize={10}
              textAnchor="middle"
            >
              Selected
            </SvgText>
            <SvgText
              x={centerX}
              y={centerY + 8}
              fill={theme.colors.primary}
              fontSize={12}
              fontWeight="bold"
              textAnchor="middle"
            >
              {selectedKey}
            </SvgText>
          </>
        )}
      </Svg>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: theme.colors.surfaceVariant }]} />
          <Text variant="labelSmall">Major</Text>
        </View>
        {showMinorKeys && (
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: theme.colors.surface }]} />
            <Text variant="labelSmall">Minor</Text>
          </View>
        )}
        {selectedKey && (
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: theme.colors.primaryContainer }]} />
            <Text variant="labelSmall">Related</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
