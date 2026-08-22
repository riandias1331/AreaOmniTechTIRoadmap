module.exports = {
    greet: function(name) {
        return `Hello, ${name}!`;
    },
    sum: function(a, b) {
        return a + b;
    }
};

// 

// Example usage of the module
const myModule = require('./module.js');   
console.log(myModule.greet('World')); // Output: Hello, World!
console.log(myModule.sum(5, 10)); // Output: 15

///



/**
 * Se corrigido e executado em um arquivo Node.js, 
 * a saída será um objeto que representa o módulo atual. 
 * Ele inclui propriedades como id, filename, loaded, exports, parent, e children
 */
console.log(module)


// Module {
//   id: '.',
//   path: '/caminho/do/diretorio',
//   exports: {},
//   filename: '/caminho/do/diretorio/module.js',
//   loaded: false,
//   ...
// }