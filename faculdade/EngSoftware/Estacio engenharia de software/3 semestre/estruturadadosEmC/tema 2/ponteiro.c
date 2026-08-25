#include <stdio.h>

int main() {
    // Na linguagem C, cada variável tem um nome, um tipo, um valor e um endereço. Observe as variáveis a seguir.
    int x = 5;
    char c = 'D';

    // Declaração de ponteiros
    int *pX = &x;
    char *pC = &c;

    // Imprimindo os valores e endereços
    printf("Valor de x: %d\n", x);
    printf("Endereco de x: %p\n", (void*)&x);
    printf("Valor de c: %c\n", c);
    printf("Endereco de c: %p\n", (void*)&c);

    // Usando os ponteiros para acessar os valores
    printf("Valor de x via ponteiro: %d\n", *pX);
    printf("Valor de c via ponteiro: %c\n", *pC);

    return 0;
}

int ** pt2; /*ponteiro para ponteiro do tipo inteiro*/
int * pt1; /*ponteiro para o tipo inteiro*/
int x = 10;

pt2 = &pt1;
pt1 = &x;

*pt1 = 30;
**pt2 = 50;


// aritimetica de ponteiros
/* 4 x sizeof(int) = 16 bytes */

pt = pt + 4;

//
#include < stdio.h >
#include < conio.h >
int main(void)
{
//v_num é a variável que
//será apontada pelo ponteiro
int v_num = 10;

//declaração de variável ponteiro
int *ptr;

//atribuindo o endereço da variável v_num ao ponteiro
ptr = &v_num;

printf("Utilizando ponteiros\n\n");
printf("Conteúdo da variável v_num: %d\n", v_num);
printf("Endereço da variável v_num: %x \n", &v_num);
printf("Conteúdo da variável ponteiro ptr: %x", ptr);

getch();
return(0);
}