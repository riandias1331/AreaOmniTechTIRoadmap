#include <stdio.h>

// Função principal do programa
int main() {
    // Declaração de uma variável inteira
    int numero;

    // Exibe uma mensagem para o usuário
    printf("Digite um numero inteiro: ");

    // Lê um número inteiro fornecido pelo usuário
    scanf("%d", &numero);

    // Exibe o número fornecido pelo usuário
    printf("Você digitou: %d\n", numero);

    // Retorna 0 para indicar que o programa terminou com sucesso
    return 0;
}