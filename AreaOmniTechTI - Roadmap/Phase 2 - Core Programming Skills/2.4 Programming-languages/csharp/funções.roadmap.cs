using System;

namespace StudyArea.Ti.Softwares.Languages.Roadmaps.CSharp
{
    /// <summary>
    /// Classe principal para demonstrar diferentes formas de funções em C#.
    /// </summary>
    public class ProgramFunction
    {
        // Método principal do programa
        public static void Main(string[] args)
        {
            // 1. Função local (definida dentro de Main)
            void ExemploFuncao()
            {
                Console.WriteLine("Esta é uma função local de exemplo.");
            }
            ExemploFuncao();

            // 2. Função tradicional (método estático)
            int resultadoSoma = Soma(3, 5);
            Console.WriteLine($"Soma tradicional: {resultadoSoma}");

            // 3. Função lambda atribuída a uma variável
            Func<int, int, int> somaLambda = (a, b) => a + b;
            Console.WriteLine($"Soma usando lambda: {somaLambda(10, 20)}");

            // 4. Usando métodos de uma classe
            MyClass obj = new MyClass();
            obj.GreetUser("Maria");
            int resultadoClasse = obj.AddNumbers(7, 8);
            Console.WriteLine($"Soma usando método da classe: {resultadoClasse}");

            // 5. Função void (sem retorno)
            MostrarMensagem("Função void chamada com sucesso!");
        }

        /// <summary>
        /// Função tradicional que soma dois números e retorna o resultado.
        /// </summary>
        public static int Soma(int a, int b)
        {
            return a + b;
        }

        /// <summary>
        /// Função void: apenas exibe uma mensagem, não retorna valor.
        /// </summary>
        public static void MostrarMensagem(string mensagem)
        {
            Console.WriteLine(mensagem);
        }
    }

    /// <summary>
    /// Exemplo de classe com métodos públicos.
    /// </summary>
    public class MyClass
    {
        /// <summary>
        /// Método void: imprime uma saudação personalizada.
        /// </summary>
        public void GreetUser(string name)
        {
            Console.WriteLine($"Hello, {name}!");
        }

        /// <summary>
        /// Método que retorna a soma de dois inteiros.
        /// </summary>
        public int AddNumbers(int a, int b)
        {
            return a + b;
        }
    }
}

/*
Resumo dos tipos de funções em C# demonstrados:
- Função local: definida dentro de outro método (ExemploFuncao)
- Função tradicional: método estático (Soma)
- Função lambda: expressão atribuída a variável (somaLambda)
- Método de instância: métodos públicos de uma classe (GreetUser, AddNumbers)
- Função void: executa ação, não retorna valor (MostrarMensagem, GreetUser)
*/