#include <stdio.h>

int main() {
    char name[50];
    int age;

    // Input
    printf("Enter your name: ");
    fgets(name, sizeof(name), stdin);  // Read string input

    printf("Enter your age: ");
    scanf("%d", &age);  // Read integer input

    // Output
    printf("Name: %s", name);
    printf("Age: %d\n", age);

    return 0;
}