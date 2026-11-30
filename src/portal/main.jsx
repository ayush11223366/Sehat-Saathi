import React from 'react';
import { createRoot } from 'react-dom/client';
import { PortalApp } from './App.jsx';
import { loadScript } from '../shared/utils/loadScript.js';
import { initializeSupabase } from '../shared/services/supabase.js';
import { clientConfig } from '../shared/config/env.js';
import './styles.css';

const root = createRoot(document.getElementById('root'));
async function startPortal() {
  try {
    await Promise.all([
      loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', 'supabase-js-script'),
      loadScript(`https://${clientConfig.jitsiDomain}/external_api.js`, 'jitsi-api-script'),
    ]);
    initializeSupabase();
    root.render(<PortalApp />);
  } catch (error) {
    console.error('Portal initialization failed:', error);
    root.render(<p role="alert">Unable to load the portal. Check your .env settings and network connection.</p>);
  }
}
startPortal();
