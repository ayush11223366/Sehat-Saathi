import { AISymptomCheckerScreen } from './components/AISymptomCheckerScreen.jsx';
import { AlertsScreen } from './components/AlertsScreen.jsx';
import { AuthScreen } from './components/AuthScreen.jsx';
import { Dashboard } from './components/Dashboard.jsx';
import { DoctorListScreen } from './components/DoctorListScreen.jsx';
import { FindClinicScreen } from './components/FindClinicScreen.jsx';
import { FindMedicineScreen } from './components/FindMedicineScreen.jsx';
import { HealthRecordsScreen } from './components/HealthRecordsScreen.jsx';
import { MyAppointmentsScreen } from './components/MyAppointmentsScreen.jsx';
import { ProfileScreen } from './components/ProfileScreen.jsx';
import React, { useEffect, useMemo, useState } from 'react';
import { SelectSpecializationScreen } from './components/SelectSpecializationScreen.jsx';
import { VaccinationsScreen } from './components/VaccinationsScreen.jsx';
import { clientConfig } from '../shared/config/env.js';
import { initializeSupabase, supabase } from '../shared/services/supabase.js';
import { loadCss } from '../shared/utils/loadCss.js';
import { loadScript } from '../shared/utils/loadScript.js';
import { styles } from './styles.js';
import { translations } from './data/translations.js';

