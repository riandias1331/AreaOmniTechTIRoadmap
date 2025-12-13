// {
//   // Nome do projeto. Usado para identificação e publicação em repositórios (como o npm).
//   "name": "server_express",

//   // Versão do projeto. Segue o padrão semântico: major.minor.patch
//   "version": "1.0.0",

//   // Descrição do projeto. Pode ser útil para entender o propósito do app ao trabalhar em equipe.
//   "description": "Servidor básico em Node.js com Express, configurado para segurança, sessões e conexão com MongoDB.",

//   // Arquivo principal da aplicação (entry point).
//   "main": "server.js",

//   // Scripts que você pode executar com `npm run`.
//   "scripts": {
//     // Script de teste placeholder (padrão do npm).
//     "test": "echo \"Error: no test specified\" && exit 1",

//     // Inicia a aplicação usando `nodemon` (útil no ambiente de desenvolvimento).
//     "start": "nodemon server.js"
//   },
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js",
  "lint": "eslint ."
}


//   // Palavras-chave para SEO e busca em repositórios (como npm ou GitHub).
//   "keywords": ["nodejs", "express", "backend", "api", "server"],

//   // Nome do autor do projeto.
//   "author": "Seu Nome Aqui",

//   // Licença de uso. "ISC" é semelhante ao MIT — permissiva e comum em projetos open source.
//   "license": "ISC",

//   // Dependências necessárias para o projeto funcionar.
//   "dependencies": {
//     // Middleware para habilitar CORS (Cross-Origin Resource Sharing).
//     "cors": "^2.8.5",

//     // Middleware para proteção contra ataques CSRF (Cross-Site Request Forgery).
//     "csurf": "^1.11.0",

//     // Carrega variáveis de ambiente de um arquivo `.env` (boa prática para senhas, URLs, etc).
//     "dotenv": "^16.4.5",

//     // Motor de template para gerar HTML dinâmico no lado do servidor.
//     "ejs": "^3.1.10",

//     // Framework web minimalista e poderoso para Node.js.
//     "express": "^4.21.1",

//     // Middleware para gerenciar sessões no Express (útil para autenticação).
//     "express-session": "^1.18.1",

//     // Middleware de segurança que adiciona cabeçalhos HTTP para proteger a aplicação.
//     "helmet": "^8.0.0",

//     // ODM (Object Data Modeling) para MongoDB, permite trabalhar com documentos usando objetos JS.
//     "mongoose": "^8.7.1",

//     // Utilitário que reinicia automaticamente o servidor quando arquivos são alterados. Ideal para dev.
//     "nodemon": "^3.1.7",

//     // Módulo que fornece utilitários para manipular caminhos de arquivos/diretórios (interno do Node.js).
//     "path": "^0.12.7"
//   }
// }
