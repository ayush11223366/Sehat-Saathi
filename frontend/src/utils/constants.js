// Supabase Credentials
export const supabaseUrl = 'https://knvkjrfmqtwxdnofnlqs.supabase.co';
export const supabaseKey = 'sb_publishable_oioyX_NpgfNOk1R-G8lRHw_eC1kgDVc';

// Global supabase instance (will be initialized after scripts load)
let supabaseInstance = null;
export const setSupabase = (client) => { supabaseInstance = client; };
export const getSupabase = () => supabaseInstance;
// Export getter function as supabase for easier usage
export const supabase = new Proxy({}, {
    get(target, prop) {
        if (!supabaseInstance) {
            throw new Error('Supabase not initialized. Wait for scripts to load.');
        }
        return supabaseInstance[prop];
    }
});

