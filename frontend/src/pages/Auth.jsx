import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, AlertCircle, ArrowRight, UserPlus, LogIn, ShieldCheck, Sparkles, Languages, Sun, Moon, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import FloatingShapes from '../components/FloatingShapes';
import { useTheme } from '../context/ThemeContext';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, signup } = useAuth();
    const navigate = useNavigate();
    const { theme, toggleTheme, language, setLanguage, t, LANGUAGES } = useTheme();

    const [fieldErrors, setFieldErrors] = useState({ email: false, password: false });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Custom Validation Logic
        const errors = {
            email: !email,
            password: !password
        };
        setFieldErrors(errors);

        if (errors.email || errors.password) {
            return;
        }

        setLoading(true);

        try {
            const result = isLogin
                ? await login(email, password)
                : await signup(email, password);

            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.message || 'Authentication failed');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen theme-bg theme-transition flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background enhancement */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--border) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            </div>

            <FloatingShapes />

            {/* Top Toolbar */}
            <div className="absolute top-8 right-8 flex gap-4 z-20">
                <div className="flex bg-zinc-500/10 backdrop-blur-md p-1 rounded-xl border theme-border-s">
                    {Object.values(LANGUAGES).map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => setLanguage(lang.code)}
                            className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm transition-all ${language === lang.code ? 'bg-white theme-shadow text-black font-bold' : 'theme-text-muted hover:theme-text'}`}
                        >
                            {lang.label}
                        </button>
                    ))}
                </div>
                <button
                    onClick={toggleTheme}
                    className="w-12 h-12 rounded-xl bg-zinc-500/10 backdrop-blur-md border theme-border-s flex items-center justify-center theme-text hover:scale-105 transition-all"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[440px] theme-bg-card theme-border p-12 rounded-[32px] theme-shadow relative z-10"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20"
                    >
                        {isLogin ? <LogIn size={32} color="white" /> : <UserPlus size={32} color="white" />}
                    </motion.div>

                    <h1 className="text-3xl font-black theme-text mb-3 tracking-tighter uppercase italic">
                        {isLogin ? t.nav.signIn : t.nav.startFree}
                    </h1>
                    <p className="theme-text-muted font-bold text-xs tracking-widest uppercase opacity-60">
                        {isLogin ? 'Access your engine' : 'Initialize global account'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-black theme-text-muted">Identity Endpoint</label>
                            <AnimatePresence>
                                {fieldErrors.email && (
                                    <motion.span
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="text-[9px] font-black text-red-500 uppercase tracking-widest"
                                    >
                                        Required
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="relative group">
                            <Mail className={`absolute left-4 top-4.5 w-5 h-5 transition-colors ${fieldErrors.email ? 'text-red-500' : 'theme-text-muted group-focus-within:theme-text'}`} />
                            <motion.input
                                animate={fieldErrors.email ? { x: [-2, 2, -2, 2, 0], borderColor: '#ef4444' } : {}}
                                transition={{ duration: 0.4 }}
                                type="email"
                                placeholder="name@domain.com"
                                className={`theme-input w-full pl-12 pr-6 py-4 rounded-2xl text-sm border-2 transition-all ${fieldErrors.email ? 'border-red-500' : 'theme-border-s focus:theme-border'}`}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if (e.target.value) setFieldErrors(prev => ({ ...prev, email: false }));
                                }}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-black theme-text-muted">Security Cipher</label>
                            <AnimatePresence>
                                {fieldErrors.password && (
                                    <motion.span
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="text-[9px] font-black text-red-500 uppercase tracking-widest"
                                    >
                                        Required
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                        <div className="relative group">
                            <Lock className={`absolute left-4 top-4.5 w-5 h-5 transition-colors ${fieldErrors.password ? 'text-red-500' : 'theme-text-muted group-focus-within:theme-text'}`} />
                            <motion.input
                                animate={fieldErrors.password ? { x: [-2, 2, -2, 2, 0], borderColor: '#ef4444' } : {}}
                                transition={{ duration: 0.4 }}
                                type="password"
                                placeholder="••••••••"
                                className={`theme-input w-full pl-12 pr-6 py-4 rounded-2xl text-sm border-2 transition-all ${fieldErrors.password ? 'border-red-500' : 'theme-border-s focus:theme-border'}`}
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (e.target.value) setFieldErrors(prev => ({ ...prev, password: false }));
                                }}
                            />
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl flex items-center gap-3 text-[10px] font-black uppercase tracking-widest"
                            >
                                <AlertCircle size={14} className="shrink-0" />
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full py-5 rounded-2xl mt-4 flex items-center justify-center gap-3 group"
                    >
                        {loading ? 'Initializing...' : (isLogin ? t.nav.signIn : t.nav.startFree)}
                        {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>


                <div className="mt-10 pt-8 border-t theme-border-s text-center">
                    <button
                        onClick={() => { setIsLogin(!isLogin); setError(''); }}
                        className="text-[10px] uppercase tracking-[0.2em] font-black theme-text-muted hover:theme-text transition-all flex items-center gap-2 mx-auto group"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform"></div>
                        {isLogin ? 'Request New Access' : 'Return to Login Node'}
                    </button>
                </div>

                {/* Trust Section */}
                <div className="mt-12 flex justify-center items-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-all">
                    <ShieldCheck size={20} className="theme-text" />
                    <Sparkles size={20} className="theme-text" />
                    <Globe size={20} className="theme-text" />
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
