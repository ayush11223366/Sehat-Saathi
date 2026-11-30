import React, { useEffect, useRef, useState } from 'react';
import { ScreenTemplate } from './ScreenTemplate.jsx';
import { clientConfig } from '../../shared/config/env.js';
import { getDistanceInKm } from '../../shared/utils/distance.js';
import { styles } from '../styles.js';
import { supabase } from '../../shared/services/supabase.js';

const FindMedicineScreen = ({ t, onBack }) => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [sortedChemists, setSortedChemists] = useState([]);
    const mapInstanceRef = useRef(null);

    useEffect(() => {
        const initializeMapAndData = async () => {
            setLoading(true);
            setError('');
            if (!window.L) {
                setError("Map library failed to load.");
                setLoading(false);
                return;
            }

            try {
                const position = await new Promise((resolve, reject) => {
                    if (!("geolocation" in navigator)) {
                        reject(new Error('Geolocation is not supported.'));
                        return;
                    }
                    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
                });
                const userCoords = { lat: position.coords.latitude, lng: position.coords.longitude };

                const { data: chemistsData, error: chemistsError } = await supabase
                    .from('chemists')
                    .select('id, pharmacy_name, address_line_1, city, pin_code, home_delivery_available, latitude, longitude')
                    .not('latitude', 'is', null)
                    .not('longitude', 'is', null);

                if (chemistsError) throw new Error('Could not fetch registered pharmacies.');

                if (chemistsData) {
                    const chemistsWithDistance = chemistsData.map(chemist => ({
                        ...chemist,
                        distance: getDistanceInKm(userCoords.lat, userCoords.lng, chemist.latitude, chemist.longitude)
                    })).sort((a, b) => a.distance - b.distance);
                    setSortedChemists(chemistsWithDistance);
                }

                if (!mapInstanceRef.current) {
                    const map = window.L.map('map-container-medicine').setView([userCoords.lat, userCoords.lng], 13);
                    window.L.tileLayer(clientConfig.mapTileUrl).addTo(map);
                    mapInstanceRef.current = map;
                    setTimeout(() => map.invalidateSize(), 100);

                    window.L.marker([userCoords.lat, userCoords.lng]).addTo(map).bindPopup('Your Location').openPopup();

                    const chemistIcon = window.L.icon({
                        iconUrl: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#dc2626" width="32px" height="32px"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>'),
                        iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32]
                    });

                    (chemistsData || []).forEach(chemist => {
                        if (chemist.latitude && chemist.longitude) {
                            const popupContent = `<b>${chemist.pharmacy_name}</b><br>${chemist.address_line_1}, ${chemist.city}<br>${chemist.home_delivery_available ? '🛵 Home Delivery' : ''}`;
                            window.L.marker([chemist.latitude, chemist.longitude], { icon: chemistIcon }).addTo(map).bindPopup(popupContent);
                        }
                    });
                }
            } catch (err) {
                if (err.code === 1) setError(t.locationDenied);
                else setError(err.message || 'An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        };

        initializeMapAndData();
        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [t]);

    return (
        <ScreenTemplate title={t.findMedicine} onBack={onBack}>
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {loading && <div style={styles.centered}><p>{t.loading}</p></div>}
                {error && <div style={{...styles.centered, padding: '0 20px' }}><p style={styles.errorText}>{error}</p></div>}
                
                <div id="map-container-medicine" style={{ height: '50%', flexShrink: 0, display: loading || error ? 'none' : 'block', backgroundColor: '#e9ecef' }}></div>
                
                {!loading && !error && (
                    <div style={{ flex: 1, overflowY: 'auto', paddingTop: '10px' }}>
                        {sortedChemists.map(chemist => (
                            <div key={chemist.id} style={{...styles.card, margin: '0 15px 15px 15px'}}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ flex: 1, paddingRight: '10px' }}>
                                        <h3 style={{...styles.cardTitle, marginBottom: '5px'}}>{chemist.pharmacy_name}</h3>
                                        <p style={{...styles.cardText, fontSize: '14px', lineHeight: '1.4'}}>{`${chemist.address_line_1}, ${chemist.city}`}</p>
                                        {chemist.home_delivery_available && (
                                            <p style={{fontSize: '14px', color: '#28a745', marginTop: '8px', fontWeight: '500', margin: 0}}>
                                                🛵 Home Delivery Available
                                            </p>
                                        )}
                                    </div>
                                    <div style={{textAlign: 'right'}}>
                                        <p style={{fontWeight: 'bold', fontSize: '16px', color: '#0056b3', margin: '0 0 5px 0'}}>
                                            {chemist.distance.toFixed(2)} km
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </ScreenTemplate>
    );
};

export { FindMedicineScreen };
