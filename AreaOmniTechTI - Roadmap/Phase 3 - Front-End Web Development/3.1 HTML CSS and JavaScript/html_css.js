/*
  ==============================================
  JAVASCRIPT + HTML ROADMAP – BÁSICO AO AVANÇADO (2026)
  Use como referência rápida enquanto estuda.
  Rode no navegador com um HTML simples.
  ==============================================
*/

// 1. HTML Básico (exemplo de estrutura)
const htmlBasico = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Meu Site</title>
</head>
<body>
  <h1>Bem-vindo ao Roadmap JS</h1>
  <p id="paragrafo">Texto inicial</p>
  <button id="botao">Clique aqui</button>
</body>
</html>
`;

// 2. JavaScript Básico
let nome = "Rian";
const idade = 25;
console.log(`Olá, ${nome}! Você tem ${idade} anos.`);

// Condicional
if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}

// Loop
for (let i = 0; i < 5; i++) {
  console.log(`Contagem: ${i}`);
}

// Função
function saudacao(nome) {
  return `Olá, ${nome}!`;
}
console.log(saudacao("Rian"));

// Array e Objeto
let frutas = ["maçã", "banana", "laranja"];
let pessoa = { nome: "Rian", idade: 25, cidade: "BH" };
console.log(frutas[0]);
console.log(pessoa.nome);

// 3. DOM Manipulation
document.getElementById("paragrafo").textContent = "Texto alterado via JS!";
document.getElementById("botao").addEventListener("click", () => {
  alert("Botão clicado!");
});

// Criar elemento
const novoP = document.createElement("p");
novoP.textContent = "Parágrafo criado dinamicamente";
document.body.appendChild(novoP);

// Remover elemento
document.getElementById("botao").remove();

// Alterar estilo
novoP.style.color = "blue";
novoP.style.fontWeight = "bold";

// Fim da manipulação DOM

// 4. JavaScript Moderno (ES6+)
const soma = (a, b) => a + b;
console.log(soma(5, 3));

const { nome: n, idade: i } = pessoa;
console.log(n, i);

const maisFrutas = [...frutas, "uva"];
console.log(maisFrutas);

// 5. Async / Fetch API
async function buscarDados() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await response.json();
    console.log("Dados da API:", data.title);
  } catch (error) {
    console.error("Erro:", error);
  }
}
// buscarDados(); // Descomente para testar (precisa de servidor ou extensão CORS)

// 6. LocalStorage
localStorage.setItem("usuario", JSON.stringify(pessoa));
const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));
console.log("Usuário salvo:", usuarioSalvo);

// Handle Events
const botao = document.getElementById("botao");
botao.addEventListener("click", () => {
  console.log("Botão clicado!");
});

// 7. Manipulação Avançada de Arrays
const numeros = [1, 2, 3, 4, 5];
const dobrados = numeros.map(num => num * 2);
console.log("Números dobrados:", dobrados);

const pares = numeros.filter(num => num % 2 === 0);
console.log("Números pares:", pares);

// 8. Promises
const minhaPromise = new Promise((resolve, reject) => {
  const sucesso = true;
  if (sucesso) {
    resolve("Promise resolvida com sucesso!");
  } else {
    reject("Promise rejeitada!");
  }
});

minhaPromise
  .then(resultado => console.log(resultado))
  .catch(erro => console.error(erro));

// 9. Classes
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  saudacao() {
    return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
}

const novaPessoa = new Pessoa("Rian", 25);
console.log(novaPessoa.saudacao());



// Fim do roadmap – agora pratique com projetos reais!
// Projeto sugerido: To-do list com add/remove + salvar no localStorage

console.log("Roadmap JS carregado com sucesso! 🚀");

