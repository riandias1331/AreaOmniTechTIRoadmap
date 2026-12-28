/** Filter + Map + Reduce
 Filtrar pares
 dobrar os valores
 reduzir (somar tudo)
 */

// const numeros = [10, 22, 99, 76, 90, 83, 23, 55, 44, 66, 79]
// const numerosPares = numeros.filter(function(valor) {
//      return valor % 2 == 0 
// }).map(function(valor){
//     return valor * 2
// }).reduce(function (ac, valor2){
//    return ac + valor2
// })
// console.log(numerosPares)

// //[ 10, 22, 76, 90, 44, 66 ]
// //[ 20, 44, 152, 180, 88, 132 ]
// // 616


const numeros = [10, 22, 99, 76, 90, 83, 23, 55, 44, 66, 79]
const numerosPares2 = numeros
    .filter(valor => valor % 2 == 0)
    .map(valor2 => valor2 * 2)
    .reduce((ac, valor3) =>  ac + valor3)

    console.log(numerosPares2)   // 616
        
    