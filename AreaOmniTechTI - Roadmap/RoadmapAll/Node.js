/*
 * ====================================
 *           INTRODUÇÃO AO NODE.JS
 * ====================================
 * Node.js é um runtime JavaScript para executar código fora do navegador.
 * Permite criar APIs, servidores, automações e muito mais.
 */

/*
 * ====================================
 *       COMANDOS BÁSICOS NO TERMINAL
 * ====================================
 */
// node -v                 // verificar versão do Node
// mkdir nomepasta         // criar pasta
// cd nomepasta            // navegar até a pasta
// npm init                // iniciar projeto e criar package.json
// npm install pacote      // instalar dependências
// code .                  // abrir VSCode na pasta do projeto

/*
 * ====================================
 *       PACKAGE.JSON
 * ====================================
 * Contém nome, versão, dependências, scripts, etc.
 */

/*
 * ====================================
 *        MÓDULOS E EXPORTS
 * ====================================
 */
// CommonJS
const fs = require('fs');         // módulo de sistema de arquivos
const path = require('path');     // módulo para manipular caminhos
const axios = require('axios');   // requisições HTTP

// Exportar
module.exports.nome = 'Rian';
exports.Pessoa = function() {};

// Importar
const modulo = require('./meuModulo');

/*
 * ====================================
 *          HTTP E SERVIDORES
 * ====================================
 */
const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Olá, Node.js!');
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));

/*
 * ====================================
 *         REQUISIÇÕES E ROTAS
 * ====================================
 */
// CRUD - Create, Read, Update, Delete
// POST, GET, PUT, DELETE

// Route params -> /users/:id
// Query params -> ?name=Rian
// Body -> dados enviados no corpo da requisição

app.post('/users', (req, res) => {
    console.log(req.body); // corpo da requisição
    res.status(201).send('Usuário criado');
});

app.get('/users/:id', (req, res) => {
    console.log(req.params.id); // id da URL
    console.log(req.query);     // query params
    res.send('Usuário buscado');
});

/*
 * ====================================
 *       CÓDIGOS HTTP
 * ====================================
 */
// 2xx -> sucesso
// 4xx -> erro cliente
// 5xx -> erro servidor

/*
 * ====================================
 *        WORKFLOW DE UMA API
 * ====================================
 */
// front -> request -> api -> leitura/escrita DB -> response -> front

/*
 * ====================================
 *        ARQUIVOS E PASTAS
 * ====================================
 */
fs.readdir(path.resolve(__dirname))
  .then(files => console.log(files))
  .catch(err => console.log(err));

/*
 * ====================================
 *        UTILITÁRIOS
 * ====================================
 */
// Nodemon -> reinicia servidor automaticamente ao salvar alterações
// UUID -> gerar IDs únicos
// Fastify -> micro-framework alternativo ao Express

// config postgres
    // npm install pg
    // const { Pool } = require('pg');
    // const pool = new Pool({
    //   user: 'user',
    //   host: 'localhost',
    // database: 'mydb',
    //   password: 'password',
    //   port: 5432,
    //});      
    // Pool.on('connect', () => {
    //  console.log('Conectado ao banco de dados');
    //});

    // export default pool





/*
 * ====================================
 *        DICAS FINAIS
 * ====================================
 * - Separe controllers, routes, models
 * - Use dotenv para variáveis de ambiente
 * - Trate erros com middlewares
 * - Use async/await para operações assíncronas
 * - Teste endpoints com Postman ou Insomnia
 */


///////////////////////////////////////////////////////////////////////

//Node =

// node -v = versao do node
// mkdir nomepasta = criar pasta
// cd nomepasta = navegar para dentro da pasta // cd nome/....
// npm = executar comando
// npm init = iniciar projeto + criar package json
//code . = abrir vscode na pasta
//package json = name, license, description, dependeces.. project

//npm install
//npm install express = biblioteca 
//node_modules



// CRUD -> create, read,       update, delete // criar,ler, atualizar, apagar
//          post,   get,        put     delete
////        criar, ler/listar, atualizar, apagar
//           url       body       headers   query

// request 
// response
// www -> request -> api -> leitura -> database -> escrita -> response -> www
// front -> response -> codigo -> banco de dados -> leitura -> api -> request -> front

//codigos http -> 
    //2xx confirmaçao
    //4xx erro cliente
    //5xx erro servidor
    

//rest - http

//url = http://minhaAPI.com/rota
//head

// Query Params, são parâmetros enviados atráves dos “?”. Exemplo localhost:3000/?name=Rian

//route params = Parâmetros que fazem parte da rota da URL  //http://localhost:3000/users/id

//// body -> Dados enviados no corpo da requisição, normalmente usados em requisições POST e PUT.

// req.params: Captura partes dinâmicas da URL (definidas com : na rota).
// req.query: Captura parâmetros de consulta (query string) na URL.
// req.body: Captura dados enviados no corpo da requisição (geralmente usado com POST, PUT, PATCH).


//path = alterar pequena informaçao
//Options


//





module.exports.nome  = 'rian' // exporta para ser usada fora
exports.Pessoa = this.Pessoa // mesma coisa
this.sobrenome = 'exportei'


