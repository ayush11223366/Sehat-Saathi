import React, { useState } from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { styles } from '../styles.js';
import { supabase } from '../../shared/services/supabase.js';

const SignUpScreen = ({ onSignUp, t, setAuthMode }) => {
    const [step, setStep] = useState('details');
    const [userDetails, setUserDetails] = useState({ name: '', age: '', aadhar_number: '', phone_number: '', email: '', current_address: '', current_district: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleDetailsChange = (field, value) => {
        setUserDetails(prev => ({...prev, [field]: value}));
    };

    const handleRegister = async (event) => {
        event.preventDefault();
        if (loading) return;
        for (const key in userDetails) {
            if (!userDetails[key].trim()) {
                setError("All fields are required.");
                return;
            }
        }
        setLoading(true);
        setError('');

        try {
            const { data, error: lookupError } = await supabase
                .from('patients')
                .select('id')
                .eq('aadhar_number', userDetails.aadhar_number.trim())
                .limit(1)
                .maybeSingle();

            if (lookupError) {
                setError(lookupError.message);
                return;
            }
            if (data) {
                setError(t.aadharExistsError);
                return;
            }

            const details = Object.fromEntries(
                Object.entries(userDetails).map(([key, value]) => [key, value.trim()])
            );
            const result = await onSignUp(details);
            if (result.success) {
                setSuccess(`${t.signupSuccess} ${result.healthId}`);
                setStep('success');
            } else {
                setError(result.error || "Registration failed. Please try again.");
            }
        } catch (error) {
            setError(error.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenTemplate title={t.signupTitle} onBack={() => setAuthMode('login')}>
            <div style={{padding: '0 20px 20px'}}>
                {error && <p style={styles.errorText}>{error}</p>}
                
                {step === 'success' && (
                    <div style={styles.successBox}>
                        <p style={styles.successText}>{success}</p>
                        <button style={styles.button} onClick={() => setAuthMode('login')}>
                            <span style={styles.buttonText}>{t.loginButton}</span>
                        </button>
                    </div>
                )}
                
                {step === 'details' && (
                    <form onSubmit={handleRegister}>
                        <input style={styles.input} placeholder={t.fullNameLabel} value={userDetails.name} onChange={(e) => handleDetailsChange('name', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.age} value={userDetails.age} onChange={(e) => handleDetailsChange('age', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.aadharNumber} value={userDetails.aadhar_number} onChange={(e) => handleDetailsChange('aadhar_number', e.target.value)} />
                        <input style={styles.input} type="tel" placeholder={t.phoneNumber} value={userDetails.phone_number} onChange={(e) => handleDetailsChange('phone_number', e.target.value)} />
                        <input style={styles.input} type="email" name="email" autoComplete="email" required aria-label={t.emailLabel} placeholder={t.emailLabel} value={userDetails.email} onChange={(e) => handleDetailsChange('email', e.target.value)} disabled={loading} />
                        <input style={styles.input} placeholder={t.currentAddress} value={userDetails.current_address} onChange={(e) => handleDetailsChange('current_address', e.target.value)} />
                        <input style={styles.input} placeholder={t.currentDistrict} value={userDetails.current_district} onChange={(e) => handleDetailsChange('current_district', e.target.value)} />
                        <button style={styles.button} type="submit" disabled={loading}>
                            <span style={styles.buttonText}>{loading ? t.loading : t.signUp}</span>
                        </button>
                    </form>
                )}


            </div>
        </ScreenTemplate>
    );
};

export { SignUpScreen };
