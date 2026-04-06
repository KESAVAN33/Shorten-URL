import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Copy, ExternalLink, QrCode, TrendingUp, ChevronRight, Wand2, Trash2, ArrowLeft, ArrowRight, X, MousePointerClick, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTheme } from '../context/ThemeContext';

import Navbar from '../components/Navbar';

const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
};

const Dashboard = () => {
    const [urls, setUrls] = useState([]);
    const [originalUrl, setOriginalUrl] = useState('');
    const [customAlias, setCustomAlias] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [qrModal, setQrModal] = useState(null); // { qrCode, shortUrl }
    const navigate = useNavigate();
    const { theme, t } = useTheme();

    const fetchUrls = async () => {
        try {
            const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await axios.get(`${apiBase}/api/url/my-urls`, {
                headers: getAuthHeader()
            });
            if (res.data.success) {
                setUrls(res.data.urls);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchUrls();
    }, []);

    const [fieldErrors, setFieldErrors] = useState({ originalUrl: false });

    const handleShorten = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        if (!originalUrl) {
            setFieldErrors({ originalUrl: true });
            return;
        }

        setLoading(true);

        try {
            const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await axios.post(`${apiBase}/api/url/shorten`, {
                originalUrl,
                customAlias: customAlias.trim() || undefined
            }, {
                headers: getAuthHeader()
            });

            if (res.data.success) {
                setUrls([res.data.url, ...urls]);
                setOriginalUrl('');
                setCustomAlias('');
                setSuccessMsg('URL shortened successfully!');
                setTimeout(() => setSuccessMsg(''), 3000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error shortening URL');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setSuccessMsg('Link copied to clipboard!');
        setTimeout(() => setSuccessMsg(''), 2000);
    };

    const handleDelete = async (urlId) => {
        try {
            const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await axios.delete(`${apiBase}/api/url/${urlId}`, {
                headers: getAuthHeader()
            });
            if (res.data.success) {
                setUrls(urls.filter(u => u._id !== urlId));
                setSuccessMsg('URL deleted.');
                setTimeout(() => setSuccessMsg(''), 2000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error deleting URL');
        }
    };

    return (
        <div className="min-h-screen theme-bg theme-transition pb-20">
            <Navbar />

            {/* QR Code Modal */}
            <AnimatePresence>
                {qrModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setQrModal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.85, opacity: 0, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className="theme-bg-card theme-border p-10 rounded-2xl max-w-sm w-full relative theme-shadow"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close */}
                            <button
                                onClick={() => setQrModal(null)}
                                className="absolute top-4 right-4 theme-text-muted hover:theme-text transition-colors"
                                title="Close"
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] theme-text-muted mb-2">Scan to Visit</p>
                                <p className="text-xs font-bold theme-text truncate mb-6 uppercase tracking-tight">
                                    {qrModal.shortUrl.replace(/^https?:\/\//, '')}
                                </p>

                                {/* QR Image - large & scannable */}
                                <div className="bg-white p-3 inline-block mb-8 rounded-xl border border-zinc-200">
                                    <img
                                        src={qrModal.qrCode}
                                        alt="QR Code"
                                        className="w-56 h-56"
                                        style={{ imageRendering: 'pixelated' }}
                                    />
                                </div>

                                <div className="flex gap-4 justify-center">
                                    <button
                                        onClick={() => copyToClipboard(qrModal.shortUrl)}
                                        className="btn-outline flex items-center gap-2 px-5 py-3 rounded-xl flex-1"
                                    >
                                        <Copy size={13} /> Copy
                                    </button>
                                    <a
                                        href={qrModal.qrCode}
                                        download={`qr-${qrModal.shortUrl.split('/').pop()}.png`}
                                        className="btn-primary flex items-center gap-2 px-5 py-3 rounded-xl flex-1 justify-center"
                                    >
                                        <QrCode size={13} /> Save
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="max-w-6xl mx-auto px-8 py-12">

                {/* Creative Slogan Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-black theme-text tracking-tighter leading-tight mb-4">
                        {t.slogan.line1}<br />
                        <span style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            {t.slogan.line2}
                        </span>
                    </h1>
                </motion.div>

                {/* Search/Shorten Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="theme-bg-card theme-border p-10 rounded-3xl mb-16 relative overflow-hidden group theme-shadow"
                >
                    <div className="absolute -top-10 -right-10 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                        <TrendingUp size={240} className="theme-text" />
                    </div>

                    <h2 className="text-xs font-black theme-text-muted mb-8 uppercase tracking-[0.4em] flex items-center gap-4">
                        <div className="h-px w-8 bg-zinc-300" />
                        {t.footer.features.split(',')[0] || 'Shorten Asset'}
                    </h2>

                    <form onSubmit={handleShorten} noValidate className="space-y-6 relative">
                        <div className="flex flex-col lg:flex-row gap-6">
                            <div className="flex-grow">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-[10px] font-black theme-text-muted block tracking-widest uppercase">DESTINATION URL</label>
                                    <AnimatePresence>
                                        {fieldErrors.originalUrl && (
                                            <motion.span
                                                initial={{ opacity: 0, y: 5 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 5 }}
                                                className="text-[9px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1"
                                            >
                                                <AlertCircle size={10} /> MISSING DATA
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <motion.input
                                    animate={fieldErrors.originalUrl ? { x: [-2, 2, -2, 2, 0], scale: [1, 1.01, 1] } : {}}
                                    type="url"
                                    placeholder="https://your-long-url.com/..."
                                    className={`theme-input w-full px-6 py-4 rounded-xl text-base theme-text border-2 transition-all ${fieldErrors.originalUrl ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'theme-border-s focus:theme-border'}`}
                                    value={originalUrl}
                                    onChange={(e) => {
                                        setOriginalUrl(e.target.value);
                                        if (e.target.value) setFieldErrors({ originalUrl: false });
                                    }}
                                />
                            </div>
                            <div className="w-full lg:w-72">
                                <label className="text-[10px] font-black theme-text-muted mb-2 block tracking-widest">CUSTOM ALIAS</label>
                                <div className="relative">
                                    <Wand2 className="absolute left-4 top-4 theme-text-muted w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Optional"
                                        className="theme-input w-full py-4 pl-12 pr-6 rounded-xl border-2 theme-border-s focus:theme-border transition-all"
                                        value={customAlias}
                                        onChange={(e) => setCustomAlias(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex items-end">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary w-full lg:w-auto px-10 h-[58px] rounded-xl flex items-center justify-center gap-3"
                                >
                                    {loading ? '...' : (t.nav.startFree || 'Shorten')}
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>


                        <AnimatePresence>
                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-red-500 text-[10px] uppercase font-bold tracking-widest mt-4"
                                >
                                    {error}
                                </motion.p>
                            )}
                            {successMsg && (
                                <motion.p
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-green-500 text-[10px] uppercase font-bold tracking-widest mt-4"
                                >
                                    {successMsg}
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </form>
                </motion.div>

                {/* List Section */}
                <div className="space-y-8">
                    <div className="flex items-end justify-between border-b theme-border-s pb-6">
                        <div className="flex items-center gap-4">
                            <TrendingUp className="theme-text" size={32} />
                            <h3 className="text-3xl font-black theme-text tracking-tighter uppercase italic">
                                Registry
                            </h3>
                        </div>
                        <span className="text-[10px] font-black theme-text-muted uppercase tracking-[0.2em]">{urls.length} Entries Detected</span>
                    </div>

                    {fetching ? (
                        <div className="text-center py-24 theme-text-muted text-xs uppercase tracking-[0.5em] animate-pulse">Scanning Cloud...</div>
                    ) : urls.length === 0 ? (
                        <div className="text-center py-32 theme-bg-card theme-border rounded-3xl theme-text-muted text-[10px] uppercase tracking-[0.3em] font-black">
                            Empty Registry
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {urls.map((url, idx) => (
                                <motion.div
                                    key={url._id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="theme-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-8 rounded-2xl"
                                >
                                    <div className="flex-grow min-w-0">
                                        <div className="flex items-center gap-4 mb-3">
                                            <a
                                                href={url.shortUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-xl font-black theme-text hover:text-indigo-500 transition-colors tracking-tight"
                                            >
                                                {url.shortUrl.replace(/^https?:\/\//, '')}
                                            </a>
                                            <button
                                                onClick={() => copyToClipboard(url.shortUrl)}
                                                className="theme-text-muted hover:theme-text transition-colors"
                                                title="Copy"
                                            >
                                                <Copy size={16} />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3 theme-text-muted text-[10px] uppercase font-bold tracking-[0.1em]">
                                            <span className="truncate max-w-[200px] md:max-w-md">{url.originalUrl}</span>
                                            <ExternalLink size={10} />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <div className="text-[10px] theme-text-muted uppercase font-bold tracking-widest mb-1">Clicks</div>
                                            <div className="text-2xl font-black theme-text">{url.clicks}</div>
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                className="w-12 h-12 rounded-xl theme-bg-card theme-border-s hover:theme-border transition-all flex items-center justify-center theme-text"
                                                title="View QR"
                                                onClick={() => setQrModal({ qrCode: url.qrCode, shortUrl: url.shortUrl })}
                                            >
                                                <QrCode size={18} />
                                            </button>
                                            <button
                                                className="w-12 h-12 rounded-xl theme-bg-card theme-border-s hover:theme-border transition-all flex items-center justify-center theme-text"
                                                title="Analytics"
                                                onClick={() => navigate(`/analytics/${url._id}`)}
                                            >
                                                <TrendingUp size={18} />
                                            </button>
                                            <button
                                                className="w-12 h-12 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all border border-red-500/20 flex items-center justify-center"
                                                title="Delete"
                                                onClick={() => handleDelete(url._id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
