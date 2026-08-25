#include <stdio.h>

// Pergunta 1: Qual a estrutura de dados que sempre retira o elemento inserido primeiro?
// Explicação: Uma fila segue o princípio FIFO (First-In, First-Out).
typedef struct {
    int elementos[100];
    int inicio, fim;
} Fila;

void enqueue(Fila *fila, int valor) {
    fila->elementos[fila->fim++] = valor;
}

int dequeue(Fila *fila) {
    return fila->elementos[fila->inicio++];
}

// Pergunta 2: Sobre listas duplamente encadeadas, qual afirmação está correta?
// Explicação: Cada nó usa o dobro do número de campos ponteiro de uma lista simplesmente encadeada.
typedef struct No {
    int dado;
    struct No *prox;
    struct No *ant;
} NoDuplo;

// Pergunta 3: Como fica a configuração final da fila após um processo de inserir dados em uma fila e depois em uma pilha?
// Explicação: A fila fica com os elementos em ordem invertida dos dados de entrada.
void inverterFila(Fila *fila) {
    int temp[100];
    int i, j = fila->fim - 1;
    for (i = fila->inicio; i < fila->fim; i++) {
        temp[j--] = fila->elementos[i];
    }
    for (i = fila->inicio; i < fila->fim; i++) {
        fila->elementos[i] = temp[i];
    }
}

// Pergunta 4: Qual estrutura de dados possui uma coleção ordenada com busca baseada no deslocamento relativo ao primeiro elemento?
// Explicação: Lista encadeada permite busca baseada no deslocamento relativo ao primeiro elemento.
typedef struct NoSimples {
    int dado;
    struct NoSimples *prox;
} NoSimples;

// Pergunta 5: Qual algoritmo de ordenação tem complexidade de tempo O(nlogn) no pior caso?
// Explicação: O Merge Sort divide recursivamente a lista até ordenar suas partes.
void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
    }
}

// Pergunta 6: Qual das opções é um algoritmo de ordenação?
// Explicação: O Bubble Sort percorre repetidamente a lista e troca elementos adjacentes.
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

// Pergunta 8: O que significa que uma Árvore AVL é auto-balanceada?
// Explicação: As alturas das duas subárvores a partir de cada nó diferem no máximo em uma unidade.
typedef struct NoAVL {
    int dado;
    struct NoAVL *esq, *dir;
    int altura;
} NoAVL;

// Pergunta 9: Qual a sequência correta do percurso em pós-ordem de uma árvore binária de busca?
// Explicação: Pós-ordem visita a subárvore esquerda, depois a direita e então a raiz.
void posOrdem(NoAVL *raiz) {
    if (raiz != NULL) {
        posOrdem(raiz->esq);
        posOrdem(raiz->dir);
        printf("%d ", raiz->dado);
    }
}

// Pergunta 10: Qual característica correta de uma árvore de pesquisa?
// Explicação: Não é necessário indexar os registros.
typedef struct NoArvore {
    int chave;
    struct NoArvore *esq, *dir;
} NoArvore;

// Função principal
int main() {
    printf("===== Simulado Estrutura de Dados =====\n");

    // Teste das funções implementadas
    Fila fila = {{0}, 0, 0};
    enqueue(&fila, 10);
    enqueue(&fila, 20);
    printf("Primeiro elemento removido da fila: %d\n", dequeue(&fila));

    int arr[] = {5, 2, 8, 1};
    bubbleSort(arr, 4);
    printf("Array ordenado: %d %d %d %d\n", arr[0], arr[1], arr[2], arr[3]);

    printf("\n===== Fim do Simulado =====\n");
    return 0;
}
