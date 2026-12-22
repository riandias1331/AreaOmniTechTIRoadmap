const express = require('express');
const {
  getConversations,
  getConversation,
  deleteConversation
} = require('../controllers/conversationController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
  .get(protect, getConversations);

router.route('/:id')
  .get(protect, getConversation)
  .delete(protect, deleteConversation);

module.exports = router;