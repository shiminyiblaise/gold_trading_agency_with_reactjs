import { TodoItem } from '../types';

// Default items that every buyer gets
export const getDefaultItems = (): TodoItem[] => [
  {
    id: 'rice-default',
    name: 'Rice',
    description: 'Premium quality white rice, perfect for all your cooking needs',
    image: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=300',
    completed: false,
    quantity: 1,
    pricePerKg: 650, // 650 CFA per kg
  },
  {
    id: 'beans-default',
    name: 'Beans',
    description: 'Fresh and nutritious beans, rich in protein and fiber',
    image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?auto=compress&cs=tinysrgb&w=300',
    completed: false,
    quantity: 1,
    pricePerKg: 800, // 800 CFA per kg
  },
  {
    id: 'maggi-default',
    name: 'Maggi',
    description: 'Classic instant noodles seasoning cubes for delicious meals',
    image: 'https://images.pexels.com/photos/8601968/pexels-photo-8601968.jpeg?auto=compress&cs=tinysrgb&w=300',
    completed: false,
    quantity: 1,
    pricePerKg: 1200, // 1200 CFA per kg
  },
];