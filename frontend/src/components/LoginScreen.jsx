import React, { useState } from 'react';
import { styles } from '../utils/styles';

const LoginScreen = ({ onLogin, t, setAuthMode }) => {
    const [healthId, setHealthId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLoginClick = async () => {
        if (!healthId.trim()) return;
        setLoading(true);
        setError('');
        const result = await onLogin(healthId);
        if (!result.success) {
            setError(result.error || t.loginError);
        }
        setLoading(false);
    };

    return (
        <div style={styles.authFormContainer}>
            <h2 style={styles.loginTitle}>{t.loginTitle}</h2>
            <input style={styles.input} placeholder={t.healthIdLabel} value={healthId} onChange={(e) => setHealthId(e.target.value)} disabled={loading} />
            {error && <p style={styles.errorText}>{error}</p>}
            <button style={styles.button} onClick={handleLoginClick} disabled={loading}>
                <span style={styles.buttonText}>{loading ? t.loading : t.loginButton}</span>
            </button>
            <p style={styles.authToggleText}>{t.noAccount} <button style={styles.authToggleButton} onClick={() => setAuthMode('signup')}>{t.signUp}</button></p>
        </div>
    );
};

export default LoginScreen;
