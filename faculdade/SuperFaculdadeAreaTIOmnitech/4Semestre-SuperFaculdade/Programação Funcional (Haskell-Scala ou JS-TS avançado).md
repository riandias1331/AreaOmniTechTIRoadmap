# 4º Semestre – Superfaculdade AreaTIOmnitech  
🔹 Programação Funcional
Programação Funcional (PF) é um paradigma que enfatiza o uso de funções puras, imutabilidade e composição para criar software robusto, previsível e escalável. Esta seção explora conceitos básicos (funções puras, imutabilidade, higher-order functions) e avançados (lazy evaluation, pattern matching, monads), destacando sua relevância em aplicações web, inteligência artificial e sistemas distribuídos em 2025.
Roadmap: Alinha com Seção 4 (async/await) e Seção 10 (TypeScript).

História e Contexto
Programação Funcional tem raízes em lambda calculus (Alonzo Church, 1930s) e linguagens como Lisp (1958). Ganhou popularidade com linguagens modernas (Haskell, Scala, JavaScript funcional) e frameworks reativos (ex.: React com Redux). Contexto 2025: PF é amplamente usada em sistemas distribuídos, machine learning e aplicações web escaláveis, integrando-se com TypeScript e async/await para lógica robusta.

1. Conceitos Básicos de Programação Funcional
:DefiniçãoParadigma que trata computação como avaliação de funções matemáticas, evitando estado mutável e efeitos colaterais.
:Conceitos-Chave  

Funções Puras: Sempre produzem o mesmo resultado para os mesmos argumentos, sem efeitos colaterais (ex.: não alteram variáveis externas).  // Pura
const soma = (a, b) => a + b;
// Impura (depende de variável externa)
let x = 10;
const somaImpura = (a) => a + x;


Imutabilidade: Dados não são modificados após criação; cópias são geradas.  const lista = [1, 2, 3];
const novaLista = [...lista, 4]; // Cria nova lista, não altera a original


Composição: Combinação de funções para criar novas funcionalidades.  const dobro = (x) => x * 2;
const quadrado = (x) => x * x;
const dobroQuadrado = (x) => dobro(quadrado(x));
console.log(dobroQuadrado(3)); // (3²) * 2 = 18


Higher-Order Functions: Funções que recebem ou retornam outras funções.  const mapear = (fn, arr) => arr.map(fn);
console.log(mapear(x => x * 2, [1, 2, 3])); // [2, 4, 6]


Recursão: Funções que chamam a si mesmas para resolver problemas.  const fatorial = (n) => (n === 0 ? 1 : n * fatorial(n - 1));
console.log(fatorial(5)); // 120



:Aplicações  

Transformação de dados em APIs (ex.: map, filter).  
Lógica previsível em aplicações web (ex.: React com estados imutáveis).  
Processamento de fluxos de dados em tempo real.


2. Conceitos Avançados

Lazy Evaluation: Avalia expressões apenas quando necessário, otimizando desempenho.  // Simulação em JavaScript com generator
function* range(inicio, fim) {
  for (let i = inicio; i <= fim; i++) yield i;
}
const primeiros = [...range(1, 1000)].slice(0, 3); // Avalia apenas primeiros 3
console.log(primeiros); // [1, 2, 3]


Pattern Matching: Seleciona lógica com base na estrutura de dados (comum em linguagens como Haskell; simulado em JS).  const saudacao = (pessoa) => {
  switch (pessoa?.tipo) {
    case 'admin': return `Bem-vindo, Admin ${pessoa.nome}`;
    case 'user': return `Olá, ${pessoa.nome}`;
    default: return 'Visitante';
  }
};
console.log(saudacao({ tipo: 'admin', nome: 'Ana' })); // Bem-vindo, Admin Ana


Type Inference: Dedução automática de tipos (ex.: TypeScript infere tipos sem declaração explícita).  const soma = (a: number, b: number) => a + b;
const resultado = soma(2, 3); // TypeScript infere resultado como number


