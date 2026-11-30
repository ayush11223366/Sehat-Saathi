import React, { useEffect, useState } from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { styles } from '../styles.js';

const ProfileScreen = ({ user, t, onBack }) => {
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');

    useEffect(() => {
        if (window.qrcode && user.unique_health_id) {
            try {
                const qr = window.qrcode(0, 'L');
                qr.addData(user.unique_health_id);
                qr.make();
                const dataUrl = qr.createDataURL(5, 5);
                setQrCodeDataUrl(dataUrl);
            } catch (error) {
                console.error("Failed to generate QR code:", error);
            }
        }
    }, [user.unique_health_id]);

    return (
        <ScreenTemplate title={t.myProfile} onBack={onBack}>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.healthIdQrCode}</p>
                <div style={styles.qrCodeContainer}>
                    {qrCodeDataUrl ? (
                        <img src={qrCodeDataUrl} style={{ width: 180, height: 180 }} alt="Health ID QR Code" />
                    ) : <p>{t.loading}</p>}
                </div>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.name}</p>
                <p style={styles.profileValue}>{user.name}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.age}</p>
                <p style={styles.profileValue}>{user.age}</p>
            </div>
             <div style={styles.card}>
                <p style={styles.profileLabel}>{t.currentDistrict}</p>
                <p style={styles.profileValue}>{user.current_district || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.uniqueId}</p>
                <p style={styles.profileValue}>{user.unique_health_id}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.aadharNumber}</p>
                <p style={styles.profileValue}>{user.aadhar_number || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.phoneNumber}</p>
                <p style={styles.profileValue}>{user.phone_number || 'N/A'}</p>
            </div>
            <div style={styles.card}>
                <p style={styles.profileLabel}>{t.currentAddress}</p>
                <p style={styles.profileValue}>{user.current_address || 'N/A'}</p>
            </div>
        </ScreenTemplate>
    );
};

export { ProfileScreen };
