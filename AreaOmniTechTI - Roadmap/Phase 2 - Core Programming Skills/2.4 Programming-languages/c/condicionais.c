#include  <stdio.h>
    int main () {

        // Estruturas condicionais
        if (a > b) {
            printf("a é maior que b\n");
        } else {
            printf("a não é maior que b\n");
        }
        
        // Switch-case
        int opcao = 2;
        switch(opcao) {
            case 1:
            printf("Opção 1\n");
            break;
            case 2:
            printf("Opção 2\n");
            break;
            default:
            printf("Opção inválida\n");
        }
        
        // Loops
        printf("For loop:\n");
        for(int i = 0; i < 5; i++) {
            printf("%d ", i);
        }
        printf("\n");
        
        printf("While loop:\n");
        int j = 0;
        while(j < 5) {
            printf("%d ", j);
            j++;
        }
        printf("\n");
        
        printf("Do-while loop:\n");
        int k = 0;
        do {
            printf("%d ", k);
            k++;
        } while(k < 5);
        printf("\n");
        
        return 0; 
}