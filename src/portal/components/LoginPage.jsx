import React, { useState } from 'react';

function LoginPage({ onLogin }) {
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const success = await onLogin({ loginId, password });
        if (!success) {
            setError('Invalid ID or password. Please check your credentials.');
        }
        setLoading(false);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl fade-in">
                <div className="text-center">
                    <i className="fas fa-heart-pulse text-5xl text-emerald-500 mb-4"></i>
                    <h1 className="text-3xl font-bold text-slate-900">Sehat Saathi Portal</h1>
                    <p className="mt-2 text-slate-600">Welcome back! Please log in to continue.</p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg text-center" role="alert">
                        {error}
                    </div>
                )}

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Chemist/Doctor/Admin ID</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i className="fas fa-id-badge text-slate-400"></i>
                            </div>
                            <input type="text" value={loginId} onChange={(e) => setLoginId(e.target.value)} className="w-full pl-10 p-3 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition" placeholder="DRPRIYA01" required />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Password</label>
                         <div className="mt-1 relative rounded-md shadow-sm">
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"> <i className="fas fa-lock text-slate-400"></i></div>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 p-3 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition" placeholder="••••••••" required/>
                         </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition duration-300 transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:scale-100"
                    >
                        {loading ? <div className="spinner !w-6 !h-6 !border-2"></div> : 'Log In'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export { LoginPage };
