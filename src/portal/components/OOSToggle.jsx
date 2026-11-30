import React, { useState } from 'react';
import { supabase, syncChannel } from '../../shared/services/supabase.js';

function OOSToggle({ id, oos, onChanged, user }) {
  const [saving, setSaving] = useState(false);
  const toggle = async () => {
    setSaving(true);
    await supabase.from('medicines').update({ out_of_stock: !oos, updated_at: new Date().toISOString() }).eq('id', id);
    setSaving(false);
    if (onChanged) onChanged();
    syncChannel.send({ type: 'broadcast', event: 'medicines-updated', payload: {} });
  };
  return (
    <button 
      onClick={toggle} 
      disabled={saving} 
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition duration-200 ${oos ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-300' : 'bg-rose-100 text-rose-700 hover:bg-rose-200 border border-rose-300'} disabled:opacity-50`}
    >
      {saving ? 'Updating...' : (oos ? 'Mark In-Stock' : 'Mark OOS')}
    </button>
  );
}

export { OOSToggle };
