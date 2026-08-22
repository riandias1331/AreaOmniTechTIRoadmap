#include <stdio.h>

// Protótipo das funções
int soma(int a, int b);
void incrementa(int *x);
void imprime_array(int arr[], int tamanho);

int main() {
    // Chamada de função simples
    int resultado = soma(5, 3);
    printf("5 + 3 = %d\n", resultado);
    
    // Passagem por referência
    int valor = 10;
    printf("Antes do incremento: %d\n", valor);
    incrementa(&valor);
    printf("Depois do incremento: %d\n", valor);
    
    // Passagem de array para função
    int numeros[] = {1, 2, 3, 4, 5};
    imprime_array(numeros, 5);
    
    return 0;
}

// Definição das funções
int soma(int a, int b) {
    return a + b;
}

void incrementa(int *x) {
    (*x)++;
}

void imprime_array(int arr[], int tamanho) {
    printf("Array: ");
    for(int i = 0; i < tamanho; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}