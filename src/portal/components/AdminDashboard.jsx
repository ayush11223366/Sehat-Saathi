import { AddChemistModal } from './AddChemistModal.jsx';
import { AddDoctorModal } from './AddDoctorModal.jsx';
import { AttendanceToggle } from './AttendanceToggle.jsx';
import { ManageScheduleModal } from './ManageScheduleModal.jsx';
import React, { useCallback, useEffect, useState } from 'react';
import { StatCard } from './StatCard.jsx';
import { supabase } from '../../shared/services/supabase.js';

function AdminDashboard() {
    const [doctors, setDoctors] = useState([]);
    const [chemists, setChemists] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
    const [showAddChemistModal, setShowAddChemistModal] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(null);
    const [activeManagerTab, setActiveManagerTab] = useState('doctors');

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const doctorsPromise = supabase.from('doctors').select('*');
            const chemistsPromise = supabase.from('chemists').select('*');
            const appointmentsPromise = supabase.from('appointments').select(`*, doctors(name), patients(name)`);
            
            const [
                { data: doctorsData, error: doctorsError }, 
                { data: appointmentsData, error: appointmentsError },
                { data: chemistsData, error: chemistsError }
            ] = await Promise.all([doctorsPromise, appointmentsPromise, chemistsPromise]);

            if (doctorsError) throw doctorsError;
            if (appointmentsError) throw appointmentsError;
            if (chemistsError) throw chemistsError;

            setDoctors(doctorsData || []);
            setAppointments(appointmentsData || []);
            setChemists(chemistsData || []);
        } catch (error) {
            setError('Failed to fetch dashboard data.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleAddDoctor = async (doctorData) => {
        const { error } = await supabase.from('doctors').insert([doctorData]);
        if (error) {
            alert('Error adding doctor: ' + error.message);
            return false;
        } else {
            await fetchData();
            setShowAddDoctorModal(false);
            return true;
        }
    };
    
    const handleAddChemist = async (chemistData) => {
        const { data, error } = await supabase.from('chemists').insert([chemistData]).select();
        if (error) {
            alert('Error adding chemist: ' + error.message);
            return false;
        } else {
            await fetchData();
            setShowAddChemistModal(false);
            return true;
        }
    };

    const handleAvailabilityChange = async (doctorId, newStatus) => {
        const { error } = await supabase.from('doctors').update({ is_available_now: newStatus }).eq('id', doctorId);
        if (error) {
            alert("Failed to update status: " + error.message);
        } else {
            setDoctors(currentDoctors => currentDoctors.map(doc => doc.id === doctorId ? { ...doc, is_available_now: newStatus } : doc));
        }
    };
    
    const pendingCount = appointments.filter(a => a.status === 'pending').length;
    const confirmedCount = appointments.filter(a => a.status === 'confirmed').length;

    return (
         <div className="fade-in space-y-8">
            <div className="flex justify-between items-center"><h2 className="text-3xl font-bold text-slate-800">Admin Dashboard</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon="fa-user-md" color="emerald" title="Total Doctors" value={doctors.length} loading={loading}/>
                <StatCard icon="fa-prescription-bottle-medical" color="emerald" title="Total Chemists" value={chemists.length} loading={loading}/>
                <StatCard icon="fa-clock" color="amber" title="Pending Appointments" value={pendingCount} loading={loading}/>
                <StatCard icon="fa-check-circle" color="sky" title="Confirmed Appointments" value={confirmedCount} loading={loading}/>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl shadow-md">
                    <div className="border-b border-slate-200">
                        <nav className="-mb-px flex space-x-6 px-6" aria-label="Tabs">
                            <button
                                onClick={() => setActiveManagerTab('doctors')}
                                className={`${activeManagerTab === 'doctors' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg transition-colors`}
                            >
                                Manage Doctors
                            </button>
                            <button
                                onClick={() => setActiveManagerTab('chemists')}
                                className={`${activeManagerTab === 'chemists' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg transition-colors`}
                            >
                                Manage Chemists
                            </button>
                        </nav>
                    </div>

                    {activeManagerTab === 'doctors' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-slate-800">Doctor List</h3>
                                <button onClick={() => setShowAddDoctorModal(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2 text-sm"><i className="fas fa-plus"></i><span>Add Doctor</span></button>
                            </div>
                            {loading && <div className="flex justify-center p-12"><div className="spinner"></div></div>}
                            {error && <p className="text-red-500">{error}</p>}
                            {!loading && !error && (
                                <ul className="divide-y divide-slate-200 max-h-[40rem] overflow-y-auto pr-2">
                                    {doctors.map(doc => (
                                        <li key={doc.id} className="py-3 flex flex-wrap items-center justify-between gap-4">
                                            <div>
                                                <p className="font-semibold text-slate-800">{doc.name}</p>
                                                <p className="text-sm text-slate-500">{doc.specialization}</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                              <button onClick={() => setShowScheduleModal(doc)} className="text-sm text-sky-600 hover:text-sky-800 font-semibold">Manage Schedule</button>
                                              <AttendanceToggle doctor={doc} onToggle={handleAvailabilityChange} />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                     {activeManagerTab === 'chemists' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-slate-800">Chemist List</h3>
                                <button onClick={() => setShowAddChemistModal(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 flex items-center space-x-2 text-sm"><i className="fas fa-plus"></i><span>Add Chemist</span></button>
                            </div>
                            {loading && <div className="flex justify-center p-12"><div className="spinner"></div></div>}
                            {error && <p className="text-red-500">{error}</p>}
                            {!loading && !error && (
                                <ul className="divide-y divide-slate-200 max-h-[40rem] overflow-y-auto pr-2">
                                    {chemists.map(chemist => (
                                        <li key={chemist.id} className="py-3 flex flex-wrap items-center justify-between gap-4">
                                            <div className="flex items-center gap-3">
                                                <div>
                                                    <p className="font-semibold text-slate-800 flex items-center">{chemist.name}</p>
                                                    <p className="text-sm text-slate-500">{chemist.pharmacy_name}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 bg-slate-100 px-2 py-1 rounded">
                                                {chemist.home_delivery_available && (
                                                <i className="fas fa-motorcycle text-emerald-500" title="Home Delivery Available"></i>
                                                )}
                                                 <p className="text-sm text-slate-600">{chemist.chemist_id}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-md">
                   <h3 className="text-xl font-bold text-slate-800 mb-4">All System Appointments</h3>
                   {loading && <div className="flex justify-center p-12"><div className="spinner"></div></div>}
                   {error && <p className="text-red-500">{error}</p>}
                   {!loading && !error && (
                    <ul className="divide-y divide-slate-200 max-h-[40rem] overflow-y-auto pr-2">
                        {appointments.map(appt => (
                            <li key={appt.id} className="py-3">
                                <div className="flex items-start justify-between w-full">
                                    <div>
                                        <p className="font-semibold text-slate-800">{appt.patients?.name || 'N/A'}</p>
                                        <p className="text-sm text-slate-500">with {appt.doctors?.name || 'N/A'}</p>
                                        <p className="text-xs text-slate-400 mt-1">{new Date(appt.appointment_time).toLocaleString()}</p>
                                    </div>
                               </div>
                            </li>
                        ))}
                    </ul>
                   )}
                </div>
            </div>

            {showAddDoctorModal && <AddDoctorModal onClose={() => setShowAddDoctorModal(false)} onAdd={handleAddDoctor} />}
            {showAddChemistModal && <AddChemistModal onClose={() => setShowAddChemistModal(false)} onAdd={handleAddChemist} />}
            {showScheduleModal && <ManageScheduleModal doctor={showScheduleModal} onClose={() => setShowScheduleModal(null)} />}
        </div>
    );
}

export { AdminDashboard };
