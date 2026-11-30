import React, { useEffect, useState } from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { clientConfig } from '../../shared/config/env.js';
import { styles } from '../styles.js';

const FindClinicScreen = ({ t, onBack }) => {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [permissionState, setPermissionState] = useState('idle');
    const mapRef = React.useRef(null);
    const [clinicsLoading, setClinicsLoading] = useState(false);

    useEffect(() => {
        if (location && permissionState === 'granted' && !mapRef.current) {
            const L = window.L;
            if (L) {
                mapRef.current = L.map('map-container').setView([location.lat, location.lng], 13);
                L.tileLayer(clientConfig.mapTileUrl, {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                }).addTo(mapRef.current);
                L.marker([location.lat, location.lng]).addTo(mapRef.current)
                    .bindPopup('Your Location').openPopup();
                fetchNearbyClinics(location.lat, location.lng, mapRef.current);
            }
        }
    }, [location, permissionState]);

    const fetchNearbyClinics = async (lat, lng, map) => {
        setClinicsLoading(true);
        const radius = 5000;
        const overpassQuery = `[out:json];(node["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng});way["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng});relation["amenity"~"hospital|clinic|pharmacy"](around:${radius},${lat},${lng}););out center;`;
        const url = `${clientConfig.overpassApiUrl}?data=${encodeURIComponent(overpassQuery)}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            const L = window.L;
            if (L && data.elements) {
                data.elements.forEach(element => {
                    const name = element.tags?.name || 'Clinic/Hospital';
                    const pos = element.center ? [element.center.lat, element.center.lon] : [element.lat, element.lon];
                    if (pos[0] && pos[1]) {
                         L.marker(pos).addTo(map).bindPopup(name);
                    }
                });
            }
        } catch (e) {
            setError("Could not fetch nearby clinics.");
        } finally {
            setClinicsLoading(false);
        }
    };

    const requestLocation = () => {
        if ("geolocation" in navigator) {
            setPermissionState('requesting');
            setLoading(true);
            setError('');
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({ lat: position.coords.latitude, lng: position.coords.longitude });
                    setPermissionState('granted');
                    setLoading(false);
                },
                () => {
                    setError(t.locationDenied);
                    setPermissionState('denied');
                    setLoading(false);
                }
            );
        } else {
            setError('Geolocation is not supported by this browser.');
            setPermissionState('denied');
        }
    };

    const renderContent = () => {
        if (permissionState === 'idle') {
            return (
                <div style={{...styles.centered, flexDirection: 'column'}}>
                    <p style={{marginBottom: '20px', padding: '0 20px'}}>{t.enableLocationPrompt}</p>
                    <button style={styles.button} onClick={requestLocation}>
                        <span style={styles.buttonText}>{t.enableLocationButton}</span>
                    </button>
                </div>
            );
        }
        if (loading || permissionState === 'requesting') {
            return <div style={styles.centered}><p>{t.gettingLocation}</p></div>;
        }
        if (error || permissionState === 'denied') {
            return <div style={{...styles.centered, padding: '0 20px'}}><p style={styles.errorText}>{error}</p></div>;
        }
        if (location && permissionState === 'granted') {
            return (
                <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                    {clinicsLoading && <p style={{padding: '10px 20px', margin: 0, backgroundColor: '#e9ecef', textAlign: 'center', color: '#0056b3'}}>{t.findingClinics}</p>}
                    <div id="map-container" style={styles.mapFrame}></div>
                </div>
            );
        }
        return null;
    };

    return <ScreenTemplate title={t.findClinic} onBack={onBack}>{renderContent()}</ScreenTemplate>;
};

export { FindClinicScreen };
