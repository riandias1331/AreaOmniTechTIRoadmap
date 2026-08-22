using System;

namespace Hello
{
    class Condicionais
    {
        static void Main(string[] args) // Exemplo de uso de condicionais
        {
            int idade = 17;

            if (idade >= 18)
            {
                Console.WriteLine("Maior de idade");
            }
            else
            {
                Console.WriteLine("Menor de idade");
            }

            // if/else if/else:
            int nota = 7;

            if (nota >= 7)
            {
                Console.WriteLine("Aprovado");
            }
            else if (nota >= 5)
            {
                Console.WriteLine("Recuperação");
            }
            else
            {
                Console.WriteLine("Reprovado");
            }

            // swich é uma alternativa ao if/else if/else:
            string diaDaSemana = "Segunda";
            switch (diaDaSemana)
            {
                case "Segunda":
                    Console.WriteLine("Hoje é segunda-feira");
                    break;
                case "Terça":
                    Console.WriteLine("Hoje é terça-feira");
                    break;
                case "Quarta":
                    Console.WriteLine("Hoje é quarta-feira");
                    break;
                case "Quinta":
                    Console.WriteLine("Hoje é quinta-feira");
                    break;
                case "Sexta":
                    Console.WriteLine("Hoje é sexta-feira");
                    break;
                default:
                    Console.WriteLine("Dia inválido");
                    break;
            }

            // Operadores condicionais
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






