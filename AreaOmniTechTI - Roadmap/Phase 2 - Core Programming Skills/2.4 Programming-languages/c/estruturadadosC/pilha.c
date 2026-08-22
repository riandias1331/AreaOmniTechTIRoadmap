#include <stdio.h>
#include <stdlib.h>

#define TAMANHO 10  // Definindo o tamanho máximo da pilha

struct Pilha {
    int topo;
    int itens[TAMANHO];
};

// Inicializa a pilha
void inicializarPilha(struct Pilha* p) {
    p->topo = -1;
}

// Adiciona um elemento na pilha
void empilhar(struct Pilha* p, int valor) {
    if (p->topo == TAMANHO - 1) {
        printf("A pilha está cheia!\n");
        return;
    }
    p->itens[++p->topo] = valor;
}

// Remove um elemento da pilha
int desempilhar(struct Pilha* p) {
    if (p->topo == -1) {
        printf("A pilha está vazia!\n");
        return -1;
    }
    return p->itens[p->topo--];
}

// Exibe o topo da pilha
int topo(struct Pilha* p) {
    if (p->topo == -1) {
        printf("A pilha está vazia!\n");
        return -1;
    }
    return p->itens[p->topo];
}

int main() {
    struct Pilha p;
    inicializarPilha(&p);

    empilhar(&p, 5);
    empilhar(&p, 10);
    empilhar(&p, 15);

    printf("Topo da pilha: %d\n", topo(&p));

    printf("Removendo: %d\n", desempilhar(&p));
    printf("Novo topo: %d\n", topo(&p));

    return 0;
}
