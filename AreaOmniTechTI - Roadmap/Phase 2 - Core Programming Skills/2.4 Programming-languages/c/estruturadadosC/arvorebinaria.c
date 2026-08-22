#include <stdio.h>
#include <stdlib.h>

// Definição do nó da árvore
struct No {
    int dado;
    struct No* esquerda;
    struct No* direita;
};

// Criação de um novo nó
struct No* novoNo(int valor) {
    struct No* temp = (struct No*)malloc(sizeof(struct No));
    temp->dado = valor;
    temp->esquerda = temp->direita = NULL;
    return temp;
}

// Inserir um valor na árvore
struct No* inserir(struct No* raiz, int valor) {
    if (raiz == NULL) return novoNo(valor);

    if (valor < raiz->dado)
        raiz->esquerda = inserir(raiz->esquerda, valor);
    else if (valor > raiz->dado)
        raiz->direita = inserir(raiz->direita, valor);

    return raiz;
}

// Percorrer a árvore em ordem
void emOrdem(struct No* raiz) {
    if (raiz != NULL) {
        emOrdem(raiz->esquerda);
        printf("%d ", raiz->dado);
        emOrdem(raiz->direita);
    }
}

int main() {
    struct No* raiz = NULL;

    raiz = inserir(raiz, 50);
    inserir(raiz, 30);
    inserir(raiz, 70);
    inserir(raiz, 20);
    inserir(raiz, 40);
    inserir(raiz, 60);
    inserir(raiz, 80);

    printf("Árvore em ordem: ");
    emOrdem(raiz);
    printf("\n");

    return 0;
}
