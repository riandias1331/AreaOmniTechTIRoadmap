
// somar arrays
function sumArray(arr){
    return arr.reduce((sum, num) => sum + num, 0)//reduce percorre o array, acumulando a soma de seus elementos.
}
console.log(sumArray([1, 2, 3, 4])) // 10


// maior numero do array
function maiorNumeroArray(arr){
    return Math.max(...arr)
    // Explicação: Math.max(...arr) usa o operador de espalhamento ...,
    //  para passar os elementos do array como argumentos para Math.max
}
console.log(maiorNumeroArray([1, 999, 60, 10, 19, 799]))


// remover duplicatas
function removeduplicateArray(arr){
    return [...new Set(arr)]
    // Set é uma estrutura de dados que apenas armazena valores únicos.
    // Convertendo o Set de volta para um array com [...]
}
console.log(removeduplicateArray([1, 2, 2, 3, 3, 40, 40, 50, 50])) //[ 1, 2, 3, 40, 50 ]


//ordenar arrays
    function sortArray(arr){
        return arr.sort((a, b) => a - b) //sort((a, b) => a - b) ordena os números em ordem crescente comparando pares de elementos.
    }
    console.log(sortArray([5, 2, 9, 1, 5, 6]))