import { InputField } from './InputField.jsx';
import React, { useState } from 'react';

function AddChemistModal({ onClose, onAdd }) {
    const [formData, setFormData] = useState({
        name: '', pharmacy_name: '',
        phone_number: '', address_line_1: '', landmark: '', city: '', state: '', pin_code: '',
        pharmacy_license_number: '', pharmacist_registration_number: '',
        chemist_id: '', password: '',
        home_delivery_available: false,
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const success = await onAdd(formData);
        if (success) {
            onClose();
        }
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 modal-overlay">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-8 modal-content max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">Register New Chemist</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-2xl"></i></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b pb-4">
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">Business & Owner Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField name="name" label="Chemist's Full Name (Proprietor)" value={formData.name} onChange={handleChange} required />
                            <InputField name="pharmacy_name" label="Pharmacy/Store Name" value={formData.pharmacy_name} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="border-b pb-4">
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">Location & Contact</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <InputField name="phone_number" label="Contact Phone Number" value={formData.phone_number} onChange={handleChange} required />
                             <InputField name="address_line_1" label="Shop Address Line 1" value={formData.address_line_1} onChange={handleChange} required />
                             <InputField name="landmark" label="Nearby Landmark (Optional)" value={formData.landmark} onChange={handleChange} />
                             <InputField name="city" label="City/Town" value={formData.city} onChange={handleChange} required />
                             <InputField name="state" label="State" value={formData.state} onChange={handleChange} required />
                             <InputField name="pin_code" label="PIN Code" value={formData.pin_code} onChange={handleChange} required />
                        </div>
                    </div>
                    
                    <div className="border-b pb-4">
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">License & Verification</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField name="pharmacy_license_number" label="Pharmacy License Number" value={formData.pharmacy_license_number} onChange={handleChange} required />
                            <InputField name="pharmacist_registration_number" label="Pharmacist Registration Number" value={formData.pharmacist_registration_number} onChange={handleChange} required />
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-slate-700 mb-2">System Credentials</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField name="chemist_id" label="Chemist ID (for login)" value={formData.chemist_id} onChange={handleChange} required />
                            <InputField name="password" label="Password" type="password" value={formData.password} onChange={handleChange} required />
                        </div>
                    </div>
                    
                     <div className="pt-2">
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input type="checkbox" name="home_delivery_available" checked={formData.home_delivery_available} onChange={handleChange} className="h-5 w-5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                            <span className="text-slate-800 font-medium">Home Delivery Available</span>
                        </label>
                    </div>

                   <div className="flex justify-end pt-6 space-x-4">
                        <button type="button" onClick={onClose} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-6 rounded-lg transition">Cancel</button>
                        <button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg transition flex items-center disabled:opacity-50">
                            {loading ? <div className="spinner !w-5 !h-5 !border-2 mr-2"></div> : null}
                            Register Chemist
                        </button>
                   </div>
                </form>
            </div>
        </div>
    );
}

export { AddChemistModal };
