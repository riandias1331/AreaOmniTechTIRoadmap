const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// @desc    Buscar todas conversas do usuário
// @route   GET /api/conversations
exports.getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({ userId: req.user._id })
      .sort({ updatedAt: -1 });
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Buscar uma conversa específica
// @route   GET /api/conversations/:id
exports.getConversation = async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!conversation) {
      return res.status(404).json({ message: 'Conversa não encontrada' });
    }
    
    const messages = await Message.find({ conversationId: conversation._id })
      .sort({ createdAt: 1 });
    
    res.json({ conversation, messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Deletar conversa
// @route   DELETE /api/conversations/:id
exports.deleteConversation = async (req, res) => {
  try {
    const conversation = await Conversation.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!conversation) {
      return res.status(404).json({ message: 'Conversa não encontrada' });
    }
    
    // Deleta todas as mensagens da conversa
    await Message.deleteMany({ conversationId: conversation._id });
    
    res.json({ message: 'Conversa deletada' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};