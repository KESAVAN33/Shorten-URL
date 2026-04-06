import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
    Link2, BarChart2, QrCode, Zap, Shield, Globe, Server,
    ChevronRight, Check, Sun, Moon, Globe2, Menu, X,
    Sparkles, TrendingUp, Users, MousePointerClick, ArrowRight,
    Lock, Cpu, Gauge, Wifi
} from 'lucide-react';
import { useTheme, LANGUAGES } from '../context/ThemeContext';

/* ── Animated Counter ── */
const Counter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const duration = 1800;
        const step = (end / duration) * 16;
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [inView, end]);
    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ── Section Wrapper ── */
const Section = ({ children, className = '', id = '' }) => (
    <motion.section
        id={id}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </motion.section>
);

export default function Landing() {
    const navigate = useNavigate();
    const { theme, toggleTheme, language, setLanguage, t, LANGUAGES } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const [activePlan, setActivePlan] = useState('pro');
    const dark = theme === 'dark';

    const isDark = dark;

    /* ── Feature cards ── */
    const features = [
        { icon: <Server size={22} />, color: '#6366f1', bg: 'rgba(99,102,241,0.12)', title: t.platform.f1t, desc: t.platform.f1d, sub: t.platform.f1s },
        { icon: <Gauge size={22} />, color: '#22c55e', bg: 'rgba(34,197,94,0.12)', title: t.platform.f2t, desc: t.platform.f2d, sub: t.platform.f2s },
        { icon: <Shield size={22} />, color: '#a855f7', bg: 'rgba(168,85,247,0.12)', title: t.platform.f3t, desc: t.platform.f3d, sub: t.platform.f3s },
        { icon: <BarChart2 size={22} />, color: '#f97316', bg: 'rgba(249,115,22,0.12)', title: t.platform.f4t, desc: t.platform.f4d, sub: t.platform.f4s },
        { icon: <Globe size={22} />, color: '#06b6d4', bg: 'rgba(6,182,212,0.12)', title: 'Global CDN', desc: 'Global distribution network for maximum speed anywhere in the world.', sub: 'Worldwide coverage' },
        { icon: <Zap size={22} />, color: '#eab308', bg: 'rgba(234,179,8,0.12)', title: 'Robust API', desc: 'Serverless technology, secure & with superior performance, 24/7 availability.', sub: '99.9% SLA' },
    ];

    /* ── Solution cards ── */
    const solutions = [
        { gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', icon: <Link2 size={28} />, title: t.solutions.s1t, desc: t.solutions.s1d, features: t.solutions.s1f },
        { gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)', icon: <BarChart2 size={28} />, title: t.solutions.s2t, desc: t.solutions.s2d, features: t.solutions.s2f },
        { gradient: 'linear-gradient(135deg, #f97316, #f59e0b)', icon: <QrCode size={28} />, title: t.solutions.s3t, desc: t.solutions.s3d, features: t.solutions.s3f },
    ];

    /* ── Pricing plans ── */
    const plans = [
        { id: 'free', name: t.plans.free, price: '0', period: t.plans.forever, highlight: false, features: ['100 links', '50 QR Codes', 'Unlimited clicks', 'Basic analytics'], missing: ['Custom domains', 'Campaigns', 'Priority support'] },
        { id: 'basic', name: t.plans.basic, price: '9', period: t.plans.month, highlight: false, features: ['1,000 links', '500 QR Codes', 'Unlimited clicks', 'Advanced analytics'], missing: ['Custom domains', 'Campaigns'] },
        { id: 'pro', name: t.plans.pro, price: '29', period: t.plans.month, highlight: true, features: ['5,000 links', '2,500 QR Codes', 'Unlimited clicks', '5 custom domains', '50 campaigns', 'Advanced analytics', 'Priority support'], missing: [] },
        { id: 'premium', name: t.plans.premium, price: '79', period: t.plans.month, highlight: false, features: ['15,000 links', '7,500 QR Codes', 'Unlimited clicks', '15 custom domains', '150 campaigns', 'Advanced analytics', 'Priority support'], missing: [] },
    ];

    const navLinks = [
        { label: t.nav.platform, href: '#platform' },
        { label: t.nav.solutions, href: '#solutions' },
        { label: t.nav.plans, href: '#plans' },
        { label: t.nav.terms, href: '#' },
    ];

    return (
        <div style={{ backgroundColor: 'var(--bg)', color: 'var(--text-primary)', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>

            {/* ═══════════════ NAVBAR ═══════════════ */}
            <nav className="theme-nav" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '0 2rem' }}>
                <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

                    {/* Logo */}
                    <div onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Link2 size={18} color="#fff" />
                        </div>
                        <div>
                            <span style={{ fontWeight: 900, fontSize: '1.1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>MINIURL</span>
                            <span style={{ fontSize: '0.6rem', display: 'block', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', lineHeight: 1 }}>SMART LINKS</span>
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="hidden lg:flex">
                        {navLinks.map(link => (
                            <a key={link.label} href={link.href}
                                style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                            >{link.label}</a>
                        ))}
                    </div>

                    {/* Right Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {/* Language Picker */}
                        <div style={{ position: 'relative' }}>
                            <button onClick={() => setLangOpen(!langOpen)}
                                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', border: '1.5px solid var(--border-subtle)', borderRadius: 8, background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.05em' }}>
                                <Globe2 size={14} />
                                {LANGUAGES[language].flag} {LANGUAGES[language].label}
                            </button>
                            <AnimatePresence>
                                {langOpen && (
                                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                                        style={{ position: 'absolute', right: 0, top: '110%', background: 'var(--bg-card)', border: '1.5px solid var(--border-subtle)', borderRadius: 10, overflow: 'hidden', boxShadow: 'var(--shadow)', zIndex: 200, minWidth: 120 }}>
                                        {Object.values(LANGUAGES).map(lang => (
                                            <button key={lang.code} onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                                                style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '10px 14px', background: language === lang.code ? 'var(--bg-card-hover)' : 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>
                                                {lang.flag} {lang.label} — {lang.label === 'EN' ? 'English' : lang.label === 'HI' ? 'हिन्दी' : 'Español'}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme}
                            style={{ width: 36, height: 36, borderRadius: 8, border: '1.5px solid var(--border-subtle)', background: 'var(--bg-card)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s' }}>
                            {dark ? <Sun size={16} /> : <Moon size={16} />}
                        </button>

                        <button onClick={() => navigate('/auth')}
                            style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px' }}>
                            {t.nav.signIn}
                        </button>
                        <button onClick={() => navigate('/auth')}
                            style={{ padding: '8px 20px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.02em', boxShadow: '0 4px 14px rgba(99,102,241,0.4)' }}>
                            {t.nav.startFree}
                        </button>

                        {/* Mobile menu */}
                        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden"
                            style={{ width: 36, height: 36, borderRadius: 8, border: '1.5px solid var(--border-subtle)', background: 'var(--bg-card)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)' }}>
                            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            style={{ borderTop: '1px solid var(--border-subtle)', overflow: 'hidden', background: 'var(--bg-card)' }}>
                            <div style={{ padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {navLinks.map(link => (
                                    <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                                        style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>{link.label}</a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ═══════════════ HERO ═══════════════ */}
            <div className="hero-gradient" style={{ padding: '6rem 2rem 5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                {/* Decorative blur orbs */}
                <div style={{ position: 'absolute', top: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: '20%', right: '5%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />

                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ position: 'relative', zIndex: 1, maxWidth: 780, margin: '0 auto' }}>
                    {/* Badge */}
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 100, border: '1px solid var(--border-subtle)', background: 'var(--badge-bg)', marginBottom: '2rem' }}>
                        <Sparkles size={13} color="#6366f1" />
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--badge-text)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t.hero.badge}</span>
                    </div>

                    {/* Title */}
                    <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
                        <span style={{ color: 'var(--text-primary)' }}>{t.hero.title1}</span>{' '}
                        <span style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            {t.hero.title2}
                        </span>
                    </h1>

                    <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)', color: 'var(--text-secondary)', maxWidth: 580, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                        {t.hero.sub}
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
                        <button onClick={() => navigate('/auth')}
                            style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 12, fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 24px rgba(99,102,241,0.4)', letterSpacing: '0.02em', display: 'flex', alignItems: 'center', gap: 8 }}>
                            {t.hero.cta} <ArrowRight size={18} />
                        </button>
                        <button onClick={() => document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth' })}
                            style={{ padding: '14px 28px', background: 'var(--bg-card)', color: 'var(--text-primary)', border: '2px solid var(--border-subtle)', borderRadius: 12, fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', letterSpacing: '0.02em' }}>
                            Learn More
                        </button>
                    </div>

                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{t.hero.ctaSub}</p>
                </motion.div>
            </div>

            {/* ═══════════════ STATS ═══════════════ */}
            <Section style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
                    {[
                        { value: 10, suffix: 'M+', label: t.stats.links, sub: t.stats.sub, color: '#6366f1', icon: <Link2 size={20} /> },
                        { value: 100, suffix: 'M+', label: t.stats.clicks, sub: t.stats.sub2, color: '#22c55e', icon: <MousePointerClick size={20} /> },
                        { value: 50, suffix: 'K+', label: t.stats.users, sub: t.stats.sub3, color: '#a855f7', icon: <Users size={20} /> },
                    ].map((s, i) => (
                        <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                                    {s.icon}
                                </div>
                            </div>
                            <div style={{ fontSize: '2.8rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                                <Counter end={s.value} suffix={s.suffix} />
                            </div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 8 }}>{s.label}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>{s.sub}</div>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* ═══════════════ PLATFORM ═══════════════ */}
            <Section id="platform" style={{ padding: '6rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 100, background: 'rgba(99,102,241,0.1)', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6366f1', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Platform</span>
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '1rem', color: 'var(--text-primary)' }}>{t.platform.title}</h2>
                        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>{t.platform.desc}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
                        {features.map((f, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                                className="theme-card" style={{ padding: '1.75rem', borderRadius: 16, cursor: 'default' }}>
                                <div style={{ width: 48, height: 48, borderRadius: 12, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: f.color, marginBottom: '1rem' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{f.title}</h3>
                                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>{f.desc}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: f.color }} />
                                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: f.color, letterSpacing: '0.05em' }}>{f.sub}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* ═══════════════ SOLUTIONS ═══════════════ */}
            <Section id="solutions" style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 100, background: 'rgba(168,85,247,0.1)', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#a855f7', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Solutions</span>
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '1rem', color: 'var(--text-primary)' }}>{t.solutions.title}</h2>
                        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>{t.solutions.desc}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {solutions.map((sol, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                                className="theme-card" style={{ borderRadius: 20, overflow: 'hidden' }}>
                                {/* Gradient header */}
                                <div style={{ padding: '2rem', background: sol.gradient, color: '#fff' }}>
                                    <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                                        {sol.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem', letterSpacing: '-0.01em' }}>{sol.title}</h3>
                                    <p style={{ fontSize: '0.82rem', opacity: 0.85, lineHeight: 1.6 }}>{sol.desc}</p>
                                </div>
                                {/* Features */}
                                <div style={{ padding: '1.5rem' }}>
                                    {sol.features.map((f, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: j < sol.features.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                                            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(99,102,241,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                <Check size={12} color="#6366f1" strokeWidth={3} />
                                            </div>
                                            <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* ═══════════════ PLANS ═══════════════ */}
            <Section id="plans" style={{ padding: '6rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 100, background: 'rgba(34,197,94,0.1)', marginBottom: '1rem' }}>
                            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#22c55e', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Pricing</span>
                        </div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '1rem', color: 'var(--text-primary)' }}>{t.plans.title}</h2>
                        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>{t.plans.desc}</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
                        {plans.map((plan, i) => (
                            <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                onClick={() => setActivePlan(plan.id)}
                                style={{
                                    borderRadius: 20, padding: '1.75rem', cursor: 'pointer', position: 'relative', transition: 'all 0.3s',
                                    background: plan.highlight ? 'linear-gradient(145deg, #6366f1, #8b5cf6)' : 'var(--bg-card)',
                                    border: plan.highlight ? 'none' : `1.5px solid ${activePlan === plan.id ? '#6366f1' : 'var(--border-subtle)'}`,
                                    color: plan.highlight ? '#fff' : 'var(--text-primary)',
                                    boxShadow: plan.highlight ? '0 12px 40px rgba(99,102,241,0.3)' : activePlan === plan.id ? '0 0 0 2px #6366f1' : 'none',
                                    transform: plan.highlight ? 'scale(1.03)' : 'scale(1)',
                                }}>
                                {plan.highlight && (
                                    <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#fbbf24', color: '#000', fontSize: '0.65rem', fontWeight: 800, padding: '4px 14px', borderRadius: 100, whiteSpace: 'nowrap', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                                        {t.plans.popular}
                                    </div>
                                )}
                                <div style={{ marginBottom: '1.25rem' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: plan.highlight ? 0.8 : 1, color: plan.highlight ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)', marginBottom: '0.5rem' }}>{plan.name}</div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                        <span style={{ fontSize: '0.9rem', fontWeight: 600, opacity: 0.7 }}>$</span>
                                        <span style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1 }}>{plan.price}</span>
                                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{plan.period}</span>
                                    </div>
                                </div>
                                <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    {plan.features.map((f, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
                                            <Check size={14} strokeWidth={3} style={{ color: plan.highlight ? '#fff' : '#6366f1', flexShrink: 0 }} />
                                            <span style={{ opacity: 0.9 }}>{f}</span>
                                        </div>
                                    ))}
                                    {plan.missing.map((f, j) => (
                                        <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', opacity: 0.35 }}>
                                            <X size={14} strokeWidth={3} style={{ flexShrink: 0 }} />
                                            <span>{f}</span>
                                        </div>
                                    ))}
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); navigate('/auth'); }}
                                    style={{
                                        width: '100%', padding: '12px', borderRadius: 10, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', cursor: 'pointer', border: 'none',
                                        background: plan.highlight ? 'rgba(255,255,255,0.2)' : 'var(--bg-secondary)',
                                        color: plan.highlight ? '#fff' : 'var(--text-primary)',
                                        backdropFilter: 'blur(10px)',
                                        transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={e => e.target.style.background = plan.highlight ? 'rgba(255,255,255,0.3)' : 'var(--bg-card-hover)'}
                                    onMouseLeave={e => e.target.style.background = plan.highlight ? 'rgba(255,255,255,0.2)' : 'var(--bg-secondary)'}>
                                    {plan.id === 'free' ? t.plans.ctaFree : t.plans.ctaPaid}
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    <p style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.plans.note}</p>
                </div>
            </Section>

            {/* ═══════════════ FOOTER ═══════════════ */}
            <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-subtle)', padding: '4rem 2rem 2rem' }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
                        {/* Brand */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
                                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Link2 size={15} color="#fff" />
                                </div>
                                <span style={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>MINIURL</span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{t.footer.tagline}</p>
                            {/* Security badges */}
                            <div style={{ display: 'flex', gap: 8, marginTop: '1.25rem', flexWrap: 'wrap' }}>
                                {['🔒 SSL', '🛡️ ISO 27001', '✓ PCI-DSS'].map(b => (
                                    <span key={b} style={{ fontSize: '0.65rem', fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: 'var(--badge-bg)', color: 'var(--badge-text)', border: '1px solid var(--border-subtle)' }}>{b}</span>
                                ))}
                            </div>
                        </div>

                        {/* Features */}
                        <div>
                            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1rem' }}>{t.footer.features}</h4>
                            {['Link Shortener', 'QR Code Generator', 'Advanced Analytics', 'Custom Domains', 'Campaign Management'].map(f => (
                                <div key={f} style={{ marginBottom: '0.6rem' }}>
                                    <a href="#" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textDecoration: 'none' }}
                                        onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                                        onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>{f}</a>
                                </div>
                            ))}
                        </div>

                        {/* Security */}
                        <div>
                            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1rem' }}>{t.footer.security}</h4>
                            {['🔍 Google Safe Browsing', '🦠 Virus Total Protection', '🛡️ Norton Safe Web', '🔒 SSL Encryption'].map(f => (
                                <div key={f} style={{ marginBottom: '0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{f}</div>
                            ))}
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '1rem' }}>{t.footer.contact}</h4>
                            {['Terms of Use', 'Privacy Policy', 'Cookie Policy'].map(f => (
                                <div key={f} style={{ marginBottom: '0.6rem' }}>
                                    <a href="#" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textDecoration: 'none' }}>{f}</a>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', textAlign: 'center' }}>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.footer.rights}</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
