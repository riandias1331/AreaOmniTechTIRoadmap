#include <stdio.h>
#include <stdlib.h>

// Definição do nó
struct No {
    int dado;
    struct No* proximo;
};

// Função para adicionar um elemento no início
void adicionarNo(struct No** cabeca, int novoDado) {
    struct No* novoNo = (struct No*)malloc(sizeof(struct No));
    novoNo->dado = novoDado;
    novoNo->proximo = *cabeca;
    *cabeca = novoNo;
}

// Função para imprimir a lista
void imprimirLista(struct No* no) {
    while (no != NULL) {
        printf("%d -> ", no->dado);
        no = no->proximo;
    }
    printf("NULL\n");
}

int main() {
    struct No* cabeca = NULL;

    adicionarNo(&cabeca, 3);
    adicionarNo(&cabeca, 7);
    adicionarNo(&cabeca, 9);

    imprimirLista(cabeca);
    return 0;
}
