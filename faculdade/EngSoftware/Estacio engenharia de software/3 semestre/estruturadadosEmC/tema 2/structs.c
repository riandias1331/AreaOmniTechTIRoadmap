#include <stdio.h>
#include <string.h>

// Definindo uma estrutura para representar uma pessoa
struct Pessoa {
    char nome[50];
    int idade;
    float altura;
};

int main() {
    // Declarando e inicializando uma variável do tipo struct Pessoa
    struct Pessoa pessoa1;

    // Atribuindo valores aos campos da estrutura
    strcpy(pessoa1.nome, "João");
    pessoa1.idade = 30;
    pessoa1.altura = 1.75;

    // Exibindo os valores dos campos da estrutura
    printf("Nome: %s\n", pessoa1.nome);
    printf("Idade: %d\n", pessoa1.idade);
    printf("Altura: %.2f\n", pessoa1.altura);

    return 0;
}


//
struct identificador {  
	tipo variável; tipo variável;
	tipo variável; 
	tipo variável;
};


struct endereco { 
	char rua[50];
	char numero[5];
	char CEP[8];
	char bairro[30];
};

struct Carro {
    char marca[50];
    char modelo[50];
    int ano;
    float preco;
};

// Definindo uma estrutura para representar um aluno especial'
    struct aluno_especial {
        int codigo;
        char nome[50];
        float nota;
    };

    int main() {
        // Declarando e inicializando uma variável do tipo struct aluno_especial
        struct aluno_especial aluno1;
        aluno1.codigo = 123;
        strcpy(aluno1.nome, "Maria");
        aluno1.nota = 9.5;

        // Exibindo os valores dos campos da estrutura
        printf("Codigo: %d\n", aluno1.codigo);
        printf("Nome: %s\n", aluno1.nome);
        printf("Nota: %.2f\n", aluno1.nota);

        // Usando um ponteiro para a estrutura
        struct aluno_especial *ptr_aluno;
        ptr_aluno = &aluno1;

        // Acessando e manipulando os campos usando o ponteiro
        ptr_aluno->codigo = 456;
        strcpy(ptr_aluno->nome, "Carlos");
        ptr_aluno->nota = 8.7;

        // Exibindo os valores dos campos da estrutura após manipulação via ponteiro
        printf("Codigo: %d\n", ptr_aluno->codigo);
        printf("Nome: %s\n", ptr_aluno->nome);
        printf("Nota: %.2f\n", ptr_aluno->nota);

        return 0;
    }

// cadastro de alunos em struct
    // #include <stdio.h>
    // #include <string.h>
    struct Aluno {
        char nome[50];
        int idade;
        int matricula;
        char curso[30];
    }; 
    int main() {
        int i;
        struct Aluno alunos[3]; // Array de structs para armazenar 3 alunos

        // Cadastrando dados de alunos
        strcpy(alunos[0].nome, "Sergio Silva");
        alunos[0].idade = 16;
        alunos[0].matricula = 1001;
        strcpy(alunos[0].curso, "Matematica");

        strcpy(alunos[1].nome, "Julia Pereira");
        alunos[1].idade = 17;
        alunos[1].matricula = 1002;
        strcpy(alunos[1].curso, "Fisica");

        strcpy(alunos[2].nome, "Joao Souza");
        alunos[2].idade = 18;
        alunos[2].matricula = 1003;
        strcpy(alunos[2].curso, "Quimica");

        // Exibindo dados dos alunos cadastrados
        printf("=== Dados dos Alunos Cadastrados ===\n");
        for (i = 0; i < 3; i++) {
            printf("Aluno %d:\n", i + 1);
            printf("Nome: %s\n", alunos[i].nome);
            printf("Idade: %d\n", alunos[i].idade);
            printf("Matricula: %d\n", alunos[i].matricula);
            printf("Curso: %s\n\n", alunos[i].curso);
        }

        return 0;
    } 

// STRUCTS ALINHADAS
    // #include <stdio.h>

    // Definindo a struct Endereco
    struct Endereco {
        char rua[50];
        int numero;
        char cidade[50];
        char estado[3];
        char cep[10];
    };

    // Definindo a struct Pessoa
    struct Pessoa {
        char nome[50];
        int idade;
        struct Endereco endereco; // Struct aninhada
    };

    int main() {
        // Criando uma instância de Pessoa
        struct Pessoa pessoa;

        // Atribuindo valores aos membros da struct Pessoa
        strcpy(pessoa.nome, "João Silva");
        pessoa.idade = 30;

        // Atribuindo valores aos membros da struct Endereco
        strcpy(pessoa.endereco.rua, "Rua das Flores");
        pessoa.endereco.numero = 123;
        strcpy(pessoa.endereco.cidade, "São Paulo");
        strcpy(pessoa.endereco.estado, "SP");
        strcpy(pessoa.endereco.cep, "12345-678");

        // Exibindo os valores
        printf("Nome: %s\n", pessoa.nome);
        printf("Idade: %d\n", pessoa.idade);
        printf("Endereço: %s, %d, %s, %s, %s\n",
            pessoa.endereco.rua,
            pessoa.endereco.numero,
            pessoa.endereco.cidade,
            pessoa.endereco.estado,
            pessoa.endereco.cep);

        return 0;
    }

// Array em structs
for(i=0; i< 10; i++) {
	strcpy(aluno_nota [i].nome, " NULL");
	strcpy(aluno_nota [i].disciplina = ‘ ‘);
	aluno_nota [i].nota = 0.0;
}