const fs = require('fs');

/**
 * Aula: Demonstrando variáveis globais do Node.js
 */

// __dirname: Diretório do arquivo atual
console.log('__dirname:', __dirname);

// __filename: Caminho completo do arquivo atual
console.log('__filename:', __filename);

// require: Função para importar módulos
console.log('require example (fs.existsSync):', fs.existsSync(__filename));

// module: Informações sobre o módulo atual
console.log('module.id:', module.id);

// exports: Objeto para exportar funcionalidades
exports.example = 'Exemplo de exportação';

// process: Informações e controle do processo Node.js
console.log('process.pid:', process.pid);
console.log('process.platform:', process.platform);

// global: Objeto global (similar ao window no navegador)
global.myGlobalVar = 'Olá, mundo!';
console.log('global.myGlobalVar:', global.myGlobalVar);

// Buffer: Manipulação de dados binários
const buf = Buffer.from('Node.js');
console.log('Buffer:', buf);

// setTimeout, setInterval: Funções globais de temporização
setTimeout(() => {
    console.log('setTimeout executado!');
}, 1000);

// clearTimeout, clearInterval: Cancelamento de temporizadores
const interval = setInterval(() => {
    console.log('setInterval executado!');
    clearInterval(interval);
}, 2000);

// console: Saída para o terminal
console.log('console.log: Exemplo de saída');

// Outros exemplos globais
console.log('process.env:', process.env.NODE_ENV || 'não definido');