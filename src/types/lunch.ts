import type { ImageSourcePropType } from 'react-native';

export type LunchPost = {
  id: string;
  displayName: string;
  placeName: string;
  createdAt: number;
  /** User posts: file:// or picker uri. Mock posts: bundled require() source. */
  photo: string | ImageSourcePropType;
  isMock?: boolean;
};

export type HeatCircle = {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;
  fillOpacity: number;
};

export type FriendPin = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
};
