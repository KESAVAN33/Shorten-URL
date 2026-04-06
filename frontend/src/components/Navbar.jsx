import React, { useState } from 'react';
import { LogOut, Link2, User, Sun, Moon, Globe2, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme, LANGUAGES } from '../context/ThemeContext';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme, language, setLanguage } = useTheme();
    const [langOpen, setLangOpen] = useState(false);
    const dark = theme === 'dark';

    return (
        <nav className="theme-nav" style={{ padding: '0 2rem', position: 'sticky', top: 0, zIndex: 100 }}>
            <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Link2 size={16} color="#fff" />
                    </div>
                    <div>
                        <span style={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>MINIURL</span>
                        <span style={{ fontSize: '0.55rem', display: 'block', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', lineHeight: 1 }}>SMART LINKS</span>
                    </div>
                </div>

                {/* Right Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>

                    {/* User badge */}
                    {user && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', border: '1.5px solid var(--border-subtle)', borderRadius: 8, background: 'var(--bg-card)' }} className="hidden md:flex">
                            <User size={13} color="var(--text-muted)" />
                            <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.04em' }}>{user?.email}</span>
                        </div>
                    )}

                    {/* Language Picker */}
                    <div style={{ position: 'relative' }}>
                        <button onClick={() => setLangOpen(!langOpen)}
                            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 10px', border: '1.5px solid var(--border-subtle)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer' }}>
                            <Globe2 size={13} />
                            {LANGUAGES[language].flag}
                            <ChevronDown size={11} />
                        </button>
                        <AnimatePresence>
                            {langOpen && (
                                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                                    style={{ position: 'absolute', right: 0, top: '110%', background: 'var(--bg-card)', border: '1.5px solid var(--border-subtle)', borderRadius: 10, overflow: 'hidden', boxShadow: 'var(--shadow)', zIndex: 200, minWidth: 140 }}>
                                    {Object.values(LANGUAGES).map(lang => (
                                        <button key={lang.code} onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                                            style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '9px 14px', background: language === lang.code ? 'var(--bg-card-hover)' : 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
                                            {lang.flag} {lang.label === 'EN' ? 'English' : lang.label === 'HI' ? 'हिन्दी' : 'Español'}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Theme Toggle */}
                    <button onClick={toggleTheme}
                        style={{ width: 34, height: 34, borderRadius: 8, border: '1.5px solid var(--border-subtle)', background: 'var(--bg-card)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s' }}>
                        {dark ? <Sun size={15} /> : <Moon size={15} />}
                    </button>

                    {/* Logout */}
                    <button onClick={logout}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', border: '1.5px solid var(--border-subtle)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase', transition: 'all 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                        Exit <LogOut size={13} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
