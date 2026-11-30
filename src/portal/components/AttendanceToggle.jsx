import React from 'react';

function AttendanceToggle({ doctor, onToggle }) {
    return (
        <div className="flex items-center space-x-2">
            <span className={`text-xs font-medium ${doctor.is_available_now ? 'text-emerald-600' : 'text-slate-500'}`}>
                {doctor.is_available_now ? 'Available' : 'Unavailable'}
            </span>
            <label htmlFor={`toggle-${doctor.id}`} className="flex items-center cursor-pointer">
                <div className="relative">
                    <input
                        type="checkbox"
                        id={`toggle-${doctor.id}`}
                        className="sr-only toggle-checkbox"
                        checked={doctor.is_available_now}
                        onChange={(e) => onToggle(doctor.id, e.target.checked)}
                    />
                    <div className="block bg-slate-300 w-12 h-6 rounded-full toggle-label transition"></div>
                    <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition toggle-circle"></div>
                </div>
            </label>
        </div>
    );
}

export { AttendanceToggle };
