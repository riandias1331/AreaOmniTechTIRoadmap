O Algoritmo de 3 Passo para Descobrir o Big-OPara achar a complexidade de tempo $O(...)$, ignore sintaxe e procure apenas pelas estruturas de repetição (laços) e pelo tamanho da entrada ($n$):Plaintext[1. Sem Laço]        -->   O(1)       (Constante)
[2. Laço Único]      -->   O(n)       (Linear)
[3. Laço Aninhado]   -->   O(n²)      (Quadrático)
[4. Divisão/Metade]  -->   O(log n)   (Logarítmico)

Os 4 Casos Práticos1. $O(1)$ — Constante (Sem loops dependentes de $n$)Acesso direto por índice, operações matemáticas simples ou condicionais.JavaScriptfunction getFirst(arr) {
    return arr[0]; // Roda 1 vez, não importa o tamanho de arr.
}
2. $O(n)$ — Linear (1 Loop varrendo $n$ elementos)Passa pelos elementos de ponta a ponta.JavaScriptfunction printAll(arr) {
    for (let i = 0; i < arr.length; i++) { // Roda N vezes
        console.log(arr[i]);
    }
}
3. $O(n^2)$ — Quadrático (Loops Aninhados / Loop dentro de Loop)Para cada elemento, roda o loop interno inteiro novamente.JavaScriptfunction printPairs(arr) {
    for (let i = 0; i < arr.length; i++) {       // N vezes
        for (let j = 0; j < arr.length; j++) {   // * N vezes = N * N
            console.log(arr[i], arr[j]);
        }
    }
}
4. $O(\log n)$ — Logarítmico (Dividir para conquistar)A cada passo do loop, o tamanho do problema cai pela metade (ex: Busca Binária ou i = i * 2).JavaScriptfunction binarySearchLike(n) {
    while (n > 1) {
        n = Math.floor(n / 2); // Corta n pela metade a cada passo
    }
}
2 Regras de Ouro para SimplificarIgnore Constantes:$O(2n)$ ou $O(500n)$ vira $O(n)$.Fique apenas com o Termo Dominante (o "pior caso"):$O(n^2 + n + 100)$ vira $O(n^2)$.Resumo em 1 TabelaPadrão no CódigoComplexidade Big-OSem loops$O(1)$Dividir / multiplicar o contador (i *= 2 ou n / 2)$O(\log n)$1 loop simples até $n$$O(n)$Dividir e conquistar + iterar (ex: Merge Sort)$O(n \log n)$2 loops aninhados$O(n^2)$3 loops aninhados$O(n^3)$







Aqui estão 3 trechos de código para você praticar. Dê o seu palpite do Big-O de cada um!

Desafio 1
JavaScript
function findElement(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
Desafio 2
JavaScript
function printMatrix(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length; // Suponha uma matriz quadrada N x N

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            console.log(matrix[i][j]);
        }
    }
}
Desafio 3
JavaScript
function stepDown(n) {
    let count = 0;
    while (n > 1) {
        n = Math.floor(n / 2);
        count++;
    }
    return count;
}
Qual é a complexidade Big-O de cada um (1, 2 e 3)? Pode responder na ordem!