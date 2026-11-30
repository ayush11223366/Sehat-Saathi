import { LoginScreen } from './LoginScreen.jsx';
import React, { useState } from 'react';
import { SignUpScreen } from './SignUpScreen.jsx';
import { styles } from '../styles.js';
import { translations } from '../data/translations.js';

const AuthScreen = ({ onLogin, onSignUp, lang, setLang }) => {
    const [authMode, setAuthMode] = useState('login');
    
    return (
        <div style={{...styles.container, overflowY: 'auto'}}>
              <h1 style={styles.loginAppName}>{translations[lang].appName}</h1>
            <div style={styles.languageSelector}>
                <button onClick={() => setLang('en')} style={{...styles.langButton, ...(lang === 'en' ? styles.langButtonActive : {})}}><span>English</span></button>
                <button onClick={() => setLang('pa')} style={{...styles.langButton, ...(lang === 'pa' ? styles.langButtonActive : {})}}><span>ਪੰਜਾਬੀ</span></button>
                <button onClick={() => setLang('hi')} style={{...styles.langButton, ...(lang === 'hi' ? styles.langButtonActive : {})}}><span>हिंदी</span></button>
            </div>
            {authMode === 'login' ? (
                <LoginScreen onLogin={onLogin} t={translations[lang]} setAuthMode={setAuthMode} />
            ) : (
                <SignUpScreen onSignUp={onSignUp} t={translations[lang]} setAuthMode={setAuthMode} />
            )}
        </div>
    );
};

export { AuthScreen };
