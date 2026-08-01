import type { LunchPost } from '@/src/types/lunch';

const HOUR = 60 * 60 * 1000;
const now = Date.now();

export const MOCK_FRIEND_POSTS: LunchPost[] = [
  {
    id: 'mock-1',
    displayName: 'Raka',
    createdAt: now - 45 * 60 * 1000,
    photo: require('../../assets/mocks/friend-1.jpg'),
    location: {
      latitude: -6.226,
      longitude: 106.81,
      placeName: 'Warung Padang SCBD',
    },
    isMock: true,
  },
  {
    id: 'mock-2',
    displayName: 'Sari',
    createdAt: now - 1.5 * HOUR,
    photo: require('../../assets/mocks/friend-2.jpg'),
    location: {
      latitude: -6.2235,
      longitude: 106.8085,
      placeName: 'SaladStop! Pacific Place',
    },
    isMock: true,
  },
  {
    id: 'mock-3',
    displayName: 'Budi',
    createdAt: now - 2 * HOUR,
    photo: require('../../assets/mocks/friend-3.jpg'),
    location: {
      latitude: -6.225,
      longitude: 106.811,
      placeName: 'Bakmi GM Senayan',
    },
    isMock: true,
  },
  {
    id: 'mock-4',
    displayName: 'Dina',
    createdAt: now - 2.5 * HOUR,
    photo: require('../../assets/mocks/friend-4.jpg'),
    location: {
      latitude: -6.224,
      longitude: 106.807,
      placeName: 'Starbucks Senopati',
    },
    isMock: true,
  },
  {
    id: 'mock-5',
    displayName: 'Andi',
    createdAt: now - 3 * HOUR,
    photo: require('../../assets/mocks/friend-5.jpg'),
    location: {
      latitude: -6.227,
      longitude: 106.809,
      placeName: 'Pizza e Birra',
    },
    isMock: true,
  },
];