Monads: Estruturas para gerenciar efeitos colaterais (ex.: Maybe, Either para lidar com nulos/erros).  // Simulação de Maybe
const Maybe = (valor) => ({
  map: (fn) => (valor == null ? Maybe(null) : Maybe(fn(valor))),
  get: () => valor
});
const usuario = Maybe('Ana').map(nome => nome.toUpperCase()).get();
console.log(usuario); // ANA
console.log(Maybe(null).map(nome => nome.toUpperCase()).get()); // null


Paralelismo Funcional: Executa funções puras em paralelo, aproveitando imutabilidade.  const tarefas = [1, 2, 3].map(async (x) => await Promise.resolve(x * 2));
Promise.all(tarefas).then(console.log); // [2, 4, 6]



:Aplicações  

Lazy evaluation: Otimização de pipelines de dados em big data.  
Pattern matching: Validação de APIs REST.  
Monads: Gerenciamento de erros em sistemas distribuídos.  
Paralelismo: Processamento de grandes datasets em ML.


3. Integração com Outros Conceitos (Seções 4 e 10)

Async/Await (Seção 4): Combina com PF para lidar com operações assíncronas de forma pura.  const fetchData = async (id) => ({ id, valor: id * 2 });
const processar = async (ids) => ids.map(async id => (await fetchData(id)).valor);
console.log(await Promise.all(processar([1, 2, 3]))); // [2, 4, 6]


TypeScript (Seção 10): Reforça imutabilidade e type inference.  const mapear = <T, U>(fn: (x: T) => U, arr: T[]): U[] => arr.map(fn);
const resultado = mapear((x: number) => x * 2, [1, 2, 3]); // [2, 4, 6]




4. Exemplos Práticos
Função Pura e Composição  

Criar pipeline para processar dados:  const filtrarPares = (arr) => arr.filter(x => x % 2 === 0);
const dobrar = (arr) => arr.map(x => x * 2);
const pipeline = (arr) => dobrar(filtrarPares(arr));
console.log(pipeline([1, 2, 3, 4])); // [4, 8]



Monads (Either para Erros)  

Gerenciar erros de divisão:  const Either = (valor) => ({
  map: (fn) => (valor instanceof Error ? Either(valor) : Either(fn(valor))),
  get: () => valor
});
const dividir = (a, b) => (b === 0 ? Either(new Error('Divisão por zero')) : Either(a / b));
console.log(dividir(10, 2).get()); // 5
console.log(dividir(10, 0).get()); // Error: Divisão por zero



Lazy Evaluation com Generator  

Processar números apenas quando necessário:  function* infinitos() {
  let i = 0;
  while (true) yield i++;
}
const primeirosPares = [...infinitos()].filter(x => x % 2 === 0).slice(0, 3);
console.log(primeirosPares); // [0, 2, 4]



Paralelismo com Promises  

Processar dados em paralelo:  const processarItem = async (x) => {
  await new Promise(resolve => setTimeout(resolve, 100));
  return x * 2;
};
const processarTodos = async (arr) => Promise.all(arr.map(processarItem));
processarTodos([1, 2, 3]).then(console.log); // [2, 4, 6]




5. Mini Exercícios Práticos

Implemente uma função pura que calcula o quadrado de números pares em uma lista.  
Crie uma higher-order function que aplica uma transformação (ex.: multiplicar por 3) a uma lista.  
Desenvolva um monad Maybe para lidar com valores nulos em uma cadeia de transformações.  
Use lazy evaluation (com generator) para gerar os 5 primeiros números primos.  
Escreva uma função recursiva para calcular a soma de uma lista.


6. Mini Exercícios Teóricos

Explique a diferença entre funções puras e impuras, com exemplos.  
Por que imutabilidade é importante em sistemas distribuídos? Dê um exemplo.  
Como higher-order functions facilitam composição? Cite um caso prático.  
Explique lazy evaluation e sua vantagem em big data.  
Como monads ajudam no gerenciamento de erros? Dê um exemplo.  
Por que paralelismo funcional é mais fácil com funções puras?


