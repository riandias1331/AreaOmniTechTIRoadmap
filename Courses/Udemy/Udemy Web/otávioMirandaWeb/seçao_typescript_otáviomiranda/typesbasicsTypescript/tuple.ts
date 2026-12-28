// Tuple type in TypeScript (Tipo tuple em TypeScript)

// English: A tuple is a typed array with a fixed number of elements, where each element may have a different type.
// Português: Uma tupla é um array tipado com um número fixo de elementos, onde cada elemento pode ter um tipo diferente.

const dadosCliente: [number, string] = [1, 'Reinaldo'];
const dadosCliente2: [number, string] = [1, ''];
const dadosCliente3: [number, string, string] = [1, 'Rian', 'Dias'];
const dadosCliente4: [number, string, string?] = [1, 'Ilza', 'Dias'];
const dadosCliente5: [number, string, ...string[]] = [1, 'Ilza', 'Dias'];
// ...string[] significa que pode ter quantos elementos string quiser, mas o primeiro e segundo são obrigatórios
const dadosCliente7: readonly [number, string] = [1, 'Ilza'];

console.log(dadosCliente); // [ 1, 'Reinaldo' ]
console.log(dadosCliente[0]); // 1
console.log(dadosCliente[1]); // Reinaldo

dadosCliente2[0] = 2;
dadosCliente2[1] = 'Ian';
console.log(dadosCliente2); // [ 2, 'Ian' ]
console.log(dadosCliente3)
console.log(dadosCliente4) //
console.log(dadosCliente5) 