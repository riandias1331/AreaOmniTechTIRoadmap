// laços de repetição
using System;
namespace HelloWorld
{
    class Program
    {
        static void Main(string[] args)
        {
            // For: repete um bloco de código um número fixo de vezes
            for (int i = 0; i < 5; i++)
            {
                Console.WriteLine($"For: {i}");
            }

            // While: repete enquanto a condição for verdadeira
            int j = 0;
            while (j < 3)
            {
                Console.WriteLine($"While: {j}");
                j++;
            }

            // Do-while: executa pelo menos uma vez
            int k = 0;
            do
            {
                Console.WriteLine($"Do-While: {k}");
                k++;
            } while (k < 2);

            // foreach: itera sobre coleções (arrays, listas, etc.)
            string[] frutas = { "Maçã", "Banana", "Laranja"
            };
            Console.WriteLine("Foreach:");
            foreach (string fruta in frutas)
            {
                Console.WriteLine(fruta);
            }
            // Break: interrompe o laço
            for (int l = 0; l < 5; l++)

            {
                if (l == 3)
                {
                    Console.WriteLine("Break no laço For");
                    break; // Interrompe o laço quando l for igual a 3
                }
                Console.WriteLine($"For com Break: {l}");
            }
        }
    }
}