import { InputField } from './InputField.jsx';
import React, { useState } from 'react';

function AddDoctorModal({ onClose, onAdd }) {
    const [formData, setFormData] = useState({
        name: '', specialization: '', email: '',
        medical_license_number: '', phone_number: '',
        clinic_address: '',
        doctor_id: '', password: '',
        physical_hours: '',
        offline_consultation_timings: '',
        virtual_start_time: '',
        virtual_end_time: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const success = await onAdd(formData);
        if(success) onClose();
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 modal-overlay">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 modal-content max-h-full overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">Add New Doctor</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-2xl"></i></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <InputField name="name" label="Full Name" value={formData.name} onChange={handleChange} required />
                       <InputField name="specialization" label="Specialization" value={formData.specialization} onChange={handleChange} required />
                       <InputField name="email" label="Email Address" type="email" value={formData.email} onChange={handleChange} required />
                       <InputField name="phone_number" label="Phone Number" value={formData.phone_number} onChange={handleChange} />
                       <InputField name="medical_license_number" label="Medical License No." value={formData.medical_license_number} onChange={handleChange} required />
                       <InputField name="doctor_id" label="Doctor ID" value={formData.doctor_id} onChange={handleChange} required />
                       <InputField name="password" label="Password" type="password" value={formData.password} onChange={handleChange} required />
                       <InputField name="physical_hours" label="General Physical Hours" value={formData.physical_hours} onChange={handleChange} placeholder="e.g., Mon-Sat: 10AM-8PM" />
                       <InputField name="offline_consultation_timings" label="Offline Timings" value={formData.offline_consultation_timings} onChange={handleChange} placeholder="e.g., Mon-Fri: 9AM-1PM" />
                       <InputField name="virtual_start_time" label="Virtual Start Time" type="time" value={formData.virtual_start_time} onChange={handleChange} />
                       <InputField name="virtual_end_time" label="Virtual End Time" type="time" value={formData.virtual_end_time} onChange={handleChange} />
                       <div className="md:col-span-2">
                        <InputField name="clinic_address" label="Clinic Address" value={formData.clinic_address} onChange={handleChange} />
                       </div>
                   </div>
                   <div className="flex justify-end pt-6 space-x-4">
                        <button type="button" onClick={onClose} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-6 rounded-lg transition">Cancel</button>
                        <button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg transition flex items-center disabled:opacity-50">
                            {loading ? <div className="spinner !w-5 !h-5 !border-2 mr-2"></div> : null}
                            Add Doctor
                        </button>
                   </div>
                </form>
            </div>
        </div>
    );
}

export { AddDoctorModal };
