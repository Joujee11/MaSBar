import * as Location from 'expo-location';

import type { PostLocation } from '@/src/types/lunch';

function buildPlaceNameFromGeocode(results: Location.LocationGeocodedAddress[]): string {
  if (results.length === 0) return '';
  const first = results[0];
  const parts = [first.name, first.district, first.city, first.region].filter(Boolean);
  return parts.join(', ');
}

export async function getLocationFromGps(existingPlaceName?: string): Promise<PostLocation | null> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return null;

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  const { latitude, longitude } = position.coords;
  let placeName = existingPlaceName?.trim() ?? '';

  if (!placeName) {
    try {
      const geocoded = await Location.reverseGeocodeAsync({ latitude, longitude });
      placeName = buildPlaceNameFromGeocode(geocoded);
    } catch {
      placeName = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  }

  return { latitude, longitude, placeName };
}
