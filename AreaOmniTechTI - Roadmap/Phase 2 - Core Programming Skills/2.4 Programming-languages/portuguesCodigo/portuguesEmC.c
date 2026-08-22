#include <stdio.h>  

struct Pessoa {  
    char nome[50];  
    int idade;  
};  

void mostrar(struct Pessoa p) {  
    printf("Nome: %s, Idade: %d\n", p.nome, p.idade);  
}  

int main() {  
    struct Pessoa p1 = {"Rian", 19};  
    mostrar(p1);  
    return 0;  
}  
