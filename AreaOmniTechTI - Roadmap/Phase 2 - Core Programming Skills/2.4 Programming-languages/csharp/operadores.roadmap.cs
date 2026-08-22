using System;

namespace ExplicacaoOperadores
{
    class Program
    {
        static void Main(string[] args)
        {
            // OPERADORES ARITMÉTICOS
            int a = 10;
            int b = 3;
            Console.WriteLine("Operadores Aritméticos:");
            Console.WriteLine($"a + b = {a + b}"); // Soma
            Console.WriteLine($"a - b = {a - b}"); // Subtração
            Console.WriteLine($"a * b = {a * b}"); // Multiplicação
            Console.WriteLine($"a / b = {a / b}"); // Divisão inteira
            Console.WriteLine($"a % b = {a % b}"); // Módulo (resto da divisão)
            Console.WriteLine();

            // OPERADORES LÓGICOS
            bool x = true;
            bool y = false;
            Console.WriteLine("Operadores Lógicos:");
            Console.WriteLine($"x && y = {x && y}"); // E lógico (AND)
            Console.WriteLine($"x || y = {x || y}"); // OU lógico (OR)
            Console.WriteLine($"!x = {!x}");         // NÃO lógico (NOT)
            Console.WriteLine();

            // OPERADORES CONDICIONAIS (RELACIONAIS)
            Console.WriteLine("Operadores Condicionais (Relacionais):");
            Console.WriteLine($"a == b: {a == b}"); // Igualdade
            Console.WriteLine($"a != b: {a != b}"); // Diferença
            Console.WriteLine($"a > b: {a > b}");   // Maior que
            Console.WriteLine($"a < b: {a < b}");   // Menor que
            Console.WriteLine($"a >= b: {a >= b}"); // Maior ou igual
            Console.WriteLine($"a <= b: {a <= b}"); // Menor ou igual
            Console.WriteLine();

            // EXEMPLO DE USO EM CONDICIONAL
            Console.WriteLine("Exemplo de uso em condicional:");
            if (a > b && x)
            {
                Console.WriteLine("a é maior que b E x é verdadeiro");
            }
            else if (a == b || y)
            {
                Console.WriteLine("a é igual a b OU y é verdadeiro");
            }
            else
            {
                Console.WriteLine("Nenhuma condição satisfeita");
            }

            int a = 10;
            int b = 20;
            if (a > b)
            {
                Console.WriteLine("A é maior que B");
            }
            else if (a < b)
            {
                Console.WriteLine("A é menor que B");
            }
            else
            {
                Console.WriteLine("A é igual a B");
            }
        }
    }
}