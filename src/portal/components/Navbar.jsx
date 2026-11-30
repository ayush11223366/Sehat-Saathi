import React from 'react';

function Navbar({ user, onLogout }) {
     return (
        <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                        <i className="fas fa-heart-pulse text-3xl text-emerald-500"></i>
                        <span className="font-bold text-2xl text-slate-800">Sehat Saathi Portal</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="font-semibold text-slate-700">{user.name}</p>
                            <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                        </div>
                        <button
                            onClick={onLogout}
                            className="bg-slate-200 hover:bg-red-100 text-slate-600 hover:text-red-600 font-bold p-2 rounded-full w-10 h-10 flex items-center justify-center transition duration-300"
                            title="Logout"
                        >
                            <i className="fas fa-sign-out-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export { Navbar };
