// VITE_ variables are public browser configuration, not private secrets.
export const clientConfig = Object.freeze({
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  jitsiDomain: import.meta.env.VITE_JITSI_DOMAIN || 'meet.jit.si',
  overpassApiUrl: import.meta.env.VITE_OVERPASS_API_URL,
  mapTileUrl: import.meta.env.VITE_MAP_TILE_URL,
});
