import { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';

import { SCBD_REGION } from '@/src/mocks/region';
import type { PostLocation } from '@/src/types/lunch';

type LocationPinPickerProps = {
  visible: boolean;
  placeName: string;
  onConfirm: (location: PostLocation) => void;
  onCancel: () => void;
};

export function LocationPinPicker({
  visible,
  placeName,
  onConfirm,
  onCancel,
}: LocationPinPickerProps) {
  const [pin, setPin] = useState({
    latitude: SCBD_REGION.latitude,
    longitude: SCBD_REGION.longitude,
  });

  const handleConfirm = () => {
    const trimmed = placeName.trim();
    if (!trimmed) return;
    onConfirm({
      latitude: pin.latitude,
      longitude: pin.longitude,
      placeName: trimmed,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <Text style={styles.title}>Pick your lunch spot</Text>
        <Text style={styles.subtitle}>
          GPS unavailable — drag the pin to where you&apos;re eating
        </Text>
        <MapView
          style={styles.map}
          initialRegion={SCBD_REGION}
          provider={PROVIDER_DEFAULT}
          onPress={(e) => setPin(e.nativeEvent.coordinate)}>
          <Marker
            coordinate={pin}
            draggable
            onDragEnd={(e) => setPin(e.nativeEvent.coordinate)}
          />
        </MapView>
        <View style={styles.actions}>
          <Pressable style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Pressable
            style={[styles.confirmButton, !placeName.trim() && styles.confirmDisabled]}
            onPress={handleConfirm}
            disabled={!placeName.trim()}>
            <Text style={styles.confirmText}>Use this location</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    padding: 20,
    paddingTop: 48,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 16,
  },
  map: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    paddingBottom: 24,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#222',
    alignItems: 'center',
  },
  cancelText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  confirmButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#f5a623',
    alignItems: 'center',
  },
  confirmDisabled: {
    opacity: 0.4,
  },
  confirmText: {
    color: '#000',
    fontSize: 15,
    fontWeight: '700',
  },
});
