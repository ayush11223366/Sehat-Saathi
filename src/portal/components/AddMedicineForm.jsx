import React, { useState } from 'react';
import { supabase, syncChannel } from '../../shared/services/supabase.js';

function AddMedicineForm({ onChanged, user, allMedicines }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!name || !quantity) { setError('Enter medicine name and quantity'); return; }
    setCreating(true);
    const { data: existing, error: selErr } = await supabase
      .from('medicines')
      .select('id, quantity')
      .eq('chemist_id', user.id)
      .ilike('name', name.trim())
      .maybeSingle();
    if (selErr && selErr.code !== 'PGRST116') { setError(selErr.message); setCreating(false); return; }

    if (existing) {
      const { error: updErr } = await supabase
        .from('medicines')
        .update({ quantity: (existing.quantity || 0) + Number(quantity), out_of_stock: false, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
      if (updErr) setError(updErr.message);
      else setSuccess(`Added ${quantity} to existing ${name.trim()}`);
    } else {
      const { error: insErr } = await supabase
        .from('medicines')
        .insert({ chemist_id: user.id, name: name.trim(), quantity: Number(quantity), out_of_stock: false, updated_at: new Date().toISOString() });
      if (insErr) setError(insErr.message);
      else setSuccess(`Added new medicine: ${name.trim()}`);
    }
    setCreating(false);
    setQuantity(''); setName('');
    setTimeout(() => setSuccess(''), 3000);
    if (onChanged) onChanged();
    syncChannel.send({ type: 'broadcast', event: 'medicines-updated', payload: {} });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Add/Update Medicine Stock</h3>
       <datalist id="medicine-list-add">
            {allMedicines.map(medName => <option key={medName} value={medName} />)}
       </datalist>
      <div className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-700 mb-2">Medicine Name</label>
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="e.g., Paracetamol 500mg" 
            className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition" 
            disabled={creating}
            list="medicine-list-add"
          />
        </div>
        <div className="w-32">
          <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
          <input 
            type="number" 
            min="1" 
            value={quantity} 
            onChange={e => setQuantity(e.target.value)} 
            placeholder="Qty" 
            className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition" 
            disabled={creating}
          />
        </div>
        <button 
          type="submit" 
          disabled={creating} 
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg px-6 py-3 transition duration-300 flex items-center gap-2 disabled:opacity-50"
        >
          {creating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </>
          ) : (
            <>
              <i className="fas fa-plus"></i>
              Add/Update
            </>
          )}
        </button>
      </div>
      {error && <div className="mt-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>}
      {success && <div className="mt-3 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">{success}</div>}
    </form>
  );
}

export { AddMedicineForm };
