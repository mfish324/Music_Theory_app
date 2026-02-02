import { StyleSheet, View, FlatList, Image } from 'react-native';
import { Text, Surface, Card, IconButton, useTheme, Searchbar, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { useAnalysisStore } from '@/stores/useAnalysisStore';

export default function HistoryScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { entries, removeEntry, clearHistory } = useHistoryStore();
  const { setCurrentImage } = useAnalysisStore();

  const filteredEntries = entries.filter(entry =>
    entry.keySignature.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEntryPress = (entry: typeof entries[0]) => {
    setCurrentImage(entry.imageUri);
    router.push('/(tabs)/analysis');
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (entries.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="history"
            size={80}
            color={theme.colors.outline}
          />
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            No History Yet
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            Your analyzed sheet music will appear here for quick reference.
          </Text>
          <Button
            mode="contained"
            icon="camera"
            onPress={() => router.push('/(tabs)')}
            style={{ marginTop: 24 }}
          >
            Analyze Sheet Music
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom']}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search by key..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        {entries.length > 0 && (
          <IconButton
            icon="delete-sweep"
            onPress={clearHistory}
            iconColor={theme.colors.error}
          />
        )}
      </View>

      {/* History List */}
      <FlatList
        data={filteredEntries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Card style={styles.historyCard} onPress={() => handleEntryPress(item)}>
            <View style={styles.cardContent}>
              {/* Thumbnail */}
              <Surface style={styles.thumbnail} elevation={1}>
                {item.imageUri ? (
                  <Image
                    source={{ uri: item.imageUri }}
                    style={styles.thumbnailImage}
                    resizeMode="cover"
                  />
                ) : (
                  <MaterialCommunityIcons
                    name="music-clef-treble"
                    size={32}
                    color={theme.colors.outline}
                  />
                )}
              </Surface>

              {/* Info */}
              <View style={styles.cardInfo}>
                <Text variant="titleMedium" style={styles.keyText}>
                  {item.keySignature}
                </Text>
                <Text variant="bodySmall" style={styles.dateText}>
                  {formatDate(item.timestamp)}
                </Text>
              </View>

              {/* Actions */}
              <IconButton
                icon="delete"
                size={20}
                onPress={() => removeEntry(item.id)}
                iconColor={theme.colors.error}
              />
            </View>
          </Card>
        )}
        ListEmptyComponent={
          <View style={styles.noResults}>
            <Text variant="bodyMedium" style={{ opacity: 0.7 }}>
              No results found for "{searchQuery}"
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchbar: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  historyCard: {
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 16,
  },
  keyText: {
    fontWeight: '600',
  },
  dateText: {
    opacity: 0.7,
    marginTop: 4,
  },
  emptyState: {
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
  noResults: {
    alignItems: 'center',
    paddingVertical: 32,
  },
});
