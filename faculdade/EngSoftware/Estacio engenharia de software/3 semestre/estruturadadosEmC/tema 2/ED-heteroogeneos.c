#include <stdio.h>
#include <string.h>

// Definição de uma estrutura de dados heterogênea
struct Pessoa {
    char nome[50];
    int idade;
    float altura;
};

int main() {
    // Declaração e inicialização de uma variável do tipo Pessoa
    struct Pessoa pessoa1;

    // Atribuição de valores aos campos da estrutura
    strcpy(pessoa1.nome, "João");
    pessoa1.idade = 30;
    pessoa1.altura = 1.75;

    // Exibição dos valores armazenados na estrutura
    printf("Nome: %s\n", pessoa1.nome);
    printf("Idade: %d\n", pessoa1.idade);
    printf("Altura: %.2f\n", pessoa1.altura);

    return 0;
}