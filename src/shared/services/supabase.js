import { clientConfig } from '../config/env.js';

export let supabase;
export let syncChannel;

export function initializeSupabase() {
  if (supabase) return supabase;
  if (!clientConfig.supabaseUrl || !clientConfig.supabaseAnonKey) {
    throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.');
  }
  if (!window.supabase?.createClient) throw new Error('Supabase SDK failed to load.');
  supabase = window.supabase.createClient(clientConfig.supabaseUrl, clientConfig.supabaseAnonKey);
  syncChannel = supabase.channel('inventory-sync');
  return supabase;
}
