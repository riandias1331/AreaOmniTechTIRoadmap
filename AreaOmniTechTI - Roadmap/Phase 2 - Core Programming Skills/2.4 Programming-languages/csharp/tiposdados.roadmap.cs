using System;
using System.Collections.Generic;

namespace ExplicacaoTiposDeDados
{
    class Program
    {
        static void Main(string[] args)
        {
            // 1. ARRAY
            int[] numeros = new int[3] { 10, 20, 30 };
            Console.WriteLine("Array:");
            foreach (int n in numeros)
                Console.WriteLine(n);

            // 2. LISTA (List<T>)
            List<string> nomes = new List<string> { "Ana", "Bruno", "Carlos" };
            nomes.Add("Diana");
            Console.WriteLine("\nList:");
            foreach (string nome in nomes)
                Console.WriteLine(nome);

            // 3. FILA (Queue<T>)
            Queue<string> fila = new Queue<string>();
            fila.Enqueue("Primeiro");
            fila.Enqueue("Segundo");
            fila.Enqueue("Terceiro");
            Console.WriteLine("\nQueue (Fila):");
            while (fila.Count > 0)
                Console.WriteLine(fila.Dequeue());

            // 4. PILHA (Stack<T>)
            Stack<string> pilha = new Stack<string>();
            pilha.Push("Topo");
            pilha.Push("Meio");
            pilha.Push("Base");
            Console.WriteLine("\nStack (Pilha):");
            while (pilha.Count > 0)
                Console.WriteLine(pilha.Pop());

            // 5. DICIONÁRIO (Dictionary<TKey, TValue>)
            Dictionary<string, int> idades = new Dictionary<string, int>();
            idades["Ana"] = 25;
            idades["Bruno"] = 30;
            Console.WriteLine("\nDictionary (Dicionário):");
            foreach (var par in idades)
                Console.WriteLine($"{par.Key}: {par.Value}");

            // 6. CONJUNTO (HashSet<T>)
            HashSet<int> conjunto = new HashSet<int> { 1, 2, 2, 3, 4 };
            conjunto.Add(4); // Não adiciona duplicado
            Console.WriteLine("\nHashSet (Conjunto):");
            foreach (int valor in conjunto)
                Console.WriteLine(valor);

            // 7. TUPLA (Tuple)
            var tupla = (Nome: "Lucas", Idade: 22);
            Console.WriteLine($"\nTuple (Tupla): Nome={tupla.Nome}, Idade={tupla.Idade}");

            // 8. MATRIZ (Array multidimensional)
            int[,] matriz = new int[2, 2] { { 1, 2 }, { 3, 4 } };
            Console.WriteLine("\nArray multidimensional (Matriz):");
            for (int i = 0; i < matriz.GetLength(0); i++)
                for (int j = 0; j < matriz.GetLength(1); j++)
                    Console.WriteLine($"matriz[{i},{j}] = {matriz[i, j]}");

            // 9. LISTA LIGADA (LinkedList<T>)
            LinkedList<string> listaLigada = new LinkedList<string>();
            listaLigada.AddLast("A");
            listaLigada.AddLast("B");
            listaLigada.AddFirst("C");
            Console.WriteLine("\nLinkedList (Lista Ligada):");
            foreach (var item in listaLigada)
                Console.WriteLine(item);

            // 10. Exemplos de tipos primitivos
            int inteiro = 42;
            double real = 3.14;
            char caractere = 'X';
            string texto = "Exemplo";
            bool booleano = true;
            Console.WriteLine($"\nTipos primitivos: int={inteiro}, double={real}, char={caractere}, string={texto}, bool={booleano}");
        }
    }
}

/*
Resumo dos principais tipos de dados em C#:
- Array: coleção de tamanho fixo, acesso por índice.
- List<T>: lista dinâmica, permite adicionar/remover elementos.
- Queue<T>: fila (FIFO), Enqueue/Dequeue.
- Stack<T>: pilha (LIFO), Push/Pop.
- Dictionary<TKey, TValue>: chave-valor, busca rápida por chave.
- HashSet<T>: conjunto sem duplicatas.
- Tuple: agrupamento de valores de tipos diferentes.
- Array multidimensional: matriz.
- LinkedList<T>: lista ligada, inserção/remoção eficiente nas extremidades.
- Tipos primitivos: int, double, char, string, bool, etc.
*/