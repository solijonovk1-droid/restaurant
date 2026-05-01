import { supabase } from './supabase';

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  logo: string;
  rating: number;
  priceRange: string;
  cuisine: string;
  address: string;
  distance: string;
  description: string;
  menu?: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

// Fetch all restaurants from Supabase
export const getRestaurants = async (): Promise<Restaurant[]> => {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .order('rating', { ascending: false });

  if (error) {
    console.error('Error fetching restaurants:', error);
    return MOCK_RESTAURANTS; // Fallback to mock
  }

  // Map snake_case to camelCase if needed
  return (data as any[]).map(r => ({
    id: r.id,
    name: r.name,
    image: r.image,
    logo: r.logo,
    rating: r.rating,
    priceRange: r.price_range || r.priceRange,
    cuisine: r.cuisine,
    address: r.address,
    distance: r.distance,
    description: r.description,
    menu: r.menu
  }));
};

// Insert a single booking
export const createBooking = async (bookingData: any) => {
  const { data, error } = await supabase
    .from('bookings')
    .insert([bookingData]);
  
  if (error) throw error;
  return data;
};

// Mock data (keep as fallback and for seeding)
export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Rayhon',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_xNlWfO8Q7W_cZ7Q2Y8z8a_C_8_X_X8z8aw&s',
    rating: 4.8,
    priceRange: '$$',
    cuisine: 'Milliy',
    address: 'Abay ko\'chasi, 13',
    distance: '1.2',
    description: 'Toshkentdagi eng mashhur milliy taomlar restorani. Mazali osh, somsa va kaboblar maskani.',
    menu: [
      { id: 'm1', name: 'Maxsus Osh', price: '45,000 so\'m', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
      { id: 'm2', name: 'Somsa', price: '12,000 so\'m', image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce70?w=400' }
    ]
  },
  {
    id: '2',
    name: 'Basilic',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7_T_X_X_X_X_X_X_X_X_X_X_X_X_X_X_X&s',
    rating: 4.9,
    priceRange: '$$$$',
    cuisine: 'Fransuz',
    address: 'Amir Temur ko\'chasi, 25',
    distance: '3.5',
    description: 'Premium darajadagi fransuz va italyan oshxonasi.',
    menu: [
      { id: 'b1', name: 'Filet Mignon', price: '180,000 so\'m', image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?w=400' }
    ]
  },
  {
    id: '3',
    name: 'Gijduvon',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_xNlWfO8Q7W_cZ7Q2Y8z8a_C_8_X_X8z8aw&s',
    rating: 4.7,
    priceRange: '$$$',
    cuisine: 'Shashlik',
    address: 'Shota Rustaveli, 45',
    distance: '0.8',
    description: 'Mashhur Gijduvon shashliklari.',
    menu: [
      { id: 'g1', name: 'Gijduvon Shashlik', price: '25,000 so\'m', image: 'https://images.unsplash.com/photo-1529692236671-f1f6e94d7b27?w=400' }
    ]
  }
];
