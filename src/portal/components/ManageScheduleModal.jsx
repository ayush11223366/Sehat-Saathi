import React, { useEffect, useState } from 'react';
import { supabase } from '../../shared/services/supabase.js';

function ManageScheduleModal({ doctor, onClose }) {
    const [schedules, setSchedules] = useState({});
    const [loading, setLoading] = useState(true);
    
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    useEffect(() => {
        const fetchSchedule = async () => {
            const { data, error } = await supabase.from('schedules').select('*').eq('doctor_id', doctor.id);
            if (!error) {
                const scheduleMap = data.reduce((acc, curr) => {
                    acc[curr.day_of_week] = { start_time: curr.start_time, end_time: curr.end_time };
                    return acc;
                }, {});
                setSchedules(scheduleMap);
            }
            setLoading(false);
        };
        fetchSchedule();
    }, [doctor.id]);

    const handleTimeChange = (day, type, value) => {
        setSchedules(prev => ({
            ...prev,
            [day]: { ...prev[day], [type]: value }
        }));
    };

    const handleSave = async () => {
        setLoading(true);
        await supabase.from('schedules').delete().eq('doctor_id', doctor.id);

        const newScheduleRecords = Object.entries(schedules).map(([day, times]) => {
            if (times.start_time && times.end_time) {
                return {
                    doctor_id: doctor.id,
                    day_of_week: parseInt(day),
                    start_time: times.start_time,
                    end_time: times.end_time
                };
            }
            return null;
        }).filter(Boolean);

        if (newScheduleRecords.length > 0) {
            const { error } = await supabase.from('schedules').insert(newScheduleRecords);
            if (error) {
                alert("Error saving schedule: " + error.message);
            } else {
                alert("Schedule updated successfully!");
                onClose();
            }
        } else {
            alert("Schedule cleared.");
            onClose();
        }
        setLoading(false);
    };

    return (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 modal-overlay">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 modal-content max-h-full overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-slate-800">Manage Schedule for {doctor.name}</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><i className="fas fa-times text-2xl"></i></button>
                </div>
                {loading ? <div className="spinner mx-auto"></div> : (
                    <div className="space-y-4">
                        {days.map((dayName, index) => {
                            const dayNum = index + 1; 
                            return (
                                <div key={dayNum} className="grid grid-cols-3 gap-4 items-center">
                                    <label className="font-medium text-slate-700">{dayName}</label>
                                    <input type="time" value={schedules[dayNum]?.start_time || ''} onChange={(e) => handleTimeChange(dayNum, 'start_time', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg"/>
                                    <input type="time" value={schedules[dayNum]?.end_time || ''} onChange={(e) => handleTimeChange(dayNum, 'end_time', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg"/>
                                </div>
                            )
                        })}
                    </div>
                )}
                <div className="flex justify-end pt-6 space-x-4">
                    <button type="button" onClick={onClose} className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-6 rounded-lg transition">Cancel</button>
                    <button onClick={handleSave} disabled={loading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg transition flex items-center disabled:opacity-50">
                        {loading ? <div className="spinner !w-5 !h-5 !border-2 mr-2"></div> : null}
                        Save Schedule
                    </button>
                </div>
            </div>
         </div>
    );
}

export { ManageScheduleModal };
