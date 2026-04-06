const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: [true, 'Original URL is required']
    },
    shortUrl: {
        type: String,
        required: true,
        unique: true
    },
    customAlias: {
        type: String,
        default: undefined,  // Ensures field is absent (not null) when not set
        sparse: true,        // Sparse unique index: only indexes documents where field exists
        unique: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    qrCode: {
        type: String // Base64 representation of QR code
    },
    clicks: {
        type: Number,
        default: 0
    },
    analytics: [{
        timestamp: { type: Date, default: Date.now },
        device: String,
        browser: String,
        os: String,
        ip: String
    }]
}, { timestamps: true });

module.exports = mongoose.model('Url', urlSchema);
