#include <stdio.h>
#include <string.h>

// Definição de estrutura
struct Pessoa {
    char nome[50];
    int idade;
    float altura;
};

// Typedef para simplificar
typedef struct {
    char rua[100];
    int numero;
    char cidade[50];
} Endereco;

int main() {
    // Declaração e inicialização de estrutura
    struct Pessoa pessoa1;
    strcpy(pessoa1.nome, "Maria");
    pessoa1.idade = 25;
    pessoa1.altura = 1.65f;
    
    printf("Pessoa 1: %s, %d anos, %.2fm\n", 
           pessoa1.nome, pessoa1.idade, pessoa1.altura);
    
    // Inicialização direta
    struct Pessoa pessoa2 = {"João", 30, 1.80f};
    printf("Pessoa 2: %s, %d anos, %.2fm\n", 
           pessoa2.nome, pessoa2.idade, pessoa2.altura);
    
    // Usando typedef
    Endereco end1 = {"Rua Principal", 123, "São Paulo"};
    printf("Endereço: %s, %d, %s\n", 
           end1.rua, end1.numero, end1.cidade);
    
    // Array de estruturas
    struct Pessoa pessoas[3] = {
        {"Ana", 22, 1.60f},
        {"Carlos", 35, 1.75f},
        {"Beatriz", 28, 1.68f}
    };
    
    printf("\nLista de pessoas:\n");
    for(int i = 0; i < 3; i++) {
        printf("%s: %d anos\n", pessoas[i].nome, pessoas[i].idade);
    }
    
    return 0;
}