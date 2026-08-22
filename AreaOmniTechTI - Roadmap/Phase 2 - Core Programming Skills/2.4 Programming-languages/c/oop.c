#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// "Classe" base Pessoa
typedef struct Pessoa {
    char *nome;
    int idade;
    void (*apresentar)(struct Pessoa *);
} Pessoa;

void apresentarPessoa(Pessoa *self) {
    printf("Olá, meu nome é %s e tenho %d anos.\n", self->nome, self->idade);
}

Pessoa *newPessoa(const char *nome, int idade) {
    Pessoa *p = malloc(sizeof(Pessoa));
    p->nome = strdup(nome);
    p->idade = idade;
    p->apresentar = apresentarPessoa;
    return p;
}

// "Subclasse" Estudante
typedef struct {
    Pessoa base;       // herança por composição
    char *curso;
} Estudante;

void apresentarEstudante(Pessoa *self) {
    Estudante *e = (Estudante *)self;
    printf("Olá, sou %s, tenho %d anos e estudo %s.\n",
           e->base.nome, e->base.idade, e->curso);
}

Estudante *newEstudante(const char *nome, int idade, const char *curso) {
    Estudante *e = malloc(sizeof(Estudante));
    e->base.nome = strdup(nome);
    e->base.idade = idade;
    e->base.apresentar = apresentarEstudante;  // override
    e->curso = strdup(curso);
    return e;
}

int main() {
    Pessoa *lista[2];
    lista[0] = (Pessoa *)newPessoa("Ana", 30);
    lista[1] = (Pessoa *)newEstudante("Bruno", 22, "Engenharia");

    for (int i = 0; i < 2; i++) {
        lista[i]->apresentar(lista[i]);  // chama a função certa
    }

    // liberar memória omitido por brevidade
    return 0;
}
