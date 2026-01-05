import React, { useState, useEffect, useCallback } from 'react';
import { styles } from '../utils/styles';
import { getSupabase } from '../utils/constants';
import ScreenTemplate from './ScreenTemplate';
import JitsiMeetScreen from './JitsiMeetScreen';

const MyAppointmentsScreen = ({ user, t, onBack }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('upcoming');
    const [inCall, setInCall] = useState(null);
    const [queueInfo, setQueueInfo] = useState({});

    const fetchAppointments = useCallback(async () => {
        if (!user || !user.id) {
            setLoading(false);
            return;
        }

        const supabase = getSupabase();
        const { data, error } = await supabase
            .from('appointments')
            .select(`*, doctors ( name, specialization )`)
            .eq('patient_id', user.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error("Error fetching appointments:", error);
        } else {
            setAppointments(data);
            
            // Fetch queue information for each upcoming appointment
            const queuePromises = data
                .filter(appt => appt.status === 'waiting' || appt.status === 'confirmed')
                .map(async (appt) => {
                    const { data: queueData, error: queueError } = await supabase
                        .from('appointments')
                        .select('token_number, status')
                        .eq('doctor_id', appt.doctor_id)
                        .eq('appointment_date', appt.appointment_date)
                        .in('status', ['waiting', 'confirmed', 'in_progress'])
                        .order('token_number', { ascending: true });
                    
                    if (!queueError && queueData) {
                        const currentToken = queueData.find(a => a.status === 'in_progress')?.token_number;
                        const patientPosition = queueData.findIndex(a => a.token_number === appt.token_number);
                        const patientsAhead = Math.max(0, patientPosition);
                        
                        setQueueInfo(prev => ({
                            ...prev,
                            [appt.id]: {
                                currentToken,
                                patientsAhead,
                                estimatedWaitTime: patientsAhead * 15 // Assuming 15 minutes per consultation
                            }
                        }));
                    }
                });
            
            await Promise.all(queuePromises);
        }
        setLoading(false);
    }, [user]);

    useEffect(() => {
        fetchAppointments();

        if (!user || !user.id) return;

        const supabase = getSupabase();
        const channel = supabase
            .channel('appointments-channel')
            .on('postgres_changes', { 
                event: '*', 
                schema: 'public', 
                table: 'appointments', 
                filter: `patient_id=eq.${user.id}`
             },
                (payload) => {
                    fetchAppointments();
                })
            .subscribe();

        // Refresh queue info every 30 seconds for real-time updates
        const interval = setInterval(() => {
            fetchAppointments();
        }, 30000);

        return () => {
            supabase.removeChannel(channel);
            clearInterval(interval);
        };

    }, [user, fetchAppointments]);
    
    if(inCall) {
        return <JitsiMeetScreen appointment={inCall} onCallEnd={() => setInCall(null)} userName={user.name} t={t} />
    }

    if (loading) return <ScreenTemplate title={t.myAppointments} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    const upcomingAppointments = appointments.filter(a => a.status === 'waiting' || a.status === 'in_progress' || a.status === 'confirmed');
    const pastAppointments = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');
    
    const appointmentsToShow = activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

    return (
        <ScreenTemplate title={t.myAppointments} onBack={onBack}>
             <div style={styles.tabContainer}>
                <button onClick={() => setActiveTab('upcoming')} style={{...styles.tab, ...(activeTab === 'upcoming' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'upcoming' ? styles.tabTextActive : {})}}>{t.upcoming}</span>
                </button>
                <button onClick={() => setActiveTab('past')} style={{...styles.tab, ...(activeTab === 'past' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'past' ? styles.tabTextActive : {})}}>{t.past}</span>
                </button>
            </div>
            
            {appointmentsToShow.length > 0 ? appointmentsToShow.map(appt => {
                const queueData = queueInfo[appt.id];
                return (
                    <div key={appt.id} style={styles.card}>
                        <h3 style={styles.cardTitle}>{appt.doctors.name}</h3>
                        <p style={styles.cardText}>{appt.doctors.specialization}</p>
                        <div style={{...styles.cardRow, marginTop: '10px'}}>
                            <p style={styles.cardText}>Date: {appt.appointment_date ? new Date(appt.appointment_date).toLocaleDateString() : 'N/A'}</p>
                            {appt.token_number && (
                                <span style={{...styles.statusBadge, backgroundColor: '#ffc107', color: '#212529'}}>
                                    Token: {appt.token_number}
                                </span>
                            )}
                        </div>
                        <p style={{...styles.cardText, marginTop: '10px'}}>Status: <span style={{fontWeight: 'bold', textTransform: 'capitalize'}}>{appt.status}</span></p>

                        {/* Queue Information for Upcoming Appointments */}
                        {activeTab === 'upcoming' && queueData && (
                            <div style={{marginTop: '15px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef'}}>
                                {queueData.currentToken && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#28a745'}}>Currently consulting:</span> Token {queueData.currentToken}
                                    </p>
                                )}
                                {appt.status === 'waiting' && queueData.patientsAhead > 0 && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#dc3545'}}>Patients ahead:</span> {queueData.patientsAhead}
                                    </p>
                                )}
                                {queueData.estimatedWaitTime > 0 && (
                                    <p style={{...styles.cardText, fontSize: '14px', marginBottom: '5px'}}>
                                        <span style={{fontWeight: 'bold', color: '#007bff'}}>Estimated wait time:</span> {queueData.estimatedWaitTime} minutes
                                    </p>
                                )}
                                {queueData.patientsAhead === 0 && appt.status === 'waiting' && (
                                    <p style={{...styles.cardText, fontSize: '14px', color: '#28a745', fontWeight: 'bold'}}>
                                        You're next in line!
                                    </p>
                                )}
                            </div>
                        )}

                        {/* --- MODIFIED LOGIC START --- */}
                        {activeTab === 'upcoming' && (
                            (appt.status === 'in_progress' && appt.google_meet_link) ? (
                                <button onClick={() => setInCall(appt)} style={{...styles.buttonSmall, backgroundColor: '#28a745', marginTop: '10px', display: 'inline-block'}}>
                                    <span style={styles.buttonTextSmall}>{t.joinMeeting}</span>
                                </button>
                            ) : (
                                <p style={{...styles.cardText, color: '#6c757d', fontSize: '12px', marginTop: '10px'}}>{t.waitingForDoctor}</p>
                            )
                        )}
                        {/* --- MODIFIED LOGIC END --- */}
                    </div>
                );
            }) : <p style={styles.centered}>You have no {activeTab} appointments.</p>}
        </ScreenTemplate>
    );
};

export default MyAppointmentsScreen;
