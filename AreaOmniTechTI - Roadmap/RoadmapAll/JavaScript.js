/*
=====================================================
            GUIA DE JAVASCRIPT — DO ZERO AO AVANÇADO
=====================================================
*/

// -----------------------------------------------
// 1) CONSOLE (debug)
// -----------------------------------------------
console.log("texto normal");
console.dir({ nome: "Rian", idade: 19 }); // mostra objeto expandido
console.group("Grupo 1");
console.log("linha 1");
console.log("linha 2");
console.groupEnd();

// -----------------------------------------------
// 2) VARIÁVEIS E TIPOS DE DADOS
// -----------------------------------------------
const nome = "Rian"; // constante
let idade = 19;      // mutável
var sobrenome = "Dias"; // (evitar var)

// saída/entrada
// alert("bem-vindo");
// prompt("Digite seu nome");

const soma = 10 + 5;
const mult = 10 * 5;
const div  = 10 / 2;
const media = (soma + mult + div) / 3;

const string = "string";
let verdade = true;
const number = 13;
const nulo = null;
const indefinido = undefined;
let objValue = { key: "value" };
let arrayValue = [1, 2, 3];
let fnValue = function () {};

// -----------------------------------------------
// 3) CONDICIONAIS
// -----------------------------------------------
const n = 10;
if (n % 2 === 0) {
  console.log("Par");
} else {
  console.log("Ímpar");
}

// operador ternário
let pontos = 200;
let tipo = pontos > 100 ? "premium" : "comum";
console.log(tipo);

// switch
let operador = "+";
switch (operador) {
  case "+":
    console.log("soma");
    break;
  default:
    console.log("outro");
}

// -----------------------------------------------
// 4) FUNÇÕES
// -----------------------------------------------
function somar(a, b) {
  return a + b;
}
const multiplicar = (a, b) => a * b;

console.log(somar(7, 3));
console.log(multiplicar(7, 3));

// -----------------------------------------------
// 5) LAÇOS DE REPETIÇÃO
// -----------------------------------------------
// for
for (let i = 0; i <= 5; i++) {
  console.log(i);
}

// while
let i = 0;
while (i < 5) {
  console.log("while", i);
  i++;
}

// do while
let j = 0;
do {
  console.log("do while", j);
  j++;
} while (j < 5);

// foreach
const frutas = ["maçã", "banana", "uva"];
frutas.forEach((item, index) => {
  console.log(item, index);
});



// -----------------------------------------------
// 6) OBJETOS E ARRAYS
// -----------------------------------------------
let pessoa = {
  nome: "Rian",
  sobrenome: "Dias",
  idade: 19,
};
console.log(pessoa);

let arr = [13, 1, 90, "texto", null, true];
arr.push("novo"); // adiciona
arr.pop();        // remove último

// -----------------------------------------------
// 7) MÉTODOS DE ARRAY (map, filter, reduce)
// -----------------------------------------------
const numeros = [10, 22, 99, 76, 90, 83, 23, 55, 44, 66, 79];

const resultado = numeros
  .filter(n => n % 2 === 0)   // pares
  .map(n => n * 2)            // dobra
  .reduce((ac, n) => ac + n); // soma total

console.log(resultado);

// -----------------------------------------------
// 8) DATA
// -----------------------------------------------
const hoje = new Date();
console.log(hoje.toLocaleDateString());

// -----------------------------------------------
// 9) CLASSES
// -----------------------------------------------
class Pessoa {
  constructor(nome, sobrenome) {
    this.nome = nome;
    this.sobrenome = sobrenome;
  }
  falar() {
    console.log(`${this.nome} está falando`);
  }
}

const p1 = new Pessoa("Rian", "Dias");
p1.falar();


// herança
class Carro {
  constructor(marca, modelo) {
    this.marca = marca;
    this.modelo = modelo;
  }
  andar() {
    console.log(`${this.marca} ${this.modelo} está andando`);
  }
}

// polimorfismo
class Ferrari extends Carro {
  constructor(modelo) {
    super("Ferrari", modelo);
  }
}

const f1 = new Ferrari("F8");
f1.andar(); 


// -----------------------------------------------
// 10) PROMISES E ASYNC/AWAIT
// -----------------------------------------------
setTimeout(() => console.log("hello, world"), 1000);

async function exemploAsync() {
  return "resultado async";
}
exemploAsync().then(console.log);


const ab =  async(a, b) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return a + b;
}

ab(5, 7).then(console.log);

// -----------------------------------------------
// 11) DOM (navegador)
// -----------------------------------------------
const el = document.getElementById("myelement");
el.innerHTML = "novo texto";
el.style.backgroundColor = "blue";
el.style.padding = "20px";
el.style.borderRadius = "5px";
el.style.textAlign = "center";
el.style.fontSize = "20px";
el.style.color = "red";
el.classList.add("classe");
el.classList.remove("classe");
el.classList.toggle("classe");
el.classList.contains("classe");
el.addEventListener("click", () => console.log("clicou"));


// -----------------------------------------------
// 12) EXERCÍCIOS
// -----------------------------------------------
// trocar valores
let a = "azul";
let b = "vermelho";
[a, b] = [b, a];
console.log(a, b);

// maior número
function maior(x, y) {
  return x > y ? x : y;
}
console.log(maior(10, 3));

// FizzBuzz
function fizzbuzz(n) {
  if (typeof n !== "number") return "não é número";
  if (n % 3 === 0 && n % 5 === 0) return "fizzbuzz";
  if (n % 3 === 0) return "fizz";
  if (n % 5 === 0) return "buzz";
  return n;
}
console.log(fizzbuzz(15));
