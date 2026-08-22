using System;

class Program
{
    static void Main()
    {
        // entrada e saída
        Console.WriteLine("Digite sua idade:");
        int idade = Convert.ToInt32(Console.ReadLine()); // Entrada
        Console.WriteLine("Você tem " + idade + " anos."); // Saída
        
        // Declaração de variáveis
        string name = "Rian";
        int age = 19;
        string globalVar = "global";
        consol.WriteLine($"Nome: {name}, Idade: {age}"); // Saída formatada

        // Declaração de variáveis com diferentes palavras-chave
        string globalVar = "Eu sou global";
        string blockVar = "Eu sou local ao bloco";
        const int constantValue = 42;

        // Exibindo as variáveis
        Console.WriteLine(globalVar);  // Saída: Eu sou global
        Console.WriteLine(blockVar);   // Saída: Eu sou local ao bloco
        Console.WriteLine(constantValue);  // Saída: 42

        // Tipos de dados:

        // Number: Representa números, tanto inteiros quanto flutuantes.
        int age2 = 25;

        // String: Representa sequências de caracteres.
        string name2 = "Rian";
        Console.WriteLine($"{name2} tem {name2.Length} letras");

        // Boolean: Representa valores lógicos true ou false.
        bool isStudent = true;
        Console.WriteLine($"{!isStudent}, {!true}, {!false}");

        // null: Representa uma variável que foi declarada, mas não inicializada.
        string undefinedVar = null;

        // null: Representa um valor intencionalmente vazio ou ausente.
        string emptyValue = null;

        // Symbol: Não há um equivalente direto em C#. Pode-se usar strings ou tipos personalizados.

        // BigInt: Representa números inteiros de precisão arbitrária.
        // Em C#, use o tipo `BigInteger` da biblioteca `System.Numerics` para números grandes.
        // System.Numerics.BigInteger bigNumber = new System.Numerics.BigInteger(1234567890123456789012345678901234567890);

        // Escopo
        // Global: Variáveis declaradas fora de qualquer função ou bloco.
        // Local: Variáveis declaradas dentro de um método.

        // Hoisting
        // Em C#, não há hoisting. Variáveis precisam ser declaradas antes de seu uso.
    }
}


public class ProgramVariables
{
    public static void Main(string[] args)
    {
        // Variáveis básicas
        string name = "Rian";
        int age = 19;
        string globalVar = "global";
        Console.WriteLine($"Nome: {name}, Idade: {age}"); // Saída formatada

        // Declaração de variáveis com diferentes palavras-chave
        string localVar = "Eu sou local";
        Console.WriteLine(localVar); // Saída: Eu sou local

        // Variáveis de escopo global e local
        Console.WriteLine(globalVar); // Saída: global

        // bool
        bool isStudent = true;

        // Exemplo de uso de variáveis
        Console.WriteLine($"Nome: {name}, Idade: {age}, Estudante: {isStudent}");

        // Exemplo de uso de variáveis com escopo
        if (age > 18)
        {
            string status = "Maior de idade"; // Variável local ao bloco if
            Console.WriteLine(status);
        }
        else
        {
            string status = "Menor de idade"; // Variável local ao bloco else
            Console.WriteLine(status);
        }

        


    }
}

