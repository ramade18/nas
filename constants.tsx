
import { Item } from './types';

export const CATEGORIES = ['All', 'Clothes', 'Books', 'Electronics', 'Furniture', 'Others'] as const;

export const INITIAL_ITEMS: Item[] = [
  {
    id: '1',
    title: 'Warm Winter Jacket',
    category: 'Clothes',
    description: 'A blue puffer jacket, size L. Very warm and in great condition.',
    imageUrl: 'https://picsum.photos/seed/jacket/400/400',
    donorId: 'd1',
    donorName: 'Sarah J.',
    status: 'available',
    createdAt: Date.now() - 1000000,
  },
  {
    id: '2',
    title: 'Intro to Algorithms Book',
    category: 'Books',
    description: 'Perfect for CS students. Slightly used but no torn pages.',
    imageUrl: 'https://picsum.photos/seed/book/400/400',
    donorId: 'd2',
    donorName: 'Alex R.',
    status: 'available',
    createdAt: Date.now() - 2000000,
  },
  {
    id: '3',
    title: 'Small Coffee Table',
    category: 'Furniture',
    description: 'Wooden coffee table, 2 feet wide. Small scratch on top.',
    imageUrl: 'https://picsum.photos/seed/table/400/400',
    donorId: 'd3',
    donorName: 'Mike W.',
    status: 'available',
    createdAt: Date.now() - 3000000,
  }
];
