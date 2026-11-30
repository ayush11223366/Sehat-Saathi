import React from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { styles } from '../styles.js';

const AlertsScreen = ({ user, t, onBack, lang }) => (
    <ScreenTemplate title={t.alerts} onBack={onBack}>
        {(user.alerts || []).length > 0 ? (user.alerts || []).map(alert => (
            <div key={alert.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{alert.title[lang] || alert.title.en}</h3>
                <p style={styles.cardText}>{alert.message[lang] || alert.message.en}</p>
                <hr style={styles.divider} />
                <h4 style={styles.precautionsTitle}>{t.precautions}</h4>
                <p style={{...styles.cardText, whiteSpace: 'pre-wrap'}}>{alert.precautions[lang] || alert.precautions.en}</p>
            </div>
        )) : (
            <div style={styles.centered}><p>No active health alerts.</p></div>
        )}
    </ScreenTemplate>
);

export { AlertsScreen };
