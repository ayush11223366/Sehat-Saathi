import React, { useState } from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { styles } from '../styles.js';

const HealthRecordsScreen = ({ user, t, onBack, lang }) => {
    const [activeTab, setActiveTab] = useState('history');
    return (
        <ScreenTemplate title={t.healthRecords} onBack={onBack}>
             <div style={styles.tabContainer}>
                <button onClick={() => setActiveTab('history')} style={{...styles.tab, ...(activeTab === 'history' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'history' ? styles.tabTextActive : {})}}>{t.medicalHistory}</span>
                </button>
                <button onClick={() => setActiveTab('prescriptions')} style={{...styles.tab, ...(activeTab === 'prescriptions' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'prescriptions' ? styles.tabTextActive : {})}}>{t.prescriptions}</span>
                </button>
                <button onClick={() => setActiveTab('reports')} style={{...styles.tab, ...(activeTab === 'reports' ? styles.tabActive : {})}}>
                    <span style={{...styles.tabText, ...(activeTab === 'reports' ? styles.tabTextActive : {})}}>{t.labReports}</span>
                </button>
            </div>
            {activeTab === 'history' && (user.medicalHistory || []).map(item => {
                const statusText = item.status === 'cured' ? t.cured : t.active;
                return (
                    <div key={item.id} style={styles.card}>
                        <div style={styles.cardRow}>
                           <h3 style={{...styles.cardTitle, marginBottom: 0}}>{item.condition}</h3>
                           <span style={{...styles.statusBadge, backgroundColor: item.status === 'cured' ? '#28a745' : '#ffc107' }}>
                               {statusText}
                           </span>
                        </div>
                        <p style={styles.cardText}>Date: {item.visit_date}</p>
                        <p style={styles.cardText}>Doctor: {item.doctor_name}</p>
                    </div>
                );
            })}
            {activeTab === 'prescriptions' && (user.prescriptions || []).map(item => (
                <div key={item.id} style={{...styles.card, ...styles.cardRow}}>
                    <div>
                        <h3 style={styles.cardTitle}>{item.title}</h3>
                        <p style={styles.cardText}>Date: {item.prescription_date}</p>
                    </div>
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer" style={styles.viewReportButton}>
                        <span style={styles.viewReportButtonText}>{t.viewReport}</span>
                    </a>
                </div>
            ))}
            {activeTab === 'reports' && (user.labReports || []).map(item => (
                <div key={item.id} style={{...styles.card, ...styles.cardRow}}>
                    <div>
                        <h3 style={styles.cardTitle}>{item.report_name}</h3>
                        <p style={styles.cardText}>Date: {item.report_date}</p>
                    </div>
                    <a href={item.file_url} target="_blank" rel="noopener noreferrer" style={styles.viewReportButton}>
                        <span style={styles.viewReportButtonText}>{t.viewReport}</span>
                    </a>
                </div>
            ))}
        </ScreenTemplate>
    );
};

export { HealthRecordsScreen };