7. Respostas dos Exercícios Práticos
1. Função Pura (Quadrado de Pares)  
const quadradoPares = (arr) => arr.filter(x => x % 2 === 0).map(x => x * x);
console.log(quadradoPares([1, 2, 3, 4])); // [4, 16]

2. Higher-Order Function  
const aplicarTransformacao = (fn, arr) => arr.map(fn);
const triplicar = x => x * 3;
console.log(aplicarTransformacao(triplicar, [1, 2, 3])); // [3, 6, 9]

3. Monad Maybe  
const Maybe = (valor) => ({
  map: (fn) => (valor == null ? Maybe(null) : Maybe(fn(valor))),
  get: () => valor
});
const resultado = Maybe('teste')
  .map(str => str.toUpperCase())
  .map(str => str + '!')
  .get();
console.log(resultado); // TESTE!
console.log(Maybe(null).map(str => str.toUpperCase()).get()); // null

4. Lazy Evaluation (Números Primos)  
function* primos() {
  let n = 2;
  while (true) {
    if (isPrimo(n)) yield n;
    n++;
  }
}
const isPrimo = (n) => {
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return n > 1;
};
const primeirosPrimos = [...primos()].slice(0, 5);
console.log(primeirosPrimos); // [2, 3, 5, 7, 11]

5. Recursão (Soma de Lista)  
const somaLista = (arr) => (arr.length === 0 ? 0 : arr[0] + somaLista(arr.slice(1)));
console.log(somaLista([1, 2, 3, 4])); // 10


8. Respostas dos Exercícios Teóricos

Funções Puras vs. Impuras  

Puras: Mesmo input, mesmo output, sem efeitos colaterais (ex.: soma(a, b)).  
Impuras: Dependem de estado externo ou modificam algo (ex.: função que altera variável global).  
Ex.: Pura: (x) => x * 2; Impura: (x) => x + Date.now().


Imutabilidade em Sistemas Distribuídos  

Evita condições de corrida em sistemas concorrentes.  
Ex.: Em um microserviço, estados imutáveis garantem que múltiplos nós processem dados sem conflitos.


Higher-Order Functions e Composição  

Permitem encadear funções para criar pipelines (ex.: map, filter).  
Ex.: arr.filter(x => x > 0).map(x => x * 2) filtra e transforma dados em uma API.


Lazy Evaluation e Big Data  

Avalia dados sob demanda, economizando recursos.  
Ex.: Processar apenas os primeiros 100 registros de um dataset de milhões.


Monads e Gerenciamento de Erros  

Encapsulam lógica de erro (ex.: Maybe evita null pointer exceptions).  
Ex.: Maybe(dados).map(processar).get() retorna null se dados for inválido.


Paralelismo com Funções Puras  

Funções puras não têm dependências de estado, permitindo execução paralela segura.  
Ex.: Processar múltiplos itens de um array em paralelo com Promise.all.




9. Desafios Práticos
Desafio 1: Pipeline Funcional  

Crie uma API REST que usa um pipeline funcional (map, filter, reduce) para processar uma lista de produtos (ex.: filtrar por preço, calcular total).  
Use TypeScript para garantir tipos seguros.

Desafio 2: Sistema de Notificações  

Implemente um sistema de notificações com monads (Either) para lidar com erros.  
Use lazy evaluation para processar notificações apenas quando necessário.


10. Recursos

Livro: Functional Programming in JavaScript (Luis Atencio).  
Haskell: Learn You a Haskell.  
TypeScript: Official Docs.  
freeCodeCamp: Functional Programming.


11. Dicas para o Sucesso

Ambiente: Use Node.js com TypeScript ou Haskell para experimentos funcionais.  
Cronograma: 1-2 horas/dia para praticar composição e monads.  
Prática Extra: Integre PF em uma API REST (Projeto 10).  
Contexto 2025: Prepare-se para aplicações reativas, IA e microserviços.

Entrega: Crie um Gist no GitHub com respostas dos exercícios, códigos e diagramas explicando pipelines funcionais. Responda com o link.