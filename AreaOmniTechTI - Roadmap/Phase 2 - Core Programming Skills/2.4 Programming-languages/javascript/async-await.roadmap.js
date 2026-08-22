/**
 * 
 *  Ideia principal (antes do código)

async → diz que a função é assíncrona

await → espera uma Promise resolver sem travar o programa

👉 Sem async/await: código confuso (.then())
👉 Com async/await: código limpo, sequencial e legível
 */


// Resumo mental rápido
// Palavra	Significado
// async	Função assíncrona
// await	Espera Promise
// try/catch	Trata erro
// Promise.all	Executa em paralelo


// Função que retorna uma Promise
function buscarUsuario() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Usuário carregado com sucesso");
    }, 2000); // simula 2 segundos de espera
  });
}



// async permite usar await dentro da função
async function executar() {
  console.log("Início");

  // await pausa a execução dessa função
  // até a Promise ser resolvida
  const resultado = await buscarUsuario();

  console.log(resultado);
  console.log("Fim");
}

executar();
// Início
// (espera 2 segundos)
// Usuário carregado com sucesso
// Fim


//Async sempre retorna Promise (pegadinha de entrevista)
async function soma(a, b) {
  return a + b;
}

soma(2, 3).then(resultado => {
  console.log(resultado); // 5
});




async function fluxo() {
  const user = await buscarUsuario();
  const produto = await buscarProduto(); // vai dar erro
  console.log(user, produto);
}



function tarefa1() {
  return new Promise(resolve => setTimeout(() => resolve("Tarefa 1"), 2000));
}

function tarefa2() {
  return new Promise(resolve => setTimeout(() => resolve("Tarefa 2"), 1000));
}

async function executarParalelo() {
  const resultados = await Promise.all([
    tarefa1(),
    tarefa2()
  ]);

  console.log(resultados);
}

executarParalelo();





async function buscarPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await response.json();
  return data;
}

async function main() {
  try {
    const post = await buscarPost();
    console.log(post);
  } catch (error) {
    console.error("Erro na API");
  }
}

main();
