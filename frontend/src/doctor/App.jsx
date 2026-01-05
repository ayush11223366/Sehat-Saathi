import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getSupabase } from '../utils/constants';

// Doctor Portal App - extracted from doctor/index.html
const SUPABASE_URL = "https://ysophntcsswnzpqhbfow.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlzb3BobnRjc3N3bnpwcWhiZm93Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY1Mzk1MzEsImV4cCI6MjA3MjExNTUzMX0.XdTpQwQuIpzRdhfqJ99Y962DPxLamgdMSaf031z5OjQ";

function App() {
    const [user, setUser] = useState(() => {
        try {
            const raw = localStorage.getItem('portal_user');
            return raw ? JSON.parse(raw) : null;
        } catch { return null; }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => { setTimeout(() => setLoading(false), 500); }, []);
    
    const handleLogin = async (credentials) => {
        const supabase = getSupabase();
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

// Placeholder components - these need to be extracted from doctor/index.html
function LoginPage({ onLogin }) {
    return <div>Login page placeholder - extract from doctor/index.html</div>;
}

function Navbar({ user, onLogout }) {
    return <div>Navbar placeholder</div>;
}

function AdminDashboard() {
    return <div>Admin Dashboard placeholder</div>;
}

function DoctorDashboard({ user }) {
    return <div>Doctor Dashboard placeholder</div>;
}

function ChemistPortal({ user }) {
    return <div>Chemist Portal placeholder</div>;
}

export default App;

