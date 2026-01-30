import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false, icon: Icon }) => {
    const variants = {
        primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100',
        secondary: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50',
        danger: 'bg-red-50 text-red-600 hover:bg-red-100',
        ghost: 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
    };

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`px-4 py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 ${variants[variant]} ${className}`}
        >
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};

export default Button;

