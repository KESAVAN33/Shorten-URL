const express = require('express');
const router = express.Router();
const { shortenUrl, redirectToOriginal, getUserUrls, getUrlAnalytics, deleteUrl } = require('../controller/urlController');
const { protect } = require('../middleware/authMiddleware');

router.post('/shorten', protect, shortenUrl);
router.get('/my-urls', protect, getUserUrls);
router.get('/analytics/:id', protect, getUrlAnalytics);
router.delete('/:id', protect, deleteUrl);
router.get('/:shortId', redirectToOriginal);


module.exports = router;
