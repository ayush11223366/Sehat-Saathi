import React from 'react';
import { styles } from '../utils/styles';
import { UserIcon, HealthRecordIcon, CalendarIcon, BellIcon, SyringeIcon, ClinicIcon, AiIcon, MedicineIcon } from './Icons';

const Dashboard = ({ user, t, setScreen }) => (
    <div style={styles.dashboard}>
        <h2 style={styles.welcomeText}>{t.welcome}, {user.name}!</h2>
        
        <button style={{...styles.button, marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}} onClick={() => setScreen('selectSpecialization')}>
            <span style={{fontSize: '24px', marginRight: '10px'}}>+</span>
            <span style={styles.buttonText}>{t.bookAppointment}</span>
        </button>

        <div style={styles.grid}>
            <button style={styles.gridItem} onClick={() => setScreen('records')}><HealthRecordIcon size={30} /><p style={styles.gridText}>{t.healthRecords}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('appointments')}><CalendarIcon size={30} /><p style={styles.gridText}>{t.myAppointments}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('aiChecker')}><AiIcon size={30} /><p style={styles.gridText}>{t.aiChecker}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('findClinic')}><ClinicIcon size={30} /><p style={styles.gridText}>{t.findClinic}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('findMedicine')}><MedicineIcon size={30} /><p style={styles.gridText}>{t.findMedicine}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('vaccinations')}><SyringeIcon size={30} /><p style={styles.gridText}>{t.vaccinations}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('alerts')}><BellIcon size={30} /><p style={styles.gridText}>{t.alerts}</p></button>
            <button style={styles.gridItem} onClick={() => setScreen('profile')}><UserIcon size={30} /><p style={styles.gridText}>{t.myProfile}</p></button>
        </div>
    </div>
);

export default Dashboard;
