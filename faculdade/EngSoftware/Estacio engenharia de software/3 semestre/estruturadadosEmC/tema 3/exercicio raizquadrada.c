#include <stdio.h>
#include <math.h>
#include <stdlib.h>
#include <time.h>

// Função para calcular a raiz quadrada de um número
double calcularRaizQuadrada(double numero) {
    return sqrt(numero);
}

// Função para converter um número para uma string
void converterNumeroParaString(int numero, char *str) {
    sprintf(str, "%d", numero);
}

// Função para obter a data e hora atual
void obterDataHoraAtual(char *dataHora) {
    time_t t = time(NULL);
    struct tm tm = *localtime(&t);
    sprintf(dataHora, "%02d-%02d-%04d %02d:%02d:%02d", tm.tm_mday, tm.tm_mon + 1, tm.tm_year + 1900, tm.tm_hour, tm.tm_min, tm.tm_sec);
}

int main() {
    double numero;
    printf("Digite um número para calcular a raiz quadrada: ");
    scanf("%lf", &numero);

    double raizQuadrada = calcularRaizQuadrada(numero);
    printf("A raiz quadrada de %.2f é %.2f\n", numero, raizQuadrada);

    int numeroParaConverter;
    printf("Digite um número para converter para string: ");
    scanf("%d", &numeroParaConverter);

    char str[50];
    converterNumeroParaString(numeroParaConverter, str);
    printf("O número convertido para string é: %s\n", str);

    char dataHora[100];
    obterDataHoraAtual(dataHora);
    printf("A data e hora atual é: %s\n", dataHora);

    return 0;
}