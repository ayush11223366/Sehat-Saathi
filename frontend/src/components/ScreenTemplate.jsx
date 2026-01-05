import React from 'react';
import { styles } from '../utils/styles';

const ScreenTemplate = ({ title, children, onBack, headerRight }) => (
    <div style={styles.screen}>
        <header style={styles.header}>
            <button onClick={onBack} style={styles.backButton}><span style={styles.backButtonText}>←</span></button>
            <h1 style={styles.headerTitle}>{title}</h1>
            <div style={{minWidth: 40, display: 'flex', justifyContent: 'flex-end'}}>
                {headerRight}
            </div>
        </header>
        <main style={styles.scrollContainer}>{children}</main>
    </div>
);

export default ScreenTemplate;

