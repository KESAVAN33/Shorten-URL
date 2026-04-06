import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

const LANGUAGES = {
    en: {
        code: 'en', label: 'EN', flag: '🇺🇸',
        nav: { platform: 'Platform', solutions: 'Solutions', plans: 'Plans', terms: 'Terms', signIn: 'Sign In', startFree: 'Start Free' },
        hero: { badge: 'Smart Link Management', title1: 'Transform long links', title2: 'into powerful URLs', sub: 'Shorten, customize and track your links with advanced analytics. The complete solution to manage your digital campaigns.', cta: 'Start Free', ctaSub: 'No credit card · 30-second setup · 100% Secure' },
        slogan: { line1: 'Every great journey', line2: 'starts with a short link.' },
        stats: { title: 'Results that Impress', desc: 'Real numbers that demonstrate the trust and success of thousands of users around the world', links: 'Links Shortened', clicks: 'Clicks Processed', users: 'Active Users', sub: 'Processed successfully', sub2: 'With exceptional speed', sub3: 'Trust our platform' },
        platform: { title: 'Powerful Platform', desc: 'Cutting-edge technology to ensure your links work perfectly, with unmatched speed, security and reliability.', f1t: 'Auto-Scalable Infrastructure', f1d: '100% auto-scalable cloud. Guarantees 99.99% availability and scales automatically with your needs.', f1s: '99.99% uptime guaranteed', f2t: 'High Performance', f2d: 'Extreme speed with average response time of 27ms. Optimized to offer the best experience to your users.', f2s: '27ms response time', f3t: 'Maximum Security', f3d: 'Complete protection for your data with ISO 27001 and PCI-DSS compliance.', f3s: 'Security Best Practices', f4t: 'Advanced Analytics', f4d: 'Detailed metrics for each link, powerful insights and deep analysis to optimize your campaigns.', f4s: 'Real-time reports' },
        solutions: { title: 'Smart Solutions', desc: 'Discover how our tools can transform how you manage and optimize your links.', s1t: 'Complete Personalization', s1d: 'Create unique links that reflect your brand. Customize domains, appearance, and every detail.', s1f: ['Custom domains', 'Customizable links', 'Password protection'], s2t: 'Powerful Analytics', s2d: 'Track every click with detailed metrics and actionable insights. Make decisions based on real data.', s2f: ['Real-time reports', 'Advanced geolocation', 'Device analysis'], s3t: 'Smart Campaigns', s3d: 'Organize and manage your marketing campaigns with ease. Track performance and optimize results.', s3f: ['Centralized management', 'Built-in A/B testing', 'Smart automation'] },
        plans: { title: 'Choose your Plan', desc: 'Flexible plans for all needs, from personal projects to large enterprises.', free: 'Free', basic: 'Basic', pro: 'Pro', premium: 'Premium', forever: 'Forever', month: '/mo', popular: 'Most Popular', ctaFree: 'Get Started Free', ctaPaid: 'Start Now', note: 'Not sure which plan? Start free and upgrade when needed.' },
        footer: { tagline: 'Efficient, secure and accessible URL shortening service.', features: 'Features', security: 'Security', contact: 'Contact & Legal', rights: '© 2026 MINIURL. All rights reserved.' },
    },
    hi: {
        code: 'hi', label: 'HI', flag: '🇮🇳',
        nav: { platform: 'प्लेटफ़ॉर्म', solutions: 'समाधान', plans: 'योजनाएं', terms: 'नियम', signIn: 'साइन इन', startFree: 'मुफ़्त शुरू करें' },
        hero: { badge: 'स्मार्ट लिंक प्रबंधन', title1: 'लंबे लिंक को', title2: 'शक्तिशाली URL में बदलें', sub: 'अपने लिंक को छोटा करें, कस्टमाइज़ करें और ट्रैक करें। डिजिटल अभियानों के लिए संपूर्ण समाधान।', cta: 'मुफ़्त शुरू करें', ctaSub: 'क्रेडिट कार्ड नहीं · 30 सेकंड सेटअप · 100% सुरक्षित' },
        slogan: { line1: 'हर बड़ी यात्रा', line2: 'एक छोटे लिंक से शुरू होती है।' },
        stats: { title: 'प्रभावशाली परिणाम', desc: 'वास्तविक संख्याएं जो विश्व भर के हजारों उपयोगकर्ताओं का विश्वास दर्शाती हैं', links: 'लिंक छोटे किए', clicks: 'क्लिक प्रोसेस', users: 'सक्रिय उपयोगकर्ता', sub: 'सफलतापूर्वक प्रोसेस', sub2: 'असाधारण गति के साथ', sub3: 'हमारे प्लेटफ़ॉर्म पर भरोसा' },
        platform: { title: 'शक्तिशाली प्लेटफ़ॉर्म', desc: 'अत्याधुनिक तकनीक जो आपके लिंक को बेजोड़ गति और सुरक्षा के साथ काम करती है।', f1t: 'ऑटो-स्केलेबल इन्फ्रास्ट्रक्चर', f1d: '99.99% उपलब्धता की गारंटी। आपकी ज़रूरत के अनुसार स्वचालित रूप से स्केल होता है।', f1s: '99.99% अपटाइम गारंटी', f2t: 'उच्च प्रदर्शन', f2d: '27ms की औसत प्रतिक्रिया समय के साथ अत्यधिक गति।', f2s: '27ms प्रतिक्रिया समय', f3t: 'अधिकतम सुरक्षा', f3d: 'ISO 27001 और PCI-DSS अनुपालन के साथ डेटा की पूर्ण सुरक्षा।', f3s: 'सुरक्षा सर्वोत्तम अभ्यास', f4t: 'उन्नत विश्लेषण', f4d: 'प्रत्येक लिंक के लिए विस्तृत मेट्रिक्स और कार्रवाई योग्य अंतर्दृष्टि।', f4s: 'रियल-टाइम रिपोर्ट' },
        solutions: { title: 'स्मार्ट समाधान', desc: 'जानें कि हमारे उपकरण आपके लिंक प्रबंधन को कैसे बदल सकते हैं।', s1t: 'पूर्ण व्यक्तिगतकरण', s1d: 'अपने ब्रांड को दर्शाने वाले अनूठे लिंक बनाएं।', s1f: ['कस्टम डोमेन', 'कस्टमाइज़ेबल लिंक', 'पासवर्ड सुरक्षा'], s2t: 'शक्तिशाली विश्लेषण', s2d: 'प्रत्येक क्लिक को विस्तृत मेट्रिक्स के साथ ट्रैक करें।', s2f: ['रियल-टाइम रिपोर्ट', 'उन्नत जियोलोकेशन', 'डिवाइस विश्लेषण'], s3t: 'स्मार्ट अभियान', s3d: 'अपने मार्केटिंग अभियानों को आसानी से प्रबंधित करें।', s3f: ['केंद्रीकृत प्रबंधन', 'A/B परीक्षण', 'स्मार्ट ऑटोमेशन'] },
        plans: { title: 'अपनी योजना चुनें', desc: 'व्यक्तिगत परियोजनाओं से लेकर बड़े उद्यमों तक सभी के लिए लचीली योजनाएं।', free: 'मुफ़्त', basic: 'बेसिक', pro: 'प्रो', premium: 'प्रीमियम', forever: 'हमेशा', month: '/माह', popular: 'सबसे लोकप्रिय', ctaFree: 'मुफ़्त शुरू करें', ctaPaid: 'अभी शुरू करें', note: 'कौन सी योजना? मुफ़्त शुरू करें और जब ज़रूरत हो अपग्रेड करें।' },
        footer: { tagline: 'कुशल, सुरक्षित और सुलभ URL शॉर्टनिंग सेवा।', features: 'फ़ीचर', security: 'सुरक्षा', contact: 'संपर्क और कानूनी', rights: '© 2026 MINIURL. सर्वाधिकार सुरक्षित।' },
    },
    es: {
        code: 'es', label: 'ES', flag: '🇪🇸',
        nav: { platform: 'Plataforma', solutions: 'Soluciones', plans: 'Planes', terms: 'Términos', signIn: 'Iniciar sesión', startFree: 'Empezar gratis' },
        hero: { badge: 'Gestión inteligente de enlaces', title1: 'Transforma tus enlaces largos', title2: 'en URLs poderosas', sub: 'Acorta, personaliza y rastrea tus enlaces con análisis avanzados. La solución completa.', cta: 'Empezar gratis', ctaSub: 'Sin tarjeta · Configuración en 30s · 100% Seguro' },
        slogan: { line1: 'Cada gran viaje', line2: 'comienza con un enlace corto.' },
        stats: { title: 'Resultados Impresionantes', desc: 'Números reales que demuestran la confianza de miles de usuarios en todo el mundo', links: 'Enlaces Acortados', clicks: 'Clics Procesados', users: 'Usuarios Activos', sub: 'Procesados exitosamente', sub2: 'Con velocidad excepcional', sub3: 'Confían en nuestra plataforma' },
        platform: { title: 'Plataforma Poderosa', desc: 'Tecnología de vanguardia para garantizar que tus enlaces funcionen perfectamente.', f1t: 'Infraestructura Auto-Escalable', f1d: 'Nube 100% auto-escalable. Garantiza 99.99% de disponibilidad.', f1s: '99.99% uptime garantizado', f2t: 'Alto Rendimiento', f2d: 'Velocidad extrema con tiempo de respuesta promedio de 27ms.', f2s: 'Tiempo de respuesta 27ms', f3t: 'Seguridad Máxima', f3d: 'Protección completa con ISO 27001 y cumplimiento PCI-DSS.', f3s: 'Mejores prácticas de seguridad', f4t: 'Análisis Avanzado', f4d: 'Métricas detalladas e información procesable para cada enlace.', f4s: 'Informes en tiempo real' },
        solutions: { title: 'Soluciones Inteligentes', desc: 'Descubre cómo nuestras herramientas pueden transformar tu gestión de enlaces.', s1t: 'Personalización Completa', s1d: 'Crea enlaces únicos que reflejen tu marca.', s1f: ['Dominios personalizados', 'Enlaces personalizables', 'Protección con contraseña'], s2t: 'Análisis Poderoso', s2d: 'Rastrea cada clic con métricas detalladas.', s2f: ['Informes en tiempo real', 'Geolocalización avanzada', 'Análisis de dispositivos'], s3t: 'Campañas Inteligentes', s3d: 'Organiza y gestiona tus campañas de marketing fácilmente.', s3f: ['Gestión centralizada', 'Pruebas A/B integradas', 'Automatización inteligente'] },
        plans: { title: 'Elige tu Plan', desc: 'Planes flexibles para todas las necesidades.', free: 'Gratis', basic: 'Básico', pro: 'Pro', premium: 'Premium', forever: 'Para siempre', month: '/mes', popular: 'Más Popular', ctaFree: 'Empezar gratis', ctaPaid: 'Empezar ahora', note: '¿No sabes qué plan? Empieza gratis y actualiza cuando lo necesites.' },
        footer: { tagline: 'Servicio de acortamiento de URL eficiente, seguro y accesible.', features: 'Características', security: 'Seguridad', contact: 'Contacto y Legal', rights: '© 2026 MINIURL. Todos los derechos reservados.' },
    },
};

export { LANGUAGES };

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
    const [language, setLanguage] = useState(() => localStorage.getItem('lang') || 'en');

    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('lang', language);
    }, [language]);

    const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
    const t = LANGUAGES[language] || LANGUAGES.en;

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, language, setLanguage, t, LANGUAGES }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
