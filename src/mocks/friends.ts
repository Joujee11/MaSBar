import type { LunchPost } from '@/src/types/lunch';

const HOUR = 60 * 60 * 1000;
const now = Date.now();

export const MOCK_FRIEND_POSTS: LunchPost[] = [
  {
    id: 'mock-1',
    displayName: 'Raka',
    placeName: 'Warung Padang SCBD',
    createdAt: now - 45 * 60 * 1000,
    photo: require('../../assets/mocks/friend-1.jpg'),
    isMock: true,
  },
  {
    id: 'mock-2',
    displayName: 'Sari',
    placeName: 'SaladStop! Pacific Place',
    createdAt: now - 1.5 * HOUR,
    photo: require('../../assets/mocks/friend-2.jpg'),
    isMock: true,
  },
  {
    id: 'mock-3',
    displayName: 'Budi',
    placeName: 'Bakmi GM Senayan',
    createdAt: now - 2 * HOUR,
    photo: require('../../assets/mocks/friend-3.jpg'),
    isMock: true,
  },
  {
    id: 'mock-4',
    displayName: 'Dina',
    placeName: 'Starbucks Senopati',
    createdAt: now - 2.5 * HOUR,
    photo: require('../../assets/mocks/friend-4.jpg'),
    isMock: true,
  },
  {
    id: 'mock-5',
    displayName: 'Andi',
    placeName: 'Pizza e Birra',
    createdAt: now - 3 * HOUR,
    photo: require('../../assets/mocks/friend-5.jpg'),
    isMock: true,
  },
];
