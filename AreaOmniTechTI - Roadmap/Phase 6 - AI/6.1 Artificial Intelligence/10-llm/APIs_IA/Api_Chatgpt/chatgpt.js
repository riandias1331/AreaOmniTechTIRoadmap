import OpenAI from "openai";

/**
 * Exemplo de consumo da API OpenAI usando Node.js.
 * 
 * Passos para rodar este código:
 * 1. Instale Node.js em seu sistema.
 * 2. Crie um projeto e instale a dependência openai:
 *      npm init -y
 *      npm install openai
 * 3. Defina sua chave de API do OpenAI na variável de ambiente OPENAI_API_KEY.
 * 4. Execute este arquivo com: node chatgpt.js
 */


// Cria uma instância do cliente OpenAI.
// A chave de API é lida automaticamente da variável de ambiente OPENAI_API_KEY.
const client = new OpenAI();

/**
 * Função assíncrona para gerar uma resposta usando o modelo GPT-4.1.
 */
async function gerarResposta() {
    try {
        // Solicita uma resposta ao modelo com o prompt desejado.
        const response = await client.chat.completions.create({
            model: "gpt-4.0", // Use "gpt-4.0" ou o modelo disponível na sua conta
            messages: [
                { role: "user", content: "Write a one-sentence bedtime story about a unicorn." }
            ]
        });

        // Exibe a resposta gerada no console.
        console.log(response.choices[0].message.content);
    } catch (error) {
        // Trata possíveis erros, como problemas de autenticação ou conexão.
        console.error("Erro ao gerar resposta:", error.message);
    }
}

// Chama a função para executar o exemplo.
gerarResposta();

/**
 * Explicação:
 * - O código importa o pacote openai e cria um cliente.
 * - A função gerarResposta faz uma chamada assíncrona à API do OpenAI,
 *   solicitando uma resposta do modelo GPT-4.
 * - O resultado é exibido no console.
 * - O uso de async/await garante que a chamada à API seja feita de forma assíncrona.
 * - O tratamento de erros ajuda a identificar problemas comuns.
 * 
 * Personalize o prompt, modelo ou outros parâmetros conforme sua necessidade.
 */