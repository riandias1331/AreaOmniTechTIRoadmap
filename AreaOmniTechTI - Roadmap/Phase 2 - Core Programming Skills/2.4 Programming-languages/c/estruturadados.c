#include <stdio.h>
#include <stdlib.h>

// Estrutura para lista encadeada
typedef struct No {
    int valor;
    struct No *proximo;
} No;

// Função para inserir no início da lista
void inserir_inicio(No **cabeca, int valor) {
    No *novo = (No*)malloc(sizeof(No));
    novo->valor = valor;
    novo->proximo = *cabeca;
    *cabeca = novo;
}

// Função para imprimir a lista
void imprimir_lista(No *cabeca) {
    No *atual = cabeca;
    printf("Lista: ");
    while(atual != NULL) {
        printf("%d -> ", atual->valor);
        atual = atual->proximo;
    }
    printf("NULL\n");
}

// Função para liberar a memória da lista
void liberar_lista(No *cabeca) {
    No *atual = cabeca;
    while(atual != NULL) {
        No *temp = atual;
        atual = atual->proximo;
        free(temp);
    }
}

int main() {
    No *lista = NULL;
    
    inserir_inicio(&lista, 3);
    inserir_inicio(&lista, 2);
    inserir_inicio(&lista, 1);
    
    imprimir_lista(lista);
    
    liberar_lista(lista);
    
    return 0;
}