//Filter: Sua funcionalidade consiste em informarmos para ele uma condição.
// Ele irá aplicar essa condição em todos os itens de nosso array e aqueles que se enquadrarem 
// na condição serão retornados e adicionados ao novo array de saída.


//               0   1....
const numeros = [5, 10, 19, 3, 2005, 12, 7, 8, 90, 70, 50, 2, 444]

// function callbackFilter(valor, indice, array){
//     return valor > 10
// }  

//const numerosFiltrados = numeros.filter(valor => valor > 10)  // function callback

//retorne os numeros maiores que 10
const numerosFiltrados = numeros.filter((valor, indice, array) => {
console.log(valor, indice)
return valor > 10
})
console.log(numerosFiltrados)





const pessoas = [
    {nome:'aninha', idade: 27 },
    {nome:'kaio', idade: 30 },
    {nome:'jao', idade: 70 },
    {nome:'maria', idade: 40 },
]
// const pessoasComNomeGrande = pessoas.filter(function (obj){
//     //console.log(obj.nome)
//     return obj.nome.length >= 5

// })
const pessoasComNomeGrande = pessoas.filter(obj => obj.nome.length>=5) //aninha
const pessoasMaisVelhas = pessoas.filter(obj2 => obj2.idade >= 40)
const pessoasComONomeTerminadoEm_A = pessoas.filter(obj3 => obj3.nome.endsWith('a'))
console.log(pessoasComNomeGrande, 'separaçao mais Velhas', pessoasMaisVelhas, 'separaçao terminados em A:', pessoasComONomeTerminadoEm_A)

