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


