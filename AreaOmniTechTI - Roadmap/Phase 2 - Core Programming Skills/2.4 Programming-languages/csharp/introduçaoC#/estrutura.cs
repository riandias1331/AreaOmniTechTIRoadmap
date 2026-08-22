// Importa funcionalidades básicas do .NET, como tipos primitivos, manipulação de datas, etc.
using System;

// Importa coleções genéricas, como List<T>, Dictionary<TKey, TValue>, etc.
using System.Collections.Generic;

// Importa funcionalidades para consultas LINQ (Language Integrated Query), que permitem manipular coleções de dados de forma declarativa.
using System.Linq;

// Importa classes para manipulação de texto, como StringBuilder.
using System.Text;

// Importa funcionalidades para programação assíncrona e paralela, como Task e Parallel.
using System.Threading.Tasks;

// Importa funcionalidades de entrada e saída, como leitura e escrita de arquivos.
using System.IO;

// Importa funcionalidades de rede, como HttpClient para fazer requisições HTTP.
using System.Net.Http;

namespace HelloWorld
{
    class Program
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