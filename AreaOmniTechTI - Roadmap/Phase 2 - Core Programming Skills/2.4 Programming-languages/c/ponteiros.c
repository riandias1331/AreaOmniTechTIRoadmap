#include <stdio.h>
#include <stdlib.h>

int main() {
    int x = 10;
    int *ptr = &x;
    
    printf("Valor de x: %d\n", x);
    printf("Endereço de x: %p\n", (void*)&x);
    printf("Valor de ptr: %p\n", (void*)ptr);
    printf("Valor apontado por ptr: %d\n", *ptr);
    
    // Modificando o valor através do ponteiro
    *ptr = 20;
    printf("Novo valor de x: %d\n", x);
    
    // Alocação dinâmica de memória
    int *array = (int*)malloc(5 * sizeof(int));
    if(array == NULL) {
        printf("Falha na alocação de memória\n");
        return 1;
    }
    
    for(int i = 0; i < 5; i++) {
        array[i] = i * 10;
    }
    
    printf("Array alocado dinamicamente:\n");
    for(int i = 0; i < 5; i++) {
        printf("%d ", array[i]);
    }
    printf("\n");
    
    // Liberando memória alocada
    free(array);
    
    return 0;
}






// Enumeração
typedef enum {
    SEGUNDA,
    TERCA,
    QUARTA,
    QUINTA,
    SEXTA,
    SABADO,
    DOMINGO
} DiaSemana;

// Ponteiros para funções
int soma(int a, int b) {
    return a + b;
}

int subtracao(int a, int b) {
    return a - b;
}

int operacao(int a, int b, int (*funcao)(int, int)) {
    return funcao(a, b);
}

int main() {
    // Usando enumeração
    DiaSemana hoje = QUARTA;
    
    printf("Hoje é: ");
    switch(hoje) {
        case SEGUNDA: printf("Segunda-feira\n"); break;
        case TERCA: printf("Terça-feira\n"); break;
        case QUARTA: printf("Quarta-feira\n"); break;
        case QUINTA: printf("Quinta-feira\n"); break;
        case SEXTA: printf("Sexta-feira\n"); break;
        case SABADO: printf("Sábado\n"); break;
        case DOMINGO: printf("Domingo\n"); break;
    }
    
    // Ponteiros para funções
    int (*ptr_funcao)(int, int) = soma;
    printf("5 + 3 = %d\n", ptr_funcao(5, 3));
    
    ptr_funcao = subtracao;
    printf("5 - 3 = %d\n", ptr_funcao(5, 3));
    
    // Passando função como parâmetro
    printf("Operação soma: %d\n", operacao(10, 5, soma));
    printf("Operação subtração: %d\n", operacao(10, 5, subtracao));
    
    return 0;
}