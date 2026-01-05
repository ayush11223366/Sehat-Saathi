import React, { useState, useEffect } from 'react';
import { styles } from '../utils/styles';
import { getSupabase } from '../utils/constants';
import ScreenTemplate from './ScreenTemplate';

const DoctorListScreen = ({ t, onBack, onSelectDoctor, specialization, onBookGeneral }) => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            const supabase = getSupabase();
            let query = supabase.from('doctors').select('*');
            if (specialization) {
                query = query.eq('specialization', specialization);
            }
            const { data, error } = await query;
            
            if (error) console.error("Error fetching doctors", error);
            else setDoctors(data);
            setLoading(false);
        };
        fetchDoctors();
    }, [specialization]);

    if (loading) return <ScreenTemplate title={t.availableDoctors} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    return (
        <ScreenTemplate title={t.availableDoctors} onBack={onBack}>
            {doctors.length > 0 ? doctors.map(doctor => (
                <div key={doctor.id} style={styles.card}>
                    <div style={{...styles.cardRow, alignItems: 'center'}}>
                        <div style={{display: 'flex', alignItems: 'center'}}>
                           <span style={{...styles.availabilityDot, backgroundColor: doctor.is_available_now ? '#28a745' : '#dc3545'}}></span>
                           <div>
                               <h3 style={styles.cardTitle}>{doctor.name}</h3>
                               <p style={styles.cardText}>{doctor.specialization}</p>
                           </div>
                        </div>
                        <button 
                            style={{...styles.buttonSmall, ...( !doctor.is_available_now && styles.buttonDisabled )}} 
                            onClick={() => onSelectDoctor(doctor)}
                            disabled={!doctor.is_available_now}
                        >
                            <span style={styles.buttonTextSmall}>{t.bookNow}</span>
                        </button>
                    </div>
                    {!doctor.is_available_now && (
                        <p style={styles.notAvailableText}>{t.doctorNotAvailable}</p>
                    )}
                     {doctor.physical_hours && (
                        <div style={styles.physicalHoursInfo}>
                             <p><strong>{t.physicalHours}:</strong> {doctor.physical_hours}</p>
                        </div>
                      )}
                      {doctor.offline_consultation_timings && (
                        <div style={styles.physicalHoursInfo}>
                            <p><strong>{t.offlineTimings}:</strong> {doctor.offline_consultation_timings}</p>
                        </div>
                      )}
                      {doctor.virtual_consultation_timings && (
                        <div style={styles.physicalHoursInfo}>
                            <p><strong>{t.virtualTimings}:</strong> {doctor.virtual_consultation_timings}</p>
                        </div>
                      )}
                </div>
            )) : (
                <div style={{...styles.centered, flexDirection: 'column'}}>
                    <p style={{marginBottom: '20px'}}>{t.noDoctorsFound}</p>
                    <button style={styles.button} onClick={onBookGeneral}>
                        <span style={styles.buttonText}>{t.bookVideoConsultancy}</span>
                    </button>
                </div>
            )}
        </ScreenTemplate>
    );
};

export default DoctorListScreen;