// crtl + c para o servidor no terminal

//permite que você use todas as funcionalidades do módulo fs, como ler e escrever arquivos, manipular diretórios, entre outras operações relacionadas ao sistema de arquivos.
const fs = require('fs')//usado para carregar módulos de arquivos externos e pacotes instalados globalmente.

fs.readdir


const achar = require('./')// da pasta em que estou
const achar2 = require('../')// 

const path = require('path') // 

console.log(__dirname) // nome da pasta atual
console.log(__filename) // nome do arquivo atual



//axios 

// nodemon = 

// post metodo localhost:3333
// delete localhost:3333/video/1 

fs.readdir(path.resolve(__dirname)) // leu os arquivos da pasta node10
    .then(files => console.log(files))
    .catch(e => console.log(e))




//fastify // micro framework ->

// randonuUUID






/**
 * Etapa 1: Fundamentos de JavaScript

    Sintaxe básica:
        Variáveis, tipos de dados, operadores
        Estruturas de controle (if, switch, loops)
        Funções:
        Declaração e invocação de funções
        Funções de ordem superior, callbacks
        Objetos e Arrays:
        Criação e manipulação
        Métodos úteis (map, filter, reduce, etc.)
        ES6+ Features:
        Arrow functions, destructuring, spread/rest operators
        Classes e herança
        Módulos (import/export)



Etapa 2: Fundamentos do Node.js
Aprender os fundamentos do Node.js é crucial para entender como ele funciona e como utilizá-lo de forma eficaz.

    Introdução ao Node.js:
        O que é Node.js e para que é usado?
        Instalação do Node.js e npm
        Módulos:
        Sistema de módulos CommonJS (require/export)
        Módulos nativos do Node.js (fs, path, http, etc.)
        Gerenciamento de Pacotes:
        npm (Node Package Manager)
        Criação e gerenciamento de package.json
        Instalação de pacotes e dependências


Etapa 3: Construção de Servidores e APIs
Aprender a construir servidores e APIs é um dos principais usos do Node.js.

    Criando um servidor básico:
        Utilizando o módulo http
        Manipulação de requisições e respostas
        Express.js:
        Configuração e introdução ao Express
        Rotas, middlewares
        Tratamento de erros
        APIs RESTful:
        CRUD (Create, Read, Update, Delete)
        Estrutura de rotas e controladores
        Autenticação e autorização (JWT, OAuth)
        Manipulação de dados:
        Body parsing
        Query parameters, route parameters


Etapa 4: Trabalhando com Bancos de Dados
Conectar sua aplicação Node.js a um banco de dados é essencial para a maioria dos projetos.

    Bancos de dados SQL:
        Introdução ao SQL
        Utilizando bibliotecas como mysql2 ou sequelize
        Operações CRUD
        Bancos de dados NoSQL:
        Introdução ao MongoDB
        Utilizando bibliotecas como mongoose
        Modelagem de dados


Etapa 5: Ferramentas e Boas Práticas
    Usar ferramentas e seguir boas práticas pode melhorar muito a qualidade do seu código e a eficiência do seu desenvolvimento.
    Ambientes de Desenvolvimento:
        Configuração de ambientes de desenvolvimento e produção
        Utilização de variáveis de ambiente
        Testes:
        Introdução aos testes (unitários, integração)
        Utilizando bibliotecas como mocha, chai, jest
        Linters e Formatadores:
        ESLint para manter a qualidade do código
        Prettier para formatação automática
        Gerenciamento de Projetos:
        Estrutura de projeto (organização de arquivos e pastas)
        Versionamento com Git


Etapa 6: Ferramentas Avançadas e Tecnologias Relacionadas
Aprofundar-se em ferramentas avançadas e explorar tecnologias relacionadas pode expandir suas habilidades e oportunidades de trabalho.

Sockets e Tempo Real:
    Introdução ao WebSockets
    Utilizando bibliotecas como socket.io
    Aplicações em Tempo Real:
    Chat em tempo real, notificações, etc.
    GraphQL:
    Introdução ao GraphQL
    Utilizando apollo-server
    Serverless:
    Introdução ao conceito de Serverless
    Utilizando AWS Lambda, Azure Functions, ou Google Cloud Functions
    DevOps e Deploy:
    Contêineres com Docker
    CI/CD (Integração e Entrega Contínua)
    Deploy em serviços de cloud ( GC, AWS, Azure, Herokuetc.)
    
Etapa 7: Projetos Práticos
    Aplicar o que você aprendeu em projetos práticos é a melhor maneira de consolidar seu conhecimento.

    Projetos iniciais:
        To-do list com backend em Node.js
        API de CRUD simples para gerenciar dados
        Projetos intermediários:
        Aplicação de blog com autenticação de usuários
        Chat em tempo real usando socket.io
        Projetos avançados:
        E-commerce com pagamentos e carrinho de compras
        Plataforma de streaming de vídeos
        Seguindo este roadmap, você deve ser capaz de se tornar um desenvolvedor competente em Node.js e estar pronto para enfrentar desafios mais complexos no desenvolvimento de aplicações back-end. Boa sorte!











 */