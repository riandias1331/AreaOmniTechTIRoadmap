#include <stdio.h>

//
1   funcao < nome-de-função >
2       [( < sequência-declarações-de-parâmetros >)]: < tipo-de-dado >
3       var
4       // Seção de Declarações Internas
5       inicio
6       // Seção de Comandos
7   fimfuncao		

// Function to add two integers
int add(int a, int b) {
    return a + b;
}

// Function to subtract two integers
int subtract(int a, int b) {
    return a - b;
}

// Function to multiply two integers
int multiply(int a, int b) {
    return a * b;
}

// Function to divide two integers
float divide(int a, int b) {
    if (b != 0) {
        return (float)a / b;
    } else {
        printf("Error: Division by zero\n");
        return 0.0;
    }
}

int main() {
    int num1 = 10, num2 = 5;

    printf("Addition: %d\n", add(num1, num2));
    printf("Subtraction: %d\n", subtract(num1, num2));
    printf("Multiplication: %d\n", multiply(num1, num2));
    printf("Division: %.2f\n", divide(num1, num2));

    return 0;
}

#include <math.h>

// Function to calculate the square root of a number
double calculate_sqrt(double num) {
    if (num >= 0) {
        return sqrt(num);
    } else {
        printf("Error: Cannot calculate the square root of a negative number\n");
        return -1.0;
    }
}

int main() {
    int num1 = 10, num2 = 5;
    double num3;

    printf("Addition: %d\n", add(num1, num2));
    printf("Subtraction: %d\n", subtract(num1, num2));
    printf("Multiplication: %d\n", multiply(num1, num2));
    printf("Division: %.2f\n", divide(num1, num2));

    printf("Enter a number to calculate its square root: ");
    scanf("%lf", &num3);
    printf("Square Root: %.2f\n", calculate_sqrt(num3));

    return 0;
}
//
