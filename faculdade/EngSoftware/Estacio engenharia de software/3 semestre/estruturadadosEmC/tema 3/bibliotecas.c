#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

// Função para demonstrar o uso da biblioteca ctype.h
void exemploCtype() {
    char ch = 'a';
    if (isalpha(ch)) {
        printf("%c é uma letra\n", ch);
    }
    printf("Exemplo de uso da biblioteca ctype.h\n");
}

// Função para demonstrar o uso da biblioteca time.h
void exemploTime() {
    time_t t;
    time(&t);
    printf("Data e hora atual: %s", ctime(&t));
    printf("Exemplo de uso da biblioteca time.h\n");
}

// Função para demonstrar o uso da biblioteca dos.h
void exemploDos() {
    // Nota: A biblioteca dos.h é específica para MS-DOS e não é suportada em sistemas modernos.
    // Este é apenas um exemplo ilustrativo.
    printf("Exemplo de uso da biblioteca dos.h (não suportada em sistemas modernos)\n");
}

// Função para demonstrar o uso da biblioteca stdio.h
void exemploStdio() {
    printf("Exemplo de uso da biblioteca stdio.h\n");
}

// Função para demonstrar o uso da biblioteca stdlib.h
void exemploStdlib() {
    int *ptr = (int*) malloc(sizeof(int) * 5);
    if (ptr == NULL) {
        printf("Erro ao alocar memória\n");
        return;
    }
    for (int i = 0; i < 5; i++) {
        ptr[i] = i * 2;
    }
    for (int i = 0; i < 5; i++) {
        printf("%d ", ptr[i]);
    }
    free(ptr);
    printf("\nExemplo de uso da biblioteca stdlib.h\n");
}

// Função para demonstrar o uso da biblioteca string.h
void exemploString() {
    char str1[20] = "Hello";
    char str2[20] = "World";
    strcat(str1, str2);
    printf("Concatenated string: %s\n", str1);
    printf("Exemplo de uso da biblioteca string.h\n");
}

// Função para demonstrar o uso da biblioteca math.h
void exemploMath() {
    double num = 9.0;
    double result = sqrt(num);
    printf("Square root of %.2f is %.2f\n", num, result);
    printf("Exemplo de uso da biblioteca math.h\n");
}

int main() {
    exemploStdio();
    exemploStdlib();
    exemploString();
    exemploMath();
    return 0;
}

stdio.h

Funções de E/S padrão nos dispositivos stdin, stdout e files.


stdlib.h

Funções de E/S padrão nos dispositivos stdin, stdout e files. Funções para conversão de números em cadeias de caracteres.


ctype.h

Funções para tratamento de caractere.


time.h

Funções para manipulação de horários e datas.


dos.h

Funções de acesso as INT's da BIOS e DOS do MS-DOS.


string.h

Funções de manipulação de strings (TC).


math.h

Funções matemáticas em geral.