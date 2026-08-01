import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LocationPinPicker } from '@/src/components/LocationPinPicker';
import { getLocationFromGps } from '@/src/lib/location';
import { usePosts } from '@/src/state/PostsContext';
import type { PostLocation } from '@/src/types/lunch';

export default function PostScreen() {
  const { displayName, setDisplayName, addPost } = usePosts();
  const [placeName, setPlaceName] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [pinPickerVisible, setPinPickerVisible] = useState(false);

  const pickFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Camera unavailable',
        'Camera permission was denied. You can pick a photo from your library instead.',
        [{ text: 'Pick from library', onPress: pickFromLibrary }, { text: 'OK' }],
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const savePost = (location: PostLocation) => {
    if (!photoUri) return;

    addPost({
      displayName: displayName.trim() || 'You',
      photo: photoUri,
      location,
    });

    setPlaceName('');
    setPhotoUri(null);
    router.push('/');
  };

  const handleSave = async () => {
    if (!photoUri) {
      Alert.alert('Photo required', 'Pick or capture a lunch photo first.');
      return;
    }

    const gpsLocation = await getLocationFromGps(placeName);
    if (gpsLocation) {
      savePost(gpsLocation);
      return;
    }

    if (!placeName.trim()) {
      Alert.alert(
        'Place name required',
        'Enter where you are eating, then pick your location on the map.',
      );
      return;
    }

    setPinPickerVisible(true);
  };

  const handlePinConfirm = (location: PostLocation) => {
    setPinPickerVisible(false);
    savePost(location);
  };

  const handlePinCancel = () => {
    setPinPickerVisible(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Post Lunch</Text>
        <Text style={styles.subtitle}>BeReal-style — snap what you&apos;re eating</Text>

        <Text style={styles.label}>Display name</Text>
        <TextInput
          style={styles.input}
          value={displayName}
          onChangeText={setDisplayName}
          placeholder="Your name"
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>Place name</Text>
        <TextInput
          style={styles.input}
          value={placeName}
          onChangeText={setPlaceName}
          placeholder="Where are you eating?"
          placeholderTextColor="#666"
        />

        <Pressable style={styles.photoBox} onPress={pickFromLibrary}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.preview} resizeMode="cover" />
          ) : (
            <Text style={styles.photoPlaceholder}>Tap to pick a photo</Text>
          )}
        </Pressable>

        <View style={styles.actions}>
          <Pressable style={styles.secondaryButton} onPress={pickFromLibrary}>
            <Text style={styles.secondaryButtonText}>Library</Text>
          </Pressable>
          <Pressable style={styles.secondaryButton} onPress={takePhoto}>
            <Text style={styles.secondaryButtonText}>Camera</Text>
          </Pressable>
        </View>

        <Pressable
          style={[styles.saveButton, !photoUri && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!photoUri}>
          <Text style={styles.saveButtonText}>Save & go to Feed</Text>
        </Pressable>
      </ScrollView>

      <LocationPinPicker
        visible={pinPickerVisible}
        placeName={placeName}
        onConfirm={handlePinConfirm}
        onCancel={handlePinCancel}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    padding: 20,
    gap: 8,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 16,
  },
  label: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  photoBox: {
    marginTop: 16,
    aspectRatio: 3 / 4,
    borderRadius: 16,
    backgroundColor: '#1a1a1a',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
    borderStyle: 'dashed',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    color: '#666',
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#222',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 20,
    backgroundColor: '#f5a623',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.4,
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
  },
});
