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

export const getRestaurants = async (): Promise<Restaurant[]> => {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .order('rating', { ascending: false });

  if (error) {
    console.error('Error fetching restaurants:', error);
    return MOCK_RESTAURANTS;
  }

  return (data as any[]).map(r => ({
    id: r.id,
    name: r.name,
    image: r.image,
    logo: r.logo,
    rating: r.rating,
    priceRange: r.price_range,
    cuisine: r.cuisine,
    address: r.address,
    distance: r.distance,
    description: r.description,
    menu: r.menu
  }));
};

export const createBooking = async (bookingData: any) => {
  const mappedData = {
    user_id: bookingData.userId,
    restaurant_id: bookingData.restaurantId,
    restaurant_name: bookingData.restaurantName,
    restaurant_image: bookingData.restaurantImage,
    date: bookingData.date,
    time: bookingData.time,
    party_size: bookingData.partySize,
    status: bookingData.status || 'pending',
  };

  const { data, error } = await supabase
    .from('bookings')
    .insert([mappedData]);
  
  if (error) throw error;
  return data;
};

// Update booking status (for Admin)
export const updateBookingStatus = async (bookingId: string, status: 'confirmed' | 'declined') => {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', bookingId);
  
  if (error) throw error;
  return data;
};

// Get all bookings (for Admin Dashboard)
export const getAllBookings = async () => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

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
    description: 'Toshkentdagi eng mashhur milliy taomlar restorani.',
    menu: [
      { id: 'm1', name: 'Maxsus Osh', price: '45,000 so\'m', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
      { id: 'm2', name: 'Somsa', price: '12,000 so\'m', image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce70?w=400' }
    ]
  }
];
