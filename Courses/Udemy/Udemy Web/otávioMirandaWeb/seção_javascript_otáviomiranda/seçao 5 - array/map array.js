//Map:  ele faz a leitura de todos os elementos do array, executa uma 
// função callback para cada um e devolve como retorno um novo array.


const numeros = [1,2,3,4,5,6,7,8,9]

// dobre os valores
const numerosmDobro = numeros.map(valor => valor * 2) 
const numerosmTriplo = numeros.map(valor => valor * 3) 

console.log(numerosmDobro)
console.log(numerosmTriplo)


// remova a chave nome
const pessoas = [
    {nome:'aninha', idade: 27 },
    {nome:'kaio', idade: 30 },
    {nome:'jao', idade: 70 },
    {nome:'maria', idade: 40 },
]
const nomes = pessoas.map(valor => valor.nome)
const idades = pessoas.map(function(valor2){
     //delete valor2.nome
     return { idade: valor2.idade}
})
console.log(idades)