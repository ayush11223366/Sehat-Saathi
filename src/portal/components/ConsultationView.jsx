import React, { useEffect, useRef, useState } from 'react';
import { clientConfig } from '../../shared/config/env.js';

function ConsultationView({ appointment, onBack, onFinalize, doctorName }) {
    const jitsiContainerRef = useRef(null);
    const jitsiApiRef = useRef(null);

    useEffect(() => {
        if (jitsiContainerRef.current && !jitsiApiRef.current) {
            const domain = clientConfig.jitsiDomain;
            const options = {
                roomName: appointment.google_meet_link,
                width: '100%',
                height: '100%',
                parentNode: jitsiContainerRef.current,
                configOverwrite: { prejoinPageEnabled: false },
                interfaceConfigOverwrite: { TOOLBAR_BUTTONS: ['microphone', 'camera', 'hangup'] },
                userInfo: { displayName: doctorName }
            };
            jitsiApiRef.current = new JitsiMeetExternalAPI(domain, options);
        }

        return () => {
            if (jitsiApiRef.current) {
                jitsiApiRef.current.dispose();
                jitsiApiRef.current = null;
            }
        };
    }, [appointment.google_meet_link, doctorName]);
    
    const [prescriptionImage, setPrescriptionImage] = useState(null);
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setPrescriptionImage(e.target.files[0]);
        }
    };
    
    const handleFinalizeClick = async () => {
        setLoading(true);
        await onFinalize(appointment, notes, prescriptionImage);
        setLoading(false);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg fade-in">
            <button onClick={onBack} className="mb-6 text-emerald-600 hover:text-emerald-800 font-semibold flex items-center space-x-2 transition"> <i className="fas fa-arrow-left"></i> <span>Back to Queue</span></button>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Consultation: <span className="font-medium">{appointment.patients?.name}</span></h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-slate-50 p-6 rounded-lg border border-slate-200">
                    <h3 className="font-bold text-xl mb-4 text-slate-700">Patient History</h3>
                    <div className="space-y-3 text-sm">
                        <p><strong className="text-slate-600">Condition:</strong> Fever, Cough</p>
                        <p><strong className="text-slate-600">Last Visit:</strong> 3 months ago</p>
                        <p><strong className="text-slate-600">Allergies:</strong> None reported</p>
                    </div>
                </div>

                <div ref={jitsiContainerRef} className="lg:col-span-2 bg-slate-900 text-white flex flex-col items-center justify-center p-6 rounded-lg min-h-[400px] shadow-inner">
                </div>

                <div className="lg:col-span-3 bg-slate-50 p-6 rounded-lg border border-slate-200 mt-4">
                     <h3 className="font-bold text-xl mb-4 text-slate-700">Prescription Pad</h3>
                     <div className="space-y-4">
                        <textarea 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition" 
                            rows="4" 
                            placeholder="Write consultation notes here..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        ></textarea>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Upload Prescription Photo (Optional)</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <i className="fas fa-camera text-4xl text-slate-400"></i>
                                    <div className="flex text-sm text-slate-600">
                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500">
                                            <span>Take a picture</span>
                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" capture="environment" onChange={handleImageChange} />
                                        </label>
                                        <p className="pl-1">or upload a file</p>
                                    </div>
                                    <p className="text-xs text-slate-500">JPG, PNG, PDF up to 10MB</p>
                                </div>
                            </div>
                            {prescriptionImage && <div className="mt-4"><p className="text-sm font-medium text-slate-700">Image Preview:</p><img src={URL.createObjectURL(prescriptionImage)} alt="Prescription preview" className="mt-2 rounded-lg max-h-40"/></div>}
                         </div>
                        
                        <button 
                          onClick={handleFinalizeClick} 
                          disabled={loading}
                          className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition duration-300 flex items-center justify-center space-x-2 disabled:opacity-50">
                            {loading ? <div className="spinner !w-5 !h-5 !border-2 mr-2"></div> : <i className="fas fa-paper-plane"></i>}
                            <span>Finalize & Send Prescription</span>
                        </button>
                     </div>
                </div>
            </div>
        </div>
    );
}

export { ConsultationView };
