const Url = require('../models/Url');
const shortid = require('shortid');
const QRCode = require('qrcode');

// @desc    Shorten a URL
// @route   POST /api/url/shorten
// @access  Private
const shortenUrl = async (req, res) => {
    const { originalUrl, customAlias } = req.body;

    try {
        // Validate URL format
        if (!originalUrl) {
            return res.status(400).json({ success: false, message: 'Original URL is required' });
        }

        let shortId;

        if (customAlias && customAlias.trim()) {
            const trimmedAlias = customAlias.trim();
            const existingAlias = await Url.findOne({ customAlias: trimmedAlias });
            if (existingAlias) {
                return res.status(400).json({ success: false, message: 'Custom alias already in use' });
            }
            shortId = trimmedAlias;
        } else {
            shortId = shortid.generate();
        }

        const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
        const shortUrl = `${baseUrl}/${shortId}`;

        // Generate QR Code
        const qrCode = await QRCode.toDataURL(shortUrl);

        // IMPORTANT: Use undefined (not null) for customAlias when not provided.
        // MongoDB sparse unique index skips documents where the field is absent/undefined,
        // but does NOT skip documents where the field is explicitly null — causing E11000.
        const urlData = {
            originalUrl,
            shortUrl,
            userId: req.user._id,
            qrCode
        };

        if (customAlias && customAlias.trim()) {
            urlData.customAlias = customAlias.trim();
        }

        const url = await Url.create(urlData);

        res.status(201).json({ success: true, url });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Redirect to original URL
// @route   GET /api/url/:shortId
// @access  Public
const redirectToOriginal = async (req, res) => {
    const { shortId } = req.params;

    try {
        const url = await Url.findOne({
            $or: [
                { shortUrl: { $regex: `/${shortId}$` } },
                { customAlias: shortId }
            ]
        });

        if (url) {
            // Track analytics
            const userAgent = req.headers['user-agent'] || 'Unknown';
            let device = 'Desktop';
            if (/mobile/i.test(userAgent)) device = 'Mobile';
            if (/tablet/i.test(userAgent)) device = 'Tablet';

            url.clicks++;
            url.analytics.push({
                device,
                browser: userAgent.split(' ').pop(), // Simple browser detection placeholder
                os: userAgent.match(/\(([^)]+)\)/) ? userAgent.match(/\(([^)]+)\)/)[1] : 'Unknown',
                ip: req.ip
            });

            await url.save();
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json({ success: false, message: 'URL not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user's URLs
// @route   GET /api/url/my-urls
// @access  Private
const getUserUrls = async (req, res) => {
    try {
        const urls = await Url.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, urls });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get specific URL analytics
// @route   GET /api/url/analytics/:id
// @access  Private
const getUrlAnalytics = async (req, res) => {
    try {
        const url = await Url.findOne({ _id: req.params.id, userId: req.user._id });
        if (!url) {
            return res.status(404).json({ success: false, message: 'URL not found' });
        }
        res.json({ success: true, url });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a URL
// @route   DELETE /api/url/:id
// @access  Private
const deleteUrl = async (req, res) => {
    try {
        const url = await Url.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!url) {
            return res.status(404).json({ success: false, message: 'URL not found or not authorized' });
        }
        res.json({ success: true, message: 'URL deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { shortenUrl, redirectToOriginal, getUserUrls, getUrlAnalytics, deleteUrl };
