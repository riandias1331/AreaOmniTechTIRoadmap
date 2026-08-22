// Definição da função bubbleSort que ordena um array de números
const bubbleSort = (array) => {
    // Loop externo que percorre todo o array
    for (let i = 0; i < array.length - 1; i++) {
        // Loop interno que percorre o array, ignorando os elementos já ordenados
        for (let j = 0; j < array.length - i - 1; j++) {
            // Verifica se o elemento atual é maior que o próximo elemento
            if (array[j] > array[j + 1]) {
                // Troca os elementos de posição se estiverem fora de ordem
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }
}

// Array de números para ordenar
let array = [90, 77, 1, 44, 64, 10002, 33, 0];
console.log(array, 'antes')

// Chama a função bubbleSort para ordenar o array
bubbleSort(array);

// Exibe o array ordenado no console
console.log(array, 'depois'); // bubleSort =  0, 1, 33, 44, 64, 77, 90, 10002

