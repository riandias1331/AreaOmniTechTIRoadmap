#include <stdio.h>
#include <string.h>

int main() {
    // Arrays
    int numeros[5] = {1, 2, 3, 4, 5};
    
    printf("Array de inteiros:\n");
    for(int i = 0; i < 5; i++) {
        printf("%d ", numeros[i]);
    }
    printf("\n");
    
    // Strings (arrays de caracteres)
    char nome[20] = "João";
    char sobrenome[] = "Silva";
    
    printf("Nome: %s\n", nome);
    printf("Sobrenome: %s\n", sobrenome);
    
    // Manipulação de strings
    strcat(nome, " ");
    strcat(nome, sobrenome);
    printf("Nome completo: %s\n", nome);
    
    printf("Tamanho do nome: %lu\n", strlen(nome));
    
    // Comparação de strings
    if(strcmp(nome, "João Silva") == 0) {
        printf("Nomes iguais\n");
    } else {
        printf("Nomes diferentes\n");
    }
    
    return 0;
}