// Importa a biblioteca para entrada e saída
incluir <entrada_saida.h>  

// Define uma estrutura chamada Pessoa
estrutura Pessoa {  
    caractere nome[50];  
    inteiro idade;  
};  

// Função que exibe os dados da pessoa
vazio mostrar(estrutura Pessoa p) {  
    mostrar("Nome: %s, Idade: %d\n", p.nome, p.idade);  
}  

// Função principal
inteiro principal() {  
    estrutura Pessoa p1 = {"Rian", 19};  
    mostrar(p1);  
    retornar 0;  
}  


// ###################

// Incluir a biblioteca padrão de entrada/saída
#include <stdio.h>

// Definir uma estrutura para representar uma Pessoa
struct Pessoa {
    char nome[50];
    int idade;
    float altura;
};

// Função principal
int principal() {
    // Criar uma variável do tipo Pessoa
    struct Pessoa pessoa1;
    
    // Atribuir valores aos campos
    strcpy(pessoa1.nome, "João Silva");
    pessoa1.idade = 30;
    pessoa1.altura = 1.75;
    
    // Imprimir os dados da pessoa
    imprimir("Nome: %s\n", pessoa1.nome);
    imprimir("Idade: %d anos\n", pessoa1.idade);
    imprimir("Altura: %.2f metros\n", pessoa1.altura);
    
    retornar 0;
}