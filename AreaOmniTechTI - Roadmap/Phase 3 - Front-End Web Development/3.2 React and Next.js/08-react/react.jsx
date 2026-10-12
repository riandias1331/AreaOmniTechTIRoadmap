// O que é ReactJS?
// ReactJS é uma biblioteca JavaScript para criar interfaces de usuário (UI) de forma rápida, modular e reativa.
// Permite criar componentes reutilizáveis e gerenciar o estado da aplicação de forma eficiente.

// Para que serve cada arquivo/pasta?
// node_modules/: onde ficam as dependências instaladas via npm/yarn.
// public/: arquivos estáticos, como o HTML base (index.html), favicon, imagens públicas.
// src/: onde você escreve o código React.
// App.jsx/tsx: componente principal, geralmente onde ficam as rotas e layout base.
// main.jsx/tsx: ponto de entrada, renderiza o App no DOM.
// components/: pasta para componentes reutilizáveis (botões, formulários, etc).
// index.css: estilos globais.
// package.json: lista dependências, scripts e configurações do projeto.
// vite.config.js/ts: configurações do Vite (se usar Vite).
// README.md: instruções e informações do projeto.

// meu-projeto/
// ├── node_modules/         # Dependências instaladas
// ├── public/               # Arquivos estáticos (favicon, index.html)
// ├── src/                  # Código-fonte principal
// │   ├── App.jsx/tsx       # Componente principal da aplicação
// │   ├── main.jsx/tsx      # Ponto de entrada (renderiza App)
// │   ├── index.css         # Estilos globais
// │   └── components/       # Componentes reutilizáveis
// ├── package.json          # Configurações e dependências do projeto
// ├── vite.config.js/ts     # Configuração do Vite (se usar Vite)
// └── README.md             # Documentação do projeto


// Principais conceitos do React
// Componentes: blocos reutilizáveis de UI.
// Props: propriedades passadas para componentes.
// State: estado interno do componente.
// Hooks: funções especiais para gerenciar estado e ciclo de vida (useState, useEffect, etc).
// JSX: sintaxe para escrever componentes de forma intuitiva.
// Resumo
// React é para criar interfaces web modernas.
// Vite é uma ferramenta para criar projetos React de forma rápida.
// Estrutura básica: src/, public/, package.json.
// Componentes, props, state e hooks são os pilares do React.


// Principais arquivos gerados pelo Vite
// src/main.jsx/tsx: ponto de entrada, renderiza <App />.
// src/App.jsx/tsx: componente principal.
// src/index.css: estilos globais.
// public/index.html: HTML base.
// vite.config.js/ts: configuração do Vite.
// "Enfeites" que aparecem no início
// StrictMode: ajuda a identificar problemas e boas práticas durante o desenvolvimento.
// Hot Reload: atualiza a página automaticamente ao salvar arquivos.
// JSX/TSX: sintaxe que permite escrever HTML dentro do JavaScript/TypeScript.

// Como criar um projeto React com Vite
// npm create vite@latest meu-projeto -- --template react
// cd meu-projeto
// npm install
// npm run dev