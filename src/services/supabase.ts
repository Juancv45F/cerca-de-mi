import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, processLock, type SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import { supabaseConfig } from '@/config/env';

let client: SupabaseClient | null = null;

// Adaptador de datos reservado y sin llamadas. El acceso de usuarios lo gestiona Clerk;
// antes de utilizar datos privados habrá que integrar sus tokens con Supabase.
export function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseConfig.url || !supabaseConfig.anonKey) return null;
  if (client) return client;
  const browserOrNative = Platform.OS !== 'web' || typeof window !== 'undefined';
  client = createClient(supabaseConfig.url, supabaseConfig.anonKey, {
    auth: {
      storage: browserOrNative ? AsyncStorage : undefined,
      persistSession: browserOrNative,
      autoRefreshToken: browserOrNative,
      detectSessionInUrl: false,
      lock: processLock,
    },
  });
  return client;
}
