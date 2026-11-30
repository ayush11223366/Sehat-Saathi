import { InputField } from './InputField.jsx';
import React, { useState } from 'react';
import { supabase } from '../../shared/services/supabase.js';

function SaleForm({ onChanged, user, allMedicines }) {
  const [saleItems, setSaleItems] = useState([{ name: '', quantity: '' }]);
  const [patientName, setPatientName] = useState('');
  const [patientId, setPatientId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAddItem = () => {
    setSaleItems([...saleItems, { name: '', quantity: '' }]);
  };

  const handleRemoveItem = (index) => {
    const list = [...saleItems];
    list.splice(index, 1);
    setSaleItems(list);
  };

  const handleItemChange = (e, index) => {
    const { name, value } = e.target;
    const list = [...saleItems];
    list[index][name] = value;
    setSaleItems(list);
  };

  const handleCompleteSale = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const updates = saleItems.filter(item => item.name && item.quantity > 0);
    if (updates.length === 0) {
      setError('Please add at least one item with a quantity.');
      setLoading(false);
      return;
    }

    const { data: medicines, error: fetchError } = await supabase
        .from('medicines')
        .select('id, name, quantity')
        .eq('chemist_id', user.id)
        .in('name', updates.map(i => i.name.trim()));

    if (fetchError) {
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    let hasError = false;
    for (const item of updates) {
      const medicine = medicines.find(m => m.name.toLowerCase() === item.name.toLowerCase().trim());
      if (!medicine) {
        setError(`Medicine '${item.name}' not found in your inventory.`);
        hasError = true;
        break;
      }

      const newQuantity = medicine.quantity - Number(item.quantity);
      if (newQuantity < 0) {
        setError(`Not enough stock for '${item.name}'. Available: ${medicine.quantity}`);
        hasError = true;
        break;
      }
    }

    if (hasError) {
      setLoading(false);
      return;
    }

    try {
      await supabase.from('sales').insert({
        chemist_id: user.id,
        patient_name: patientName,
        patient_id: patientId,
        items: updates
      });

      const updatePromises = updates.map(async item => {
        const medicine = medicines.find(m => m.name.toLowerCase() === item.name.toLowerCase().trim());
        const newQuantity = medicine.quantity - Number(item.quantity);
        return supabase
          .from('medicines')
          .update({ quantity: newQuantity, out_of_stock: newQuantity <= 0, updated_at: new Date().toISOString() })
          .eq('id', medicine.id);
      });
      await Promise.all(updatePromises);

      setSuccess('Sale completed and inventory updated!');
      setSaleItems([{ name: '', quantity: '' }]);
      setPatientName('');
      setPatientId('');
      setTimeout(() => setSuccess(''), 3000);
      if (onChanged) onChanged();
    } catch (error) {
      setError('Error completing sale: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleCompleteSale} className="bg-white rounded-xl shadow p-6 mb-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">New Sale</h3>
       <datalist id="medicine-list-sale">
            {allMedicines.map(medName => <option key={medName} value={medName} />)}
       </datalist>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <InputField name="patientName" label="Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} required={false} />
        <InputField name="patientId" label="Patient ID" value={patientId} onChange={(e) => setPatientId(e.target.value)} required={false} />
      </div>
      <div className="space-y-4">
        {saleItems.map((item, index) => (
          <div key={index} className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Medicine Name</label>
              <input
                name="name"
                value={item.name}
                onChange={(e) => handleItemChange(e, index)}
                placeholder="e.g., Dolo"
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                disabled={loading}
                list="medicine-list-sale"
              />
            </div>
            <div className="w-24">
              <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
              <input
                name="quantity"
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => handleItemChange(e, index)}
                placeholder="Qty"
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                disabled={loading}
              />
            </div>
            <div className="w-12">
              <button type="button" onClick={() => handleRemoveItem(index)} className="w-10 h-10 flex items-center justify-center text-red-600 bg-red-100 hover:bg-red-200 rounded-lg transition" title="Remove item">
                <i className="fas fa-trash"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
           <button type="button" onClick={handleAddItem} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg px-4 py-2 transition duration-300 flex items-center gap-2">
            <i className="fas fa-plus"></i> Add Another Item
           </button>
           <div className="flex gap-4">
              <button type="button" onClick={() => setSaleItems([{ name: '', quantity: '' }])} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-lg px-4 py-2 transition duration-300 flex items-center gap-2">
                Clear
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg px-6 py-3 transition duration-300 flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Complete Sale
                    </>
                )}
              </button>
           </div>
      </div>
      {error && <div className="mt-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>}
      {success && <div className="mt-3 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">{success}</div>}
    </form>
  );
}

export { SaleForm };
