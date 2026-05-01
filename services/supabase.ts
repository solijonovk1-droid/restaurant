import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://phdlqqyheflqugvgxqzt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBoZGxxcXloZWZscXVndmd4cXp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2Mjk2MTIsImV4cCI6MjA5MzIwNTYxMn0.XUnhZFEO3-P2cGqCUV3pHOHndtlzmzjrqy4F2TviyFQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
