// entarada e saída
// Exemplo de uso da biblioteca prompt-sync para entrada de dados do usuário
// const prompt = require('prompt-sync')();

// Solicita a entrada do usuário
// const nome = prompt('Qual é o seu nome? ');

// Exibe a saída no console
const nome9 = 'rian'
console.log(`Olá, ${nome9}!`);

// Explicação:
// A biblioteca 'prompt-sync' permite que você solicite entradas do usuário em um ambiente Node.js,
// similar ao prompt em linguagens como Python. Aqui, usamos o método 'require' para importar a biblioteca
// e depois a usamos para capturar e exibir o nome do usuário.


const name = 'Rian'
let age = 19
var global = 'global'
console.log(`${name} tem ${age} anos`)




// Declaração de variáveis com diferentes palavras-chave
var globalVar = 'Eu sou global';
let blockVar = 'Eu sou local ao bloco';
const constantValue = 42;

// Exibindo as variáveis
console.log(globalVar); // Saída: Eu sou global
console.log(blockVar); // Saída: Eu sou local ao bloco
console.log(constantValue); // Saída: 42

// tipos de dados:

    //Number: Representa números, tanto inteiros quanto flutuantes.
            let number1 = 25; console.log((number1,'typeof: ', typeof(number1)))

    // String Representa sequências de caracteres.
            let name2 = "Rian"; console.log(name2, 'tem', name2.length, 'letras') 
            console.log(name2, 'typeof: ', typeof(name2))

    // Boolean Representa valores lógicos true ou false.
            let isStudent = true; console.log(!isStudent, !true, !false, ('typeof: ', typeof(isStudent)) )

    // undefined Representa uma variável que foi declarada, mas não inicializada.
            let undefinedVar; console.log('typeof: ', typeof(undefinedVar))

    // null Representa um valor intencionalmente vazio ou ausente.        
            let emptyValue = null; ('typeof: ', typeof(emptyValue))

    // Symbol Representa identificadores únicos e imutáveis.
            let uniqueID = Symbol('id'); ('typeof: ', typeof(uniqueID))

    //  BigInt Representa números inteiros de precisão arbitrária.
            let bigNumber = 1234567890123456789012345678901234567890n; 

// escopo
    // Global: Variáveis declaradas fora de qualquer função ou bloco.
    // Local (ou de Função): Variáveis declaradas dentro de uma função.
    // Bloco: Variáveis declaradas com let e const dentro de blocos (como dentro de if ou for).

// Hoisting
    // Variáveis var são içadas e inicializadas como undefined.
    // Variáveis let e const são içadas, mas não podem ser acessadas antes de sua declaração (TDZ - Temporal Dead Zone).    
    
//CONVERTER PARA NUMERO
    let num = 10
    let num2 = 20.5
    console.log(num.toString() + num2)

//CONVERTER PARA array
    var string = 'oi';
    var array = string.split('2'); // ["oi"] --  ||split('1'); = ['o', 'i'] 
    console.log(array)