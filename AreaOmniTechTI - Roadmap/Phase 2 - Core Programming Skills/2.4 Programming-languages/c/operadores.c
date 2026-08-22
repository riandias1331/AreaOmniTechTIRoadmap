#include <stdio.h>

int main() {
    int a = 10, b = 3;
    
    // Operadores aritméticos
    printf("a + b = %d\n", a + b);
    printf("a - b = %d\n", a - b);
    printf("a * b = %d\n", a * b);
    printf("a / b = %d\n", a / b); // Divisão inteira
    printf("a %% b = %d\n", a % b); // Resto da divisão
    
    // Operadores de comparação
    printf("a == b? %d\n", a == b);
    printf("a != b? %d\n", a != b);
    printf("a > b? %d\n", a > b);
    
    // Operadores lógicos
    printf("a > 5 && b < 5? %d\n", a > 5 && b < 5);
    printf("a > 5 || b > 5? %d\n", a > 5 || b > 5);
    printf("!(a == b)? %d\n", !(a == b));
    

}