import React, { useState, useContext } from 'react';
import {ClipboardList, Loader2, Mail, Lock} from 'lucide-react';
import Button from "../components/common/Button.jsx";
import {AuthContext} from "../context/AuthContext.jsx";
import apiService from "../services/apiService.js";


const LoginPage = () => {
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await apiService.login(
                formData.email,
                formData.password
            );
            login(data);
        } catch (error) {
            alert("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
                <div className="flex flex-col items-center mb-8 text-center">
                    <div className="bg-indigo-600 p-4 rounded-2xl mb-4 shadow-lg shadow-indigo-100">
                        <ClipboardList className="text-white" size={32} />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900">Sign In</h1>
                    <p className="text-slate-500 mt-1">Access your task boards</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="email" required placeholder="email@example.com"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="password" required placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
                            />
                        </div>
                    </div>
                    <Button type="submit" className="w-full py-4 text-lg" disabled={loading}>
                        {loading ? <Loader2 className="animate-spin" size={24} /> : "Login"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
