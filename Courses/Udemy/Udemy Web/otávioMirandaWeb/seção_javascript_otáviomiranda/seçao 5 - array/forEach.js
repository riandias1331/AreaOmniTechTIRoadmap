// ForEach:  executa uma dada função em cada elemento de um array.
// so funciona em array

const a1 = [1,2,3,4,5,6]

// a1.forEach(function(valor, indice, array){
//     console.log(valor)
// })

let total = 0
a1.forEach(valor => {///arrow funcion
    total += valor
})
console.log(total)