//reduce:  permite que você execute uma função de redução, como o nome sugere,
//  em cada elemento de um determinado array,
//  passando o valor retornado da operação anterior como um acumulador.
//               0 1 2 3 4  5....
const numeros = [1,2,3,4,56,7,7,8,89,100]
// const total = numeros.reduce(function(acumulador, valor, ndice, array){
//     acumulador += valor
//     return acumulador
// }, 0) //valor inicial do acumulador
// console.log(total) // somou o array



// some todos os numeros // reduce
// retorne um array com os pares // filter
//retorne um array com o dobro de valores

const total = numeros.reduce(function(acumulador, valor, ndice, array){
   
    if(valor % 2 === 0) acumulador.push(valor) //adcionou no array vazio
    acumulador.push(valor*2) // array com dobro de valores
    return acumulador 
    
    
}, []) //valor inicial do acumulador //array vazio
console.log(total) // somou o array