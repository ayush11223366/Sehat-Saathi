import { AdminDashboard } from './components/AdminDashboard.jsx';
import { ChemistPortal } from './components/ChemistPortal.jsx';
import { DoctorDashboard } from './components/DoctorDashboard.jsx';
import { LoginPage } from './components/LoginPage.jsx';
import { Navbar } from './components/Navbar.jsx';
import React, { useEffect, useState } from 'react';
import { supabase } from '../shared/services/supabase.js';

function PortalApp() {
    const [user, setUser] = useState(() => {
        try {
            const raw = localStorage.getItem('portal_user');
            return raw ? JSON.parse(raw) : null;
        } catch { return null; }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => { setTimeout(() => setLoading(false), 500); }, []);
    
    const handleLogin = async (credentials) => {
        let { data: admin } = await supabase.from('admins').select('*').eq('admin_id', credentials.loginId).eq('password', credentials.password).single();
        if (admin) { setUser({ ...admin, role: 'admin' }); return true; }
        let { data: doctor } = await supabase.from('doctors').select('*').eq('doctor_id', credentials.loginId).eq('password', credentials.password).single();
        if (doctor) { setUser({ ...doctor, role: 'doctor' }); return true; }
        let { data: chemist } = await supabase.from('chemists').select('*').eq('chemist_id', credentials.loginId).eq('password', credentials.password).single();
        if (chemist) { setUser({ ...chemist, role: 'chemist' }); return true; }
        return false;
    };

    const handleLogout = () => { setUser(null); localStorage.removeItem('portal_user'); };

    useEffect(() => {
        if (user) {
            try { localStorage.setItem('portal_user', JSON.stringify(user)); } catch {}
        }
    }, [user]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="spinner"></div></div>;
    if (!user) return <LoginPage onLogin={handleLogin} />;

    return (
        <div className="min-h-screen bg-slate-100">
            <Navbar user={user} onLogout={handleLogout} />
            <main className="p-4 sm:p-8 max-w-7xl mx-auto w-full">
                {user.role === 'admin' && <AdminDashboard />}
                {user.role === 'doctor' && <DoctorDashboard user={user} />}
                {user.role === 'chemist' && <ChemistPortal user={user} />}
            </main>
        </div>
    );
}

export { PortalApp };
