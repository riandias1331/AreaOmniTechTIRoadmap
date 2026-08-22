/**
 * O Bubble Sort 
 * compara cada par de elementos adjacentes na lista e os troca se estiverem na ordem errada,
 * percorrendo a lista várias vezes até que nenhum swap seja necessário.
   
    inicial = [10, 1, 7]
    10 > 1?  (true) = [1,10, 7]
    10 > 7 ? (true) = [1, 7, 10]

 */

// const bubleSort = (array) =>{
//     for(let i = o; i < array.lenght - 1; i++){
        
//     }
// }

// array = [0, 1, 2, 3, 4, 70, 90, 180]
// bubleSort(array)
// console.log(array)


const acabou = 'acabou'


// // Definição da função bubbleSort que ordena um array de números
// const bubbleSort = (array) => {
//     // Loop externo que percorre todo o array
//     for (let i = 0; i < array.length - 1; i++) {
//         // Loop interno que percorre o array, ignorando os elementos já ordenados
//         for (let j = 0; j < array.length - i - 1; j++) {
//             // Verifica se o elemento atual é maior que o próximo elemento
//             if (array[j] > array[j + 1]) {
//                 // Troca os elementos de posição se estiverem fora de ordem
//                 let temp = array[j];
//                 array[j] = array[j + 1];
//                 array[j + 1] = temp;
//             }
//         }
//     }
// }

// // Array de números para ordenar
// let array = [0, 1, 2, 3, 4, 70, 90, 180];

// // Chama a função bubbleSort para ordenar o array
// bubbleSort(array);

// // Exibe o array ordenado no console
// console.log(array);







const bubbleSort = (array) => {
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                // Troca os elementos de posição
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }
}

let array = [0,  2, 70, 90, 180, 3, 4, 1];
console.log(array, 'antes')
console.log('//')
bubbleSort(array);
console.log('depois', array);


