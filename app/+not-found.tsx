import { Link, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <MaterialCommunityIcons
          name="music-note-off"
          size={80}
          color={theme.colors.outline}
        />
        <Text variant="headlineSmall" style={styles.title}>
          Page Not Found
        </Text>
        <Text variant="bodyMedium" style={styles.text}>
          This screen doesn't exist.
        </Text>
        <Link href="/" asChild>
          <Button mode="contained" style={{ marginTop: 24 }}>
            Go to Home
          </Button>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    marginTop: 16,
  },
  text: {
    marginTop: 8,
    opacity: 0.7,
  },
});
