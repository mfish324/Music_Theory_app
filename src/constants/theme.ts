import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// Custom light theme
export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6750A4',
    onPrimary: '#FFFFFF',
    primaryContainer: '#EADDFF',
    onPrimaryContainer: '#21005D',
    secondary: '#625B71',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#E8DEF8',
    onSecondaryContainer: '#1D192B',
    tertiary: '#7D5260',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#FFD8E4',
    onTertiaryContainer: '#31111D',
    error: '#B3261E',
    onError: '#FFFFFF',
    errorContainer: '#F9DEDC',
    onErrorContainer: '#410E0B',
    background: '#FFFBFE',
    onBackground: '#1C1B1F',
    surface: '#FFFBFE',
    onSurface: '#1C1B1F',
    surfaceVariant: '#E7E0EC',
    onSurfaceVariant: '#49454F',
    outline: '#79747E',
    outlineVariant: '#CAC4D0',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#313033',
    inverseOnSurface: '#F4EFF4',
    inversePrimary: '#D0BCFF',
    elevation: {
      level0: 'transparent',
      level1: '#F7F2FA',
      level2: '#F3EDF7',
      level3: '#EFE9F4',
      level4: '#EDE7F2',
      level5: '#EBE4F0',
    },
  },
};

// Custom dark theme
export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#D0BCFF',
    onPrimary: '#381E72',
    primaryContainer: '#4F378B',
    onPrimaryContainer: '#EADDFF',
    secondary: '#CCC2DC',
    onSecondary: '#332D41',
    secondaryContainer: '#4A4458',
    onSecondaryContainer: '#E8DEF8',
    tertiary: '#EFB8C8',
    onTertiary: '#492532',
    tertiaryContainer: '#633B48',
    onTertiaryContainer: '#FFD8E4',
    error: '#F2B8B5',
    onError: '#601410',
    errorContainer: '#8C1D18',
    onErrorContainer: '#F9DEDC',
    background: '#1C1B1F',
    onBackground: '#E6E1E5',
    surface: '#1C1B1F',
    onSurface: '#E6E1E5',
    surfaceVariant: '#49454F',
    onSurfaceVariant: '#CAC4D0',
    outline: '#938F99',
    outlineVariant: '#49454F',
    shadow: '#000000',
    scrim: '#000000',
    inverseSurface: '#E6E1E5',
    inverseOnSurface: '#313033',
    inversePrimary: '#6750A4',
    elevation: {
      level0: 'transparent',
      level1: '#25232A',
      level2: '#2A2830',
      level3: '#302D36',
      level4: '#322F38',
      level5: '#35323C',
    },
  },
};

// App-specific colors
export const appColors = {
  // Scale degree colors (consistent across themes)
  scaleDegrees: {
    1: '#22c55e',  // Tonic - green
    2: '#f97316',  // Supertonic - orange
    3: '#eab308',  // Mediant - yellow
    4: '#3b82f6',  // Subdominant - blue
    5: '#8b5cf6',  // Dominant - purple
    6: '#ec4899',  // Submediant - pink
    7: '#ef4444',  // Leading Tone - red
  },

  // Piano colors
  piano: {
    whiteKey: '#FFFFFF',
    blackKey: '#1C1B1F',
    whiteKeyPressed: '#E8DEF8',
    blackKeyPressed: '#4A4458',
    highlightedKey: '#D0BCFF',
  },

  // Circle of fifths colors
  circleOfFifths: {
    majorSegment: '#6750A4',
    minorSegment: '#958DA5',
    selectedSegment: '#D0BCFF',
    relatedKey: '#E8DEF8',
  },

  // Confidence indicator colors
  confidence: {
    high: '#22c55e',
    medium: '#f97316',
    low: '#ef4444',
  },
};
