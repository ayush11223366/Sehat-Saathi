import { AddMedicineForm } from './AddMedicineForm.jsx';
import { OOSToggle } from './OOSToggle.jsx';
import React, { useCallback, useEffect, useState } from 'react';
import { SaleForm } from './SaleForm.jsx';
import { supabase, syncChannel } from '../../shared/services/supabase.js';

function ChemistPortal({ user }) {
  const [items, setItems] = useState([]);
  const [allMedicines, setAllMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showInventory, setShowInventory] = useState(true);

  const fetchMedicinesForChemist = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error } = await supabase
      .from('medicines')
      .select('id, name, quantity, out_of_stock, updated_at')
      .eq('chemist_id', user.id)
      .order('name', { ascending: true });
    if (error) {
      setError('Failed to fetch medicines.');
    } else {
      setItems(data || []);
      setAllMedicines(data.map(med => med.name) || []);
    }
    setLoading(false);
  }, [user.id]);

  useEffect(() => {
    fetchMedicinesForChemist();
    const onFocus = () => fetchMedicinesForChemist();
    window.addEventListener('visibilitychange', onFocus);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('visibilitychange', onFocus);
      window.removeEventListener('focus', onFocus);
    };
  }, [fetchMedicinesForChemist]);

  useEffect(() => {
    const pgChannel = supabase
      .channel('medicines-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'medicines' }, () => {
        fetchMedicinesForChemist();
      })
      .subscribe();

    const bcChannel = syncChannel
      .on('broadcast', { event: 'medicines-updated' }, () => {
        fetchMedicinesForChemist();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(pgChannel);
      supabase.removeChannel(bcChannel);
    };
  }, [fetchMedicinesForChemist]);

  const handleLogout = () => {
    try {
      localStorage.clear();
      window.parent.location.reload();
    } catch { window.parent.location.reload(); }
  };

  const handleSaleCompleted = () => {
    fetchMedicinesForChemist();
    syncChannel.send({ type: 'broadcast', event: 'medicines-updated', payload: {} });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow flex items-center justify-between px-4 py-3 mb-4">
        <div className="flex items-center gap-3">
          <i className="fas fa-prescription-bottle-medical text-emerald-500 text-2xl"></i>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">Pharmacy Portal</h1>
        </div>
        <button onClick={handleLogout} className="text-slate-600 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200 rounded px-3 py-1.5 text-sm font-semibold">Logout</button>
      </div>

      <SaleForm user={user} onChanged={handleSaleCompleted} allMedicines={allMedicines} />
      <AddMedicineForm user={user} onChanged={fetchMedicinesForChemist} allMedicines={allMedicines} />

      <div className="mt-6 bg-white rounded-xl shadow">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="font-semibold text-slate-700">Chemist Inventory</h2>
          <button onClick={() => setShowInventory(!showInventory)} className="text-sm font-semibold text-sky-600 hover:text-sky-800">
            {showInventory ? 'Hide List' : 'Show List'}
          </button>
        </div>
        {showInventory && (
          <>
            {loading ? (
              <div className="p-6">Loading...</div>
            ) : error ? (
              <div className="p-6 text-red-600">{error}</div>
            ) : (
              <ul className="divide-y max-h-[60vh] overflow-y-auto">
                {items.map(item => (
                  <li key={item.id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800 text-lg">{item.name}</h4>
                        <p className="text-sm text-slate-500 mt-1">Last updated: {new Date(item.updated_at).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-800">{item.quantity}</div>
                          <div className="text-xs text-slate-500">Quantity</div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.out_of_stock ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                            {item.out_of_stock ? 'Out of Stock' : 'In Stock'}
                          </span>
                          <OOSToggle id={item.id} oos={item.out_of_stock} onChanged={() => fetchMedicinesForChemist()} user={user} />
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export { ChemistPortal };
