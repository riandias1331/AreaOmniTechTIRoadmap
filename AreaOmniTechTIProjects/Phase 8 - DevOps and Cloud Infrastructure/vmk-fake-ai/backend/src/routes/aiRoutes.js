const express = require('express');
const { sendMessage } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/chat', protect, sendMessage);

module.exports = router;