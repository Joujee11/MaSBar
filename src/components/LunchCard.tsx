import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { openInMaps } from '@/src/lib/openInMaps';
import type { LunchPost } from '@/src/types/lunch';

function formatRelativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

function getPhotoSource(photo: LunchPost['photo']) {
  if (typeof photo === 'string') {
    return { uri: photo };
  }
  return photo;
}

type LunchCardProps = {
  post: LunchPost;
};

export function LunchCard({ post }: LunchCardProps) {
  const { location } = post;

  const handleLocationPress = () => {
    openInMaps(location.latitude, location.longitude, location.placeName);
  };

  return (
    <View style={styles.card}>
      <Image source={getPhotoSource(post.photo)} style={styles.photo} resizeMode="cover" />
      <View style={styles.meta}>
        <Text style={styles.name}>{post.displayName}</Text>
        {location.placeName ? (
          <Pressable onPress={handleLocationPress} hitSlop={8}>
            <Text style={styles.place}>{location.placeName}</Text>
          </Pressable>
        ) : null}
        <Text style={styles.time}>{formatRelativeTime(post.createdAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#111',
  },
  photo: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: '#222',
  },
  meta: {
    padding: 16,
    gap: 4,
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  place: {
    color: '#f5a623',
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  time: {
    color: '#999',
    fontSize: 13,
    marginTop: 4,
  },
});
