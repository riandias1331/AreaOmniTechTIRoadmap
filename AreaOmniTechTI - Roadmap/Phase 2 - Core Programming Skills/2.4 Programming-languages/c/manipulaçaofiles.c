#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *arquivo;
    char linha[100];
    
    // Escrevendo em um arquivo
    arquivo = fopen("exemplo.txt", "w");
    if(arquivo == NULL) {
        printf("Erro ao abrir arquivo para escrita\n");
        return 1;
    }
    
    fprintf(arquivo, "Linha 1\n");
    fprintf(arquivo, "Linha 2\n");
    fprintf(arquivo, "Linha 3\n");
    
    fclose(arquivo);
    printf("Arquivo escrito com sucesso\n");
    
    // Lendo de um arquivo
    arquivo = fopen("exemplo.txt", "r");
    if(arquivo == NULL) {
        printf("Erro ao abrir arquivo para leitura\n");
        return 1;
    }
    
    printf("\nConteúdo do arquivo:\n");
    while(fgets(linha, sizeof(linha), arquivo) != NULL) {
        printf("%s", linha);
    }
    
    fclose(arquivo);
    
    // Trabalhando com arquivos binários
    struct Pessoa {
        char nome[50];
        int idade;
    };
    
    struct Pessoa p1 = {"Alice", 25};
    struct Pessoa p2;
    
    arquivo = fopen("dados.bin", "wb");
    if(arquivo == NULL) {
        printf("Erro ao abrir arquivo binário para escrita\n");
        return 1;
    }
    
    fwrite(&p1, sizeof(struct Pessoa), 1, arquivo);
    fclose(arquivo);
    
    arquivo = fopen("dados.bin", "rb");
    if(arquivo == NULL) {
        printf("Erro ao abrir arquivo binário para leitura\n");
        return 1;
    }
    
    fread(&p2, sizeof(struct Pessoa), 1, arquivo);
    printf("\nDados lidos do arquivo binário: %s, %d anos\n", 
           p2.nome, p2.idade);
    
    fclose(arquivo);
    
    return 0;
}