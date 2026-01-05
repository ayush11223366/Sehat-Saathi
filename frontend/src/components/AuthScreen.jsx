import React, { useState } from 'react';
import { translations } from '../utils/translations';
import { styles } from '../utils/styles';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';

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

export default AuthScreen;
