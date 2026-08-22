#include <stdio.h>// Inclui funções de entrada/saída padrão


int main() {
    // Tipos de dados básicos
    int inteiro = 10;
    float decimal = 3.14f;
    double decimal_duplo = 3.1415926535;
    char caractere = 'A';
    
    // Modificadores de tipo
    short int pequeno = 32767;
    long int grande = 2147483647L;
    unsigned int positivo = 4000000000U;
    
    // Saída de dados
    printf("Inteiro: %d\n", inteiro);
    printf("Float: %.2f\n", decimal);
    printf("Double: %.10lf\n", decimal_duplo);
    printf("Char: %c\n", caractere);
    printf("Short: %hd\n", pequeno);
    printf("Long: %ld\n", grande);
    printf("Unsigned: %u\n", positivo);
    
    return 0;
}