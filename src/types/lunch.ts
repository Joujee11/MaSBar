import type { ImageSourcePropType } from 'react-native';

export type PostLocation = {
  latitude: number;
  longitude: number;
  placeName: string;
};

export type LunchPost = {
  id: string;
  displayName: string;
  createdAt: number;
  /** User posts: file:// or picker uri. Mock posts: bundled require() source. */
  photo: string | ImageSourcePropType;
  location: PostLocation;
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
