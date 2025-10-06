import { Quest } from './types';

// Sample quests around central coordinates (you can edit to your city)
export const QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'Riverside Stroll',
    description: 'Find the footbridge and spot the blue bench.',
    lat: 43.6467, lng: -79.3788, radius: 120,
    clue: 'Blue bench near the small footbridge. Look low.',
    badge: 'walker1',
  },
  {
    id: 'q2',
    title: 'Library Steps',
    description: 'Count the steps by the old library entrance.',
    lat: 43.6710, lng: -79.3850, radius: 100,
    clue: 'Stone lions guard knowledge.',
  },
  {
    id: 'q3',
    title: 'Hidden Mural',
    description: 'Alleyway mural with bright orange fox.',
    lat: 43.6536, lng: -79.4002, radius: 100,
    clue: 'Fox stares east.',
    badge: 'discoverer1',
  },
  {
    id: 'q4',
    title: 'Park Fountain',
    description: 'Central fountain—mist in the morning.',
    lat: 43.6629, lng: -79.3957, radius: 120,
    clue: 'Look for the bronze plaque.',
  },
];
