#include <stdio.h>
#include <stdlib.h>

#define TAMANHO 5

struct Fila {
    int itens[TAMANHO];
    int frente, tras;
};

// Inicializa a fila
void inicializarFila(struct Fila* f) {
    f->frente = -1;
    f->tras = -1;
}

// Adiciona um elemento na fila
void enfileirar(struct Fila* f, int valor) {
    if (f->tras == TAMANHO - 1) {
        printf("A fila está cheia!\n");
        return;
    }
    if (f->frente == -1) f->frente = 0;
    f->itens[++f->tras] = valor;
}

// Remove um elemento da fila
int desenfileirar(struct Fila* f) {
    if (f->frente == -1 || f->frente > f->tras) {
        printf("A fila está vazia!\n");
        return -1;
    }
    return f->itens[f->frente++];
}

// Exibe o primeiro da fila
int primeiro(struct Fila* f) {
    if (f->frente == -1 || f->frente > f->tras) {
        printf("A fila está vazia!\n");
        return -1;
    }
    return f->itens[f->frente];
}

int main() {
    struct Fila f;
    inicializarFila(&f);

    enfileirar(&f, 10);
    enfileirar(&f, 20);
    enfileirar(&f, 30);

    printf("Primeiro da fila: %d\n", primeiro(&f));

    printf("Removendo: %d\n", desenfileirar(&f));
    printf("Novo primeiro: %d\n", primeiro(&f));

    return 0;
}
