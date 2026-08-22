using System;

namespace StudyArea.Ti.Softwares.Languages.Roadmaps.CSharp
{
    /// <summary>
    /// Exemplo de Programação Orientada a Objetos (OOP) em C# com a classe Pessoa.
    /// </summary>
    public class ProgramPessoa
    {
        public static void Main(string[] args)
        {
            // Criando um objeto da classe Pessoa usando o construtor
            Pessoa pessoa1 = new Pessoa("Maria", 25, "Avançado");
            pessoa1.Apresentar();

            // Modificando propriedades
            pessoa1.Nome = "João";
            pessoa1.Idade = 30;
            pessoa1.Nivel = "Intermediário";
            pessoa1.Apresentar();

            // Criando outro objeto
            Pessoa pessoa2 = new Pessoa("Ana", 19, "Iniciante");
            pessoa2.Apresentar();
        }
    }

    /// <summary>
    /// Classe Pessoa com propriedades, construtor e método.
    /// </summary>
    public class Pessoa
    {
        // Propriedades com encapsulamento
        public string Nome { get; set; }
        public int Idade { get; set; }
        public string Nivel { get; set; } // Exemplo de propriedade adicional

        // Construtor: inicializa as propriedades ao criar o objeto
        public Pessoa(string nome, int idade, string nivel)
        {
            Nome = nome;
            Idade = idade;
            Nivel = nivel;
        }

        // Método: comportamento da classe
        public void Apresentar()
        {
            Console.WriteLine($"Olá, meu nome é {Nome}, tenho {Idade} anos e meu nível é {Nivel}.");
        }
    }
}

/*
Resumo OOP:
- Classe: molde para criar objetos (Pessoa)
- Propriedades: características do objeto (Nome, Idade, Nivel)
- Construtor: método especial para inicializar o objeto
- Método: ação/comportamento do objeto (Apresentar)
- Objeto: instância da classe (pessoa1, pessoa2)
*/