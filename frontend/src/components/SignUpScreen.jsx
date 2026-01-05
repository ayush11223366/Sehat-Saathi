import React, { useState } from 'react';
import { styles } from '../utils/styles';
import { getSupabase } from '../utils/constants';
import ScreenTemplate from './ScreenTemplate';

const SignUpScreen = ({ onSignUp, t, setAuthMode }) => {
    const [step, setStep] = useState('details');
    const [userDetails, setUserDetails] = useState({ name: '', age: '', aadhar_number: '', phone_number: '', current_address: '', current_district: '' });
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleDetailsChange = (field, value) => {
        setUserDetails(prev => ({...prev, [field]: value}));
    };

    const handleGetOtp = async () => {
        for (const key in userDetails) {
            if (!userDetails[key].trim()) {
                setError("All fields are required.");
                return;
            }
        }
        setLoading(true);
        setError('');

        const supabase = getSupabase();
        const { data } = await supabase.from('patients').select('id').eq('aadhar_number', userDetails.aadhar_number).single();
        if (data) {
            setError(t.aadharExistsError);
            setLoading(false);
            return;
        }

        alert(t.otpSent);
        setStep('otp');
        setLoading(false);
    };

    const handleRegister = async () => {
        if (otp !== '123456') {
            setError("Invalid OTP. Please try again.");
            return;
        }
        setLoading(true);
        setError('');
        const result = await onSignUp(userDetails);
        if (result.success) {
            setSuccess(`${t.signupSuccess} ${result.healthId}`);
            setStep('success');
        } else {
            setError(result.error);
        }
        setLoading(false);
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
                    <>
                        <input style={styles.input} placeholder={t.fullNameLabel} value={userDetails.name} onChange={(e) => handleDetailsChange('name', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.age} value={userDetails.age} onChange={(e) => handleDetailsChange('age', e.target.value)} />
                        <input style={styles.input} type="number" placeholder={t.aadharNumber} value={userDetails.aadhar_number} onChange={(e) => handleDetailsChange('aadhar_number', e.target.value)} />
                        <input style={styles.input} type="tel" placeholder={t.phoneNumber} value={userDetails.phone_number} onChange={(e) => handleDetailsChange('phone_number', e.target.value)} />
                        <input style={styles.input} placeholder={t.currentAddress} value={userDetails.current_address} onChange={(e) => handleDetailsChange('current_address', e.target.value)} />
                        <input style={styles.input} placeholder={t.currentDistrict} value={userDetails.current_district} onChange={(e) => handleDetailsChange('current_district', e.target.value)} />
                        <button style={styles.button} onClick={handleGetOtp} disabled={loading}>
                            <span style={styles.buttonText}>{loading ? t.loading : t.getOtpButton}</span>
                        </button>
                    </>
                )}

                {step === 'otp' && (
                        <>
                            <input style={styles.input} type="number" placeholder={t.otpLabel} value={otp} onChange={(e) => setOtp(e.target.value)} />
                            <button style={styles.button} onClick={handleRegister} disabled={loading}>
                                <span style={styles.buttonText}>{loading ? t.loading : t.verifyAndRegister}</span>
                            </button>
                        </>
                )}
            </div>
        </ScreenTemplate>
    );
};

export default SignUpScreen;

