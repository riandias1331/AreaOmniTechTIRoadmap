// Serviço de IA (simulado ou com OpenAI)
class AIService {
  
  // Versão SIMULADA (funciona sem API key)
  async generateResponse(prompt, conversationHistory = []) {
    // Simula processamento
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const responses = [
      "Interessante! Me conte mais sobre isso.",
      "Entendi. Como posso ajudar com isso?",
      "Ótima pergunta! Deixe-me pensar...",
      "Isso me faz refletir sobre várias coisas.",
      "Que legal! Você já explorou outras opções?",
      "Com base no que você disse, recomendo pesquisar mais sobre o assunto.",
      "Não tenho certeza, mas posso tentar ajudar de outra forma.",
      "Excelente ponto! Vamos explorar juntos."
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    
    return {
      role: 'assistant',
      content: randomResponse,
      timestamp: new Date()
    };
  }
  
  // Versão com OpenAI (se tiver chave)
  async generateResponseWithAI(prompt, history = []) {
    try {
      const { Configuration, OpenAIApi } = require('openai');
      
      const configuration = new Configuration({
        apiKey: process.env.OPENAI_API_KEY,
      });
      const openai = new OpenAIApi(configuration);
      
      const messages = history.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      
      messages.push({ role: 'user', content: prompt });
      
      const completion = await openai.createChatCompletion({
        model: "gpt-3.5-turbo",
        messages: messages,
        max_tokens: 150
      });
      
      return {
        role: 'assistant',
        content: completion.data.choices[0].message.content,
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erro na OpenAI:', error);
      // Fallback para resposta simulada
      return this.generateResponse(prompt, history);
    }
  }
}

module.exports = new AIService();