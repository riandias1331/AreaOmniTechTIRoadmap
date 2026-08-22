/**
 *  Escreva uma função para gerar os primeiros n números da sequência de Fibonacci.
Explicação: A sequência de Fibonacci é uma série de números onde cada número é a 
soma dos dois anteriores. Você pode usar um loop ou recursão para implementar a função.
 */


// explicacao
function fibonacci(n) {
    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}
