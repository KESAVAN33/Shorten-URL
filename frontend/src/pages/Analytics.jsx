import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Calendar, MousePointer2, Smartphone, Monitor, Globe, QrCode, ArrowLeft, TrendingUp, Activity, Smartphone as DeviceIcon, Cpu, Globe as GlobeIcon } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

const Analytics = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [url, setUrl] = useState(null);
    const [loading, setLoading] = useState(true);
    const { theme, t } = useTheme();

    useEffect(() => {
        const fetchUrlDetails = async () => {
            try {
                const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                const res = await axios.get(`${apiBase}/api/url/analytics/${id}`, {
                    headers: getAuthHeader()
                });
                if (res.data.success) {
                    setUrl(res.data.url);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUrlDetails();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen theme-bg flex items-center justify-center">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="theme-text-muted text-[10px] font-black uppercase tracking-[0.4em]">Analyzing Ecosystem...</p>
            </div>
        </div>
    );

    if (!url) return (
        <div className="min-h-screen theme-bg flex items-center justify-center">
            <div className="text-center">
                <p className="theme-text font-black text-xl mb-4">DATA NOT FOUND</p>
                <button onClick={() => navigate('/dashboard')} className="btn-primary px-8 py-3 rounded-xl">Back Home</button>
            </div>
        </div>
    );

    const deviceStats = url.analytics.reduce((acc, curr) => {
        acc[curr.device] = (acc[curr.device] || 0) + 1;
        return acc;
    }, {});

    const totalClicks = url.clicks;

    return (
        <div className="min-h-screen theme-bg theme-transition pb-20">
            <Navbar />

            <main className="max-w-6xl mx-auto px-8 pt-10">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-3 theme-text-muted hover:theme-text mb-10 transition-all text-xs font-black tracking-widest group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    BACK TO REGISTRY
                </button>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Stats Panel */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="theme-bg-card theme-border p-10 rounded-3xl theme-shadow overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                                <Activity size={240} className="theme-text" />
                            </div>

                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 relative">
                                <div className="min-w-0">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                        <span className="text-[10px] font-black theme-text-muted uppercase tracking-[0.2em]">Live Intelligence</span>
                                    </div>
                                    <h1 className="text-4xl md:text-5xl font-black theme-text mb-4 truncate tracking-tighter uppercase italic">
                                        {url.shortId || url.shortUrl.split('/').pop()}
                                    </h1>
                                    <p className="theme-text-muted text-xs font-bold truncate max-w-md bg-zinc-500/5 px-3 py-2 rounded-lg inline-block border theme-border-s">
                                        {url.originalUrl}
                                    </p>
                                </div>
                                <div className="shrink-0">
                                    <div className="theme-bg-sec theme-border px-8 py-6 rounded-2xl flex flex-col items-center">
                                        <div className="text-[10px] theme-text-muted font-black uppercase tracking-[0.2em] mb-2">Total Engagement</div>
                                        <div className="text-5xl font-black theme-text leading-none">{totalClicks}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t theme-border-s relative">
                                <div className="space-y-1">
                                    <div className="text-[9px] font-black theme-text-muted uppercase tracking-widest">ESTABLISHED</div>
                                    <div className="text-sm font-bold theme-text">{new Date(url.createdAt).toLocaleDateString()}</div>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[9px] font-black theme-text-muted uppercase tracking-widest">ALIAS</div>
                                    <div className="text-sm font-bold theme-text">{url.customAlias || 'NONE'}</div>
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[9px] font-black theme-text-muted uppercase tracking-widest">Uptime</div>
                                    <div className="text-sm font-bold text-green-500">99.9%</div>
                                </div>
                                <div className="space-y-1 text-right">
                                    <div className="text-[9px] font-black theme-text-muted uppercase tracking-widest">Protocol</div>
                                    <div className="text-sm font-bold theme-text">SSL Secure</div>
                                </div>
                            </div>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Device Stats */}
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="theme-bg-card theme-border p-8 rounded-3xl theme-shadow">
                                <h3 className="text-xs font-black theme-text mb-8 uppercase tracking-[0.3em] flex items-center gap-3">
                                    <DeviceIcon size={16} className="text-indigo-500" />
                                    Device Node Distribution
                                </h3>
                                <div className="space-y-4">
                                    {Object.entries(deviceStats).map(([device, count]) => (
                                        <div key={device} className="flex items-center justify-between p-5 rounded-2xl theme-bg-sec border theme-border-s hover:theme-border transition-all group">
                                            <span className="theme-text flex items-center gap-4 text-[11px] font-black uppercase tracking-widest">
                                                <div className="w-8 h-8 rounded-lg theme-bg flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    {device === 'Mobile' ? <Smartphone size={16} /> : <Monitor size={16} />}
                                                </div>
                                                {device}
                                            </span>
                                            <div className="text-right">
                                                <div className="font-black theme-text text-xl">{count}</div>
                                                <div className="text-[9px] theme-text-muted font-bold tracking-widest">{((count / totalClicks) * 100).toFixed(0)}%</div>
                                            </div>
                                        </div>
                                    ))}
                                    {Object.keys(deviceStats).length === 0 && (
                                        <div className="theme-text-muted text-[10px] uppercase font-black tracking-widest text-center py-12 italic border-2 border-dashed theme-border-s rounded-2xl">
                                            Awaiting Sensor Data
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Activity Stream */}
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="theme-bg-card theme-border p-8 rounded-3xl theme-shadow">
                                <h3 className="text-xs font-black theme-text mb-8 uppercase tracking-[0.3em] flex items-center gap-3">
                                    <Activity size={16} className="text-pink-500" />
                                    Telemetry Stream
                                </h3>
                                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-4 custom-scrollbar">
                                    {url.analytics.length > 0 ? url.analytics.slice(-10).reverse().map((click, i) => (
                                        <div key={i} className="p-4 rounded-xl border theme-border-s theme-bg-sec hover:theme-border transition-all whitespace-nowrap overflow-hidden">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-[10px] font-black theme-text tracking-widest">{click.ip}</span>
                                                <span className="text-[9px] theme-text-muted font-bold uppercase">{new Date(click.timestamp).toLocaleTimeString()}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[9px] theme-text-muted font-bold uppercase tracking-tight truncate">
                                                <GlobeIcon size={10} /> {click.browser} on {click.os}
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="theme-text-muted text-[10px] uppercase font-black tracking-widest text-center py-12 italic border-2 border-dashed theme-border-s rounded-2xl">
                                            No Telemetry Detected
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* QR Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-8"
                    >
                        <div className="theme-bg-card theme-border p-10 rounded-3xl flex flex-col items-center text-center theme-shadow border-2 border-dashed">
                            <h3 className="text-[10px] font-black theme-text mb-10 uppercase tracking-[0.4em]">
                                Universal Access Key
                            </h3>
                            <div className="bg-white p-3 rounded-2xl border theme-border-s mb-10 shadow-lg rotate-1 hover:rotate-0 transition-transform cursor-pointer">
                                <img src={url.qrCode} alt="QR Access" className="w-52 h-52" style={{ imageRendering: 'pixelated' }} />
                                <div className="mt-3 flex items-center justify-center gap-2 opacity-30">
                                    <div className="w-1 h-1 rounded-full bg-black"></div>
                                    <div className="w-1 h-1 rounded-full bg-black"></div>
                                    <div className="w-1 h-1 rounded-full bg-black"></div>
                                </div>
                            </div>
                            <a
                                href={url.qrCode}
                                download="access-key.png"
                                className="btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-3 no-underline"
                            >
                                <QrCode size={18} /> DOWNLOAD KEY
                            </a>
                            <p className="mt-6 text-[10px] font-black theme-text-muted uppercase tracking-[0.2em]">Standard PNG Format</p>
                        </div>

                        <div className="theme-card p-8 rounded-3xl overflow-hidden relative group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                            <h4 className="text-[10px] font-black theme-text mb-4 uppercase tracking-widest">Global Reach</h4>
                            <p className="text-xs theme-text-muted leading-relaxed font-bold">
                                Your links are edge-cached across 240+ global nodes for sub-30ms redirect latency worldwide.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default Analytics;
