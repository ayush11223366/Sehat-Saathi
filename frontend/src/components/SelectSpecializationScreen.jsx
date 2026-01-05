import React, { useState, useEffect } from 'react';
import { styles } from '../utils/styles';
import { getSupabase } from '../utils/constants';
import ScreenTemplate from './ScreenTemplate';

const SelectSpecializationScreen = ({ t, onBack, onSelectSpecialization }) => {
    const [specializations, setSpecializations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSpecializations = async () => {
            const supabase = getSupabase();
            const { data, error } = await supabase
                .from('doctors')
                .select('specialization');

            if (!error && data) {
                const uniqueSpecs = [...new Set(data.map(item => item.specialization).filter(Boolean))];
                setSpecializations(uniqueSpecs);
            }
            setLoading(false);
        };
        fetchSpecializations();
    }, []);

    if(loading) return <ScreenTemplate title={t.selectSpecialization} onBack={onBack}><p style={styles.centered}>{t.loading}</p></ScreenTemplate>;

    return (
        <ScreenTemplate title={t.selectSpecialization} onBack={onBack}>
            <div style={{padding: '20px'}}>
                {specializations.map(spec => (
                    <button key={spec} style={{...styles.button, marginBottom: '15px'}} onClick={() => onSelectSpecialization(spec)}>
                        {spec}
                    </button>
                ))}
            </div>
        </ScreenTemplate>
    );
};

export default SelectSpecializationScreen;
