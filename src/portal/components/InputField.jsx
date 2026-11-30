import React from 'react';

function InputField({ name, label, value, onChange, type = 'text', placeholder = '', required = false }) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-slate-700">{label}</label>
            <input 
                type={type} 
                id={name} 
                name={name} 
                value={value} 
                onChange={onChange} 
                className="mt-1 w-full p-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition" 
                placeholder={placeholder}
                required={required}
            />
        </div>
    );
}

export { InputField };
