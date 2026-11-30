import React from 'react';

function StatCard({ icon, color, title, value, loading }) {
    const colors = {
        emerald: 'text-emerald-500 bg-emerald-100',
        amber: 'text-amber-500 bg-amber-100',
        sky: 'text-sky-500 bg-sky-100',
    };
    return (
         <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4">
            <i className={`fas ${icon} text-3xl p-3 rounded-full ${colors[color]}`}></i>
            <div>
                <p className="text-slate-500 text-sm">{title}</p>
                {loading ? <div className="w-10 h-6 bg-slate-200 rounded-md mt-1 animate-pulse"></div> : <p className="text-2xl font-bold text-slate-800">{value}</p> }
            </div>
        </div>
    );
}

export { StatCard };
