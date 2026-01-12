const express = require('express');
const router = express.Router();
const { getInsights } = require('../controllers/insightController');
const authMiddleware = require('../middleware/authMiddleware');

// Protected route
router.use(authMiddleware);
router.get('/', getInsights);

module.exports = router;

