function buscaBinaria(arr, alvo) {
  let esquerda = 0, direita = arr.length - 1;
  while (esquerda <= direita) {
    let meio = Math.floor((esquerda + direita) / 2);
    if (arr[meio] === alvo) return meio;
    if (arr[meio] < alvo) esquerda = meio + 1;
    else direita = meio - 1;
  }
  return -1;
}


//

function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
