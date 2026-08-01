import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FeedLockOverlay } from '@/src/components/FeedLockOverlay';
import { LunchCard } from '@/src/components/LunchCard';
import { mergeFeed } from '@/src/lib/feed';
import { MOCK_FRIEND_POSTS } from '@/src/mocks/friends';
import { usePosts } from '@/src/state/PostsContext';

export default function FeedScreen() {
  const { myPosts } = usePosts();
  const hasPostedThisSession = myPosts.length > 0;
  const feed = mergeFeed(myPosts, MOCK_FRIEND_POSTS);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>Lunch Feed</Text>
        <Text style={styles.subtitle}>Where friends are eating today</Text>
      </View>
      {!hasPostedThisSession ? (
        <FeedLockOverlay />
      ) : (
        <FlatList
          data={feed}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <LunchCard post={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});
