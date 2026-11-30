import React from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { styles } from '../styles.js';

const VaccinationsScreen = ({ user, t, onBack }) => (
    <ScreenTemplate title={t.vaccinations} onBack={onBack}>
        <div style={styles.tableHeader}>
            <p style={styles.tableHeaderText}>Vaccine</p>
            <p style={{...styles.tableHeaderText, flex: 0.5, textAlign: 'center'}}>Dose</p>
            <p style={styles.tableHeaderText}>Date</p>
            <p style={{...styles.tableHeaderText, textAlign: 'right'}}>Status</p>
        </div>
        {(user.vaccinations || []).map(item => (
            <div key={item.id} style={styles.tableRow}>
                <p style={styles.tableCell}>{item.vaccine_name}</p>
                <p style={{...styles.tableCell, flex: 0.5, textAlign: 'center'}}>{item.dose_number}</p>
                <p style={styles.tableCell}>{item.vaccination_date}</p>
                <p style={{...styles.tableCell, textAlign: 'right', color: item.status === 'Completed' ? '#28a745' : '#dc3545'}}>
                    {item.status}
                </p>
            </div>
        ))}
    </ScreenTemplate>
);

export { VaccinationsScreen };
