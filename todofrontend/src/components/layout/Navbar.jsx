import React, {useContext} from 'react';
import {LogOut,ClipboardList, ArrowLeft} from 'lucide-react';
import Button from "../common/Button.jsx";
import {AuthContext} from "../../context/AuthContext.jsx";

const Navbar = ({ showBack, onBack }) => {
    const { user, logout } = useContext(AuthContext);
    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-4">
                {showBack && (
                    <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
                )}
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg"><ClipboardList className="text-white" size={20} /></div>
                    <span className="font-bold text-xl tracking-tight text-slate-900">TaskFlow</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <div className="hidden sm:block text-right">
                    <p className="text-sm font-bold text-slate-800">{user?.name}</p>
                    <p className="text-xs text-slate-400 capitalize">Member</p>
                </div>
                <Button variant="ghost" onClick={logout} icon={LogOut}>Logout</Button>
            </div>
        </nav>
    );
};

export default Navbar;