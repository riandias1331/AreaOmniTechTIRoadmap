const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const aiService = require('../services/aiService');

exports.sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;
    const userId = req.user._id;
    
    let conversation;
    
    // Se não tem conversationId, cria nova conversa
    if (!conversationId) {
      conversation = await Conversation.create({
        userId,
        title: message.substring(0, 30) + '...'
      });
    } else {
      conversation = await Conversation.findOne({ _id: conversationId, userId });
      if (!conversation) {
        return res.status(404).json({ message: 'Conversa não encontrada' });
      }
    }
    
    // Salva mensagem do usuário
    const userMessage = await Message.create({
      role: 'user',
      content: message,
      conversationId: conversation._id
    });
    
    // Busca histórico da conversa
    const history = await Message.find({ conversationId: conversation._id })
      .sort({ createdAt: 1 });
    
    // Gera resposta da IA
    const aiResponse = await aiService.generateResponse(message, history);
    
    // Salva resposta da IA
    const assistantMessage = await Message.create({
      role: aiResponse.role,
      content: aiResponse.content,
      conversationId: conversation._id
    });
    
    // Atualiza conversa
    conversation.messages.push(userMessage._id, assistantMessage._id);
    conversation.updatedAt = new Date();
    await conversation.save();
    
    res.json({
      conversationId: conversation._id,
      userMessage,
      assistantMessage,
      conversation
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({ userId: req.user._id })
      .sort({ updatedAt: -1 });
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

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