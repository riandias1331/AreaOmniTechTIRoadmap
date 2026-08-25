Conceito de escopo de variáveis em C.
 
Diferença entre variáveis locais, variáveis globais e parâmetros formais.
 
Utilização de variáveis locais dentro de sub-rotinas.
 
Acesso e modificação de variáveis globais em todo o programa.
 
Importância dos parâmetros formais como variáveis locais.
 
Passagem de parâmetros por valor e por referência.
 
Declaração e uso de protótipos de funções.
 
Manipulação de vetores através de passagem por referência.
 
Implementação prática de funções para cálculo e manipulação de dados.
 
Práticas recomendadas para organização e modularidade do código em C.

#include <stdio.h>

// Global variable
int globalVar = 10;

// Function prototype
void modifyGlobalVar();
void localVarExample();
void parameterExample(int param);
void referenceExample(int *param);

int main() {
    printf("Initial globalVar: %d\n", globalVar);
    modifyGlobalVar();
    printf("Modified globalVar: %d\n", globalVar);

    localVarExample();

    int value = 5;
    printf("Initial value: %d\n", value);
    parameterExample(value);
    printf("Value after parameterExample: %d\n", value);

    referenceExample(&value);
    printf("Value after referenceExample: %d\n", value);

    return 0;
}

void modifyGlobalVar() {
    globalVar = 20;
}

void localVarExample() {
    // Local variable
    int localVar = 30;
    printf("localVar inside localVarExample: %d\n", localVar);
}

void parameterExample(int param) {
    param = 50;
    printf("param inside parameterExample: %d\n", param);
}

void referenceExample(int *param) {
    *param = 100;
    printf("param inside referenceExample: %d\n", *param);
}