function App() {
    const [user, setUser] = useState(null);
    const [lang, setLang] = useState('en');
    const [screen, setScreen] = useState('dashboard');
    const [appState, setAppState] = useState('loading');
    const [selectedSpecialization, setSelectedSpecialization] = useState(null);
    const [loadingMessage, setLoadingMessage] = useState('');

    const t = useMemo(() => translations[lang], [lang]);

    useEffect(() => {
        Promise.all([
            loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', 'supabase-js-script'),
            loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.js', 'qrcode-generator-script'),
            loadScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', 'leaflet-js-script'),
            loadCss('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', 'leaflet-css'),
            loadScript(`https://${clientConfig.jitsiDomain}/external_api.js`, 'jitsi-api-script')
        ]).then(() => {
            if (window.supabase && window.qrcode && window.L && window.JitsiMeetExternalAPI) {
                initializeSupabase();
                setAppState('ready');
            } else {
                setAppState('error');
            }
        }).catch(() => setAppState('error'));
    }, []);

    const handleSignUp = async (patientDetails) => {
        const healthId = `SS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        // Anonymous Auth creates the user ID without sending emails or OTPs.
        // The supplied contact email is stored only in the patients profile below.
        const { data, error: authError } = await supabase.auth.signInAnonymously();

        if (authError) {
            const error = authError.code === 'anonymous_provider_disabled'
                ? 'Enable anonymous sign-ins in Supabase Authentication settings, then try again.'
                : authError.message;
            return { success: false, error };
        }

        if (data.user) {
            const { error: profileError } = await supabase.from('patients').insert({
                ...patientDetails,
                id: data.user.id,
                unique_health_id: healthId
            });
            if (profileError) {
                return { success: false, error: profileError.message };
            }
            return { success: true, healthId: healthId };
        }
        return { success: false, error: "An unknown error occurred." };
    };

    const handleLogin = async (healthId) => {
        const trimmedHealthId = healthId.trim();
        const { data, error } = await supabase.from('patients').select('*').eq('unique_health_id', trimmedHealthId).single();
        
        if (error || !data) {
             return { success: false, error: "No patient found with this Health ID." };
        }
        
        const patientData = data;
        const patientId = patientData.id;

        const [
            { data: medicalHistory }, { data: prescriptions }, { data: labReports },
            { data: vaccinations }, { data: alerts }, { data: appointments }
        ] = await Promise.all([
            supabase.from('medical_history').select('*').eq('patient_id', patientId),
            supabase.from('prescriptions').select('*, doctors(name)').eq('patient_id', patientId),
            supabase.from('lab_reports').select('*').eq('patient_id', patientId),
            supabase.from('vaccinations').select('*').eq('patient_id', patientId),
            supabase.from('alerts').select('*').or(`location_tag.eq.All,location_tag.eq.${patientData.current_district || ''}`),
            supabase.from('appointments').select('*, doctors(name, specialization)').eq('patient_id', patientId)
        ]);

        const fullUserData = {
            ...patientData,
            medicalHistory: medicalHistory || [],
            prescriptions: prescriptions || [],
            labReports: labReports || [],
            vaccinations: vaccinations || [],
            alerts: alerts || [],
            appointments: appointments || []
        };
        
        setUser(fullUserData);
        return { success: true };
    };

    const handleLogout = () => {
        setUser(null);
        setScreen('dashboard');
    };

    const handleJoinQueue = async (doctor) => {
        setLoadingMessage('Joining queue...');
    
        const today = new Date().toISOString().split('T')[0];
    
        // Check if the user is already in an active queue for this doctor today
        const { data: existingAppointment, error: existingError } = await supabase
            .from('appointments')
            .select('id')
            .eq('patient_id', user.id)
            .eq('doctor_id', doctor.id)
            .eq('appointment_date', today)
            .in('status', ['waiting', 'in_progress', 'confirmed'])
            .single();
    
        if (existingError && existingError.code !== 'PGRST116') {
             setLoadingMessage('');
             alert('Error checking queue status. Please try again.');
             return;
        }

        if (existingAppointment) {
            setLoadingMessage('');
            alert("You are already in the queue for this doctor today.");
            setScreen('appointments');
            return;
        }
    
        // Get the latest token number for the doctor for today to determine the next token
        const { data: latestTokenData, error: tokenError } = await supabase
            .from('appointments')
            .select('token_number')
            .eq('doctor_id', doctor.id)
            .eq('appointment_date', today)
            .order('token_number', { ascending: false })
            .limit(1)
            .single();
    
        if (tokenError && tokenError.code !== 'PGRST116') { // PGRST116: "exact one row not found", which is okay
            setLoadingMessage('');
            alert('Error getting the latest token. Please try again.');
            return;
        }
    
        const nextToken = (latestTokenData?.token_number || 0) + 1;
    
        // Insert the new appointment with a 'waiting' status and the new token
        const { error: insertError } = await supabase
            .from('appointments')
            .insert({
                patient_id: user.id,
                doctor_id: doctor.id,
                appointment_time: new Date().toISOString(), // Timestamp of joining the queue
                status: 'waiting',
                token_number: nextToken,
                appointment_date: today, // Assumes 'appointment_date' column exists in your table
            });
    
        setLoadingMessage('');
    
        if (insertError) {
            alert('Could not join the queue. Please try again.');
        } else {
            alert(`Successfully joined the queue! Your token number is ${nextToken}.`);
            setScreen('appointments');
        }
    };


    const renderScreen = () => {
        switch (screen) {
            case 'records': return <HealthRecordsScreen user={user} t={t} onBack={() => setScreen('dashboard')} lang={lang} />;
            case 'vaccinations': return <VaccinationsScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'findClinic': return <FindClinicScreen t={t} onBack={() => setScreen('dashboard')} />;
            case 'findMedicine': return <FindMedicineScreen t={t} onBack={() => setScreen('dashboard')} />;
            case 'doctorList': 
                return <DoctorListScreen 
                            t={t} 
                            onBack={() => setScreen('selectSpecialization')} 
                            onSelectDoctor={handleJoinQueue}
                            specialization={selectedSpecialization}
                            onBookGeneral={() => { setSelectedSpecialization(null); setScreen('doctorList'); }}
                        />;
            case 'selectSpecialization':
                return <SelectSpecializationScreen 
                            t={t} 
                            onBack={() => setScreen('dashboard')}
                            onSelectSpecialization={(spec) => { setSelectedSpecialization(spec); setScreen('doctorList'); }}
                        />;
            case 'profile': return <ProfileScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'alerts': return <AlertsScreen user={user} t={t} onBack={() => setScreen('dashboard')} lang={lang}/>;
            case 'appointments': return <MyAppointmentsScreen user={user} t={t} onBack={() => setScreen('dashboard')} />;
            case 'aiChecker': return <AISymptomCheckerScreen t={t} lang={lang} setLang={setLang} onBack={() => setScreen('dashboard')} onSelectSpecialization={(spec) => { setSelectedSpecialization(spec); setScreen('doctorList'); }} />;
            default: return <Dashboard user={user} t={t} setScreen={setScreen} />;
        }
    };

    if (appState === 'loading' || loadingMessage) return <div style={{...styles.container, ...styles.centered}}><p>{loadingMessage || t.appLoading}</p></div>;
    if (appState === 'error') return <div style={{...styles.container, ...styles.centered}}><p style={{color: 'red'}}>{t.appError}</p></div>;

    return (
        <div style={{...styles.container}}>
            {user ? (
                <>
                    <header style={styles.mainHeader}>
                        <h1 style={styles.mainHeaderTitle}>{t.appName}</h1>
                        <button onClick={handleLogout} style={styles.logoutButton}><span style={styles.logoutButtonText}>{t.logout}</span></button>
                    </header>
                    <div style={styles.content}>{renderScreen()}</div>
                </>
            ) : (
                <AuthScreen onLogin={handleLogin} onSignUp={handleSignUp} lang={lang} setLang={setLang} />
            )}
        </div>
    );
}

export { App };
