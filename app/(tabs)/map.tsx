import { StyleSheet, Text, View } from 'react-native';
import MapView, { Circle, Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MOCK_HEAT_CIRCLES } from '@/src/mocks/heat';
import { MOCK_FRIEND_PINS } from '@/src/mocks/pins';
import { SCBD_REGION } from '@/src/mocks/region';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={SCBD_REGION}
        provider={PROVIDER_DEFAULT}
        showsUserLocation={false}
        showsMyLocationButton={false}>
        {MOCK_HEAT_CIRCLES.map((circle) => (
          <Circle
            key={circle.id}
            center={{
              latitude: circle.latitude,
              longitude: circle.longitude,
            }}
            radius={circle.radius}
            fillColor={`rgba(255, 87, 34, ${circle.fillOpacity})`}
            strokeColor="rgba(255, 87, 34, 0.6)"
            strokeWidth={1}
          />
        ))}
        {MOCK_FRIEND_PINS.map((pin) => (
          <Marker
            key={pin.id}
            coordinate={{
              latitude: pin.latitude,
              longitude: pin.longitude,
            }}
            title={pin.title}
            description="Having lunch"
          />
        ))}
      </MapView>
      <SafeAreaView style={styles.overlay} pointerEvents="none">
        <View style={styles.label}>
          <Text style={styles.labelTitle}>Lunch activity</Text>
          <Text style={styles.labelSubtitle}>Busy now · Jakarta SCBD</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  label: {
    margin: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  labelTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  labelSubtitle: {
    color: '#f5a623',
    fontSize: 13,
    marginTop: 2,
  },
});
