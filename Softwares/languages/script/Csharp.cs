using System;



namespace HelloWorld
{
    class Program()
    {
        static void Main(string[] args)
        {
            // Exemplo de declaração e uso de variáveis
            int idade = 30; // Declaração de variável inteira
            string nome = "João"; // Declaração de variável string

            Console.WriteLine($"Nome: {nome}, Idade: {idade}"); // Saída formatada

            // Exemplo de escopo de variáveis
            if (idade > 18)
            {
                string status = "Maior de idade"; // Variável local ao bloco if
                Console.WriteLine(status);
            }

            // Exemplo de constante
            const double PI = 3.14;
            Console.WriteLine($"Valor de PI: {PI}");
        }
    }
}