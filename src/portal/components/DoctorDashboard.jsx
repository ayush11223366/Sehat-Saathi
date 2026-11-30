import { ConsultationView } from './ConsultationView.jsx';
import React, { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../shared/services/supabase.js';

function DoctorDashboard({ user }) {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [activeTab, setActiveTab] = useState('upcoming');

    const fetchAppointments = useCallback(async () => {
        if (!user || !user.id) return;
        
        setLoading(true);
        setError('');
        const today = new Date().toISOString().split('T')[0];

        let query = supabase
            .from('appointments')
            .select(`*, patients(*)`)
            .eq('doctor_id', user.id);

        if (activeTab === 'upcoming') {
            query = query
                .in('status', ['waiting', 'confirmed', 'in_progress'])
                .order('appointment_date', { ascending: true })
                .order('token_number', { ascending: true });
        } else { // 'completed'
            query = query
                .eq('status', 'completed')
                .order('appointment_date', { ascending: false })
                .order('token_number', { ascending: true });
        }

        const { data, error } = await query;

        if (error) {
            setError(`Failed to fetch appointments: ${error.message}`);
            console.error('Appointment fetch error:', error);
        } else {
            console.log('Fetched appointments:', data);
            setAppointments(data || []);
        }
        setLoading(false);
    }, [user.id, activeTab]);

    useEffect(() => {
        fetchAppointments();
        const channel = supabase
            .channel(`doctor-appointments-${user.id}`)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'appointments', filter: `doctor_id=eq.${user.id}`}, 
            (payload) => { fetchAppointments(); })
            .subscribe();
        return () => supabase.removeChannel(channel);
    }, [user.id, fetchAppointments]);
    
    const handleStartConsultation = async (appointmentToStart) => {
        const roomName = `sehat-saathi-${appointmentToStart.id.split('-')[0]}`;
        const { data, error } = await supabase
            .from('appointments')
            .update({ status: 'in_progress', google_meet_link: roomName })
            .eq('id', appointmentToStart.id)
            .select('*, patients(*)')
            .single();
            
        if (error) {
            alert("Error starting consultation: " + error.message);
        } else {
            setSelectedAppointment(data);
        }
    };

    const handleFinalizeAndEnd = async (appointment, notes, imageFile) => {
        let fileUrl = null;
        if (imageFile) {
            const fileName = `public/${appointment.id}-${Date.now()}`;
            const { error: uploadError } = await supabase.storage.from('prescriptions').upload(fileName, imageFile);
            if (uploadError) {
                alert("Error uploading prescription image: " + uploadError.message);
                return;
            }
            const { data: urlData } = supabase.storage.from('prescriptions').getPublicUrl(fileName);
            fileUrl = urlData.publicUrl;
        }

        // Try to save prescription, but don't block the appointment completion if it fails
        try {
            const { error: prescriptionError } = await supabase
                .from('prescriptions')
                .insert({
                    appointment_id: appointment.id,
                    patient_id: appointment.patients.id,
                    doctor_id: user.id,
                    title: `Prescription for ${new Date(appointment.appointment_date).toLocaleDateString()}`,
                    file_url: fileUrl,
                    prescription_date: new Date().toISOString().split('T')[0]
                });
            
            if (prescriptionError) {
                console.warn("Prescription save failed:", prescriptionError.message);
                // Continue with appointment completion even if prescription fails
            }
        } catch (error) {
            console.warn("Prescription table might not exist:", error.message);
            // Continue with appointment completion
        }
        
        const { error: updateError } = await supabase
            .from('appointments')
            .update({ status: 'completed', consultation_notes: notes })
            .eq('id', appointment.id);

        if (updateError) {
             alert("Error completing appointment: " + updateError.message);
             return;
        }
        
        alert("Consultation completed successfully!");
        setSelectedAppointment(null);
        // Refresh appointments to show updated status
        fetchAppointments();
    };

    if (selectedAppointment) {
        return <ConsultationView 
            appointment={selectedAppointment} 
            onBack={() => setSelectedAppointment(null)} 
            onFinalize={handleFinalizeAndEnd}
            doctorName={user.name}
        />;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg fade-in">
            <div className="flex border-b border-slate-200 mb-6">
                <button 
                    onClick={() => setActiveTab('upcoming')}
                    className={`py-2 px-6 text-lg font-semibold transition-colors duration-300 ${activeTab === 'upcoming' ? 'border-b-2 border-emerald-500 text-emerald-600' : 'text-slate-500 hover:text-emerald-500'}`}
                >
                    Upcoming
                </button>
                <button 
                    onClick={() => setActiveTab('completed')}
                    className={`py-2 px-6 text-lg font-semibold transition-colors duration-300 ${activeTab === 'completed' ? 'border-b-2 border-emerald-500 text-emerald-600' : 'text-slate-500 hover:text-emerald-500'}`}
                >
                    Completed
                </button>
            </div>

            {loading && <div className="flex justify-center p-12"><div className="spinner"></div></div>}
            {error && <p className="text-red-500 text-center p-8">{error}</p>}
            
            {!loading && !error && activeTab === 'upcoming' && (
                <>
                    <h2 className="text-3xl font-bold text-slate-800 mb-6">Upcoming Appointments ({appointments.length})</h2>
                    {appointments.length > 0 ? (
                        <ul className="space-y-4">
                            {appointments.map((appt, index) => (
                                <li key={appt.id} className="p-4 bg-slate-50 rounded-lg flex items-center justify-between transition hover:bg-slate-100">
                                    <div>
                                        <p className="font-semibold text-slate-800 text-lg">{appt.patients?.name || 'Unknown Patient'}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="font-bold text-md bg-emerald-200 text-emerald-800 rounded-full px-4 py-1">Token: {appt.token_number}</span>
                                            <span className="text-sm text-slate-500 font-medium">
                                                <i className="fas fa-calendar-alt mr-2 text-slate-400"></i>
                                                {new Date(appt.appointment_date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                            </span>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleStartConsultation(appt)}
                                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center gap-2 text-md"
                                    >
                                        <i className="fas fa-video"></i> Start Meeting
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-12">
                            <i className="fas fa-calendar-times text-5xl text-slate-300"></i>
                            <p className="text-slate-500 mt-4 text-lg">No upcoming appointments.</p>
                        </div>
                    )}
                </>
            )}

            {!loading && !error && activeTab === 'completed' && (
                <>
                    <h2 className="text-3xl font-bold text-slate-800 mb-6">Completed Appointments ({appointments.length})</h2>
                    {appointments.length > 0 ? (
                        <ul className="space-y-4">
                            {appointments.map((appt) => (
                                <li key={appt.id} className="p-4 bg-slate-50 rounded-lg flex items-center justify-between transition hover:bg-slate-100">
                                    <div>
                                        <p className="font-semibold text-slate-800 text-lg">{appt.patients?.name || 'Unknown Patient'}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="font-bold text-md bg-slate-200 text-slate-800 rounded-full px-4 py-1">Token: {appt.token_number}</span>
                                            <span className="text-sm text-slate-500 font-medium">
                                                <i className="fas fa-calendar-check mr-2 text-slate-400"></i>
                                                Completed on {new Date(appt.appointment_date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                                            <i className="fas fa-check-circle mr-1"></i>
                                            Completed
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-12">
                            <i className="fas fa-clipboard-check text-5xl text-slate-300"></i>
                            <p className="text-slate-500 mt-4 text-lg">No completed appointments yet.</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export { DoctorDashboard };
