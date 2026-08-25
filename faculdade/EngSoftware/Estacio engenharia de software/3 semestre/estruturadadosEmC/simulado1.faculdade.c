#include <stdio.h>

// Pergunta: Para liberar um bloco de memória previamente alocado dinamicamente em C, qual função usar?
// Explicação: A função free() desaloca a memória reservada por malloc(), calloc() ou realloc().
void liberarMemoria(void *ptr) {
    free(ptr);
}

// Pergunta: Qual tipo de dado em C é mais adequado para representar posições tridimensionais?
// Explicação: Uma struct permite agrupar coordenadas x, y e z para representar posições tridimensionais.
typedef struct {
    float x, y, z;
} Posicao3D;

// Pergunta: Qual estrutura é mais apropriada para armazenar detalhes de um livro?
// Explicação: Uma struct agrupa diferentes atributos como título, autor e ano de publicação.
typedef struct {
    char titulo[100];
    char autor[50];
    int anoPublicacao;
    int statusEmprestimo;
} Livro;

// Pergunta: Como acessar os membros de uma estrutura em C?
// Explicação: O operador ponto (.) permite acessar membros individuais de uma struct.
void atualizarQuantidade(int *quantidade, int novoValor) {
    *quantidade = novoValor;
}

// Pergunta: Como funciona uma estrutura FIFO?
// Explicação: FIFO significa First-In, First-Out, onde os elementos seguem a ordem de chegada.
typedef struct Node {
    int dado;
    struct Node *prox;
} Node;

void enfileirar(Node **inicio, int valor) {
    Node *novo = (Node *)malloc(sizeof(Node));
    novo->dado = valor;
    novo->prox = NULL;

    if (*inicio == NULL) {
        *inicio = novo;
    } else {
        Node *temp = *inicio;
        while (temp->prox != NULL) {
            temp = temp->prox;
        }
        temp->prox = novo;
    }
}

// Pergunta: Qual será a saída correta do código?
// Explicação: O formato %.6lf em printf imprime um número com seis casas decimais.
void imprimirValor(double valor) {
    printf("Valor total: %.6lf\n", valor);
}

// Pergunta: O que é modularização?
// Explicação: Modularização divide um programa em subprogramas individuais, facilitando manutenção.
void moduloExemplo() {
    printf("Este é um exemplo de função modularizada.\n");
}

// Pergunta: Qual tipo de variável pode ser acessada em qualquer escopo?
// Explicação: Variável global é acessível por todo o programa.
int global_var = 10;

// Pergunta: Qual função do cabeçalho <stdio.h> exibe informações na tela?
// Explicação: A função printf() permite formatar e exibir informações na saída padrão.
void imprimirMensagem() {
    printf("Este é um exemplo de uso do printf().\n");
}

// Pergunta: Sobre passagem de parâmetros, quais afirmativas estão corretas?
// Explicação: Passagem por valor cria cópias, passagem por referência permite modificar a variável original.
void passagemPorValor(int num) {
    num = 20;
}

void passagemPorReferencia(int *num) {
    *num = 20;
}

int main() {
    printf("===== Simulado Faculdade =====\n");

    // Chamando funções de exemplo
    double valorExemplo = 9.141517;
    imprimirValor(valorExemplo);

    imprimirMensagem();
    moduloExemplo();

    int numero = 10;
    printf("Valor antes da passagem por valor: %d\n", numero);
    passagemPorValor(numero);
    printf("Valor depois da passagem por valor: %d\n", numero);

    printf("Valor antes da passagem por referência: %d\n", numero);
    passagemPorReferencia(&numero);
    printf("Valor depois da passagem por referência: %d\n", numero);

    printf("\n===== Fim do Simulado =====\n");

    return 0;
}
