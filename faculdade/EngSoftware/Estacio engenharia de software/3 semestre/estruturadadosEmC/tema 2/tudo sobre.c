#include <stdio.h>
#include <stdlib.h>

// Função principal do programa
int main() {
    // Declaração de variáveis
    int a = 10;
    float b = 5.5;
    char c = 'A';

    // Impressão de variáveis
    printf("Valor de a: %d\n", a);
    printf("Valor de b: %.2f\n", b);
    printf("Valor de c: %c\n", c);

    // Estruturas de controle
    if (a > 5) {
        printf("a é maior que 5\n");
    } else {
        printf("a não é maior que 5\n");
    }

    // Laço de repetição for
    for (int i = 0; i < 5; i++) {
        printf("i: %d\n", i);
    }

    // Laço de repetição while
    int count = 0;
    while (count < 5) {
        printf("count: %d\n", count);
        count++;
    }

    // Função com retorno
    int resultado = soma(3, 4);
    printf("Resultado da soma: %d\n", resultado);

    return 0;
}

// Função que soma dois números inteiros
int soma(int x, int y) {
    return x + y;
}