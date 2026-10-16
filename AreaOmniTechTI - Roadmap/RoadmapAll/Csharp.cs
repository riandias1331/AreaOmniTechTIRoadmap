/*
 * ====================================
 *           INTRODUÇÃO AO C#
 * ====================================
 * C# é uma linguagem de programação orientada a objetos,
 * moderna e fortemente tipada, desenvolvida pela Microsoft.
 * É usada para aplicações desktop, web, mobile, games (Unity) e muito mais.
 */

/*
 * ====================================
 *             script base
 * ====================================
 */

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
/*
 * ====================================
 *             VARIÁVEIS
 * ====================================
 */
// Tipos primitivos
int inteiro = 42;
double decimalGrande = 3.1415;
float decimalPequeno = 3.14f;
char caractere = 'A';
bool verdadeiro = true;

// Tipos por referência
string texto = "Olá, C#";
object obj = new object();

// Constantes
const double PI = 3.14159265;

/*
 * ====================================
 *           OPERADORES
 * ====================================
 */
// Aritméticos: + - * / % ++ --
int soma = 10 + 5;

// Relacionais: == != > < >= <=
bool maior = 10 > 5;

// Lógicos: && || !
bool resultado = (10 > 5) && (5 < 3);

// Atribuição: = += -= *= /= %=
int x = 5;
x += 10;

/*
 * ====================================
 *       ESTRUTURAS DE CONTROLE
 * ====================================
 */
// Condicional if-else
int idade = 20;
if (idade < 18) {
    Console.WriteLine("Menor de idade");
} else {
    Console.WriteLine("Maior de idade");
}

// Switch-case
int dia = 3;
switch(dia) {
    case 1: Console.WriteLine("Domingo"); break;
    case 2: Console.WriteLine("Segunda"); break;
    default: Console.WriteLine("Outro dia"); break;
}

// Loops
for(int i = 0; i < 5; i++) {
    Console.WriteLine("Contagem: " + i);
}

int j = 0;
while(j < 5) {
    Console.WriteLine("While: " + j);
    j++;
}

int k = 0;
do {
    Console.WriteLine("DoWhile: " + k);
    k++;
} while(k < 5);

/*
 * ====================================
 *          FUNÇÕES (MÉTODOS)
 * ====================================
 */
int Somar(int a, int b) {
    return a + b;
}

void ImprimirMensagem(string msg) {
    Console.WriteLine(msg);
}

// Função anônima / lambda
Func<int, int, int> multiplicar = (a, b) => a * b;

/*
 * ====================================
 *        CLASSES E OBJETOS (OOP)
 * ====================================
 */
class Pessoa {
    public string Nome { get; set; }
    public int Idade { get; set; }

    // Construtor
    public Pessoa(string nome, int idade) {
        Nome = nome;
        Idade = idade;
    }

    // Método
    public void Falar() {
        Console.WriteLine($"{Nome} está falando.");
    }
}

// Instanciando objeto
Pessoa p1 = new Pessoa("Rian", 20);
p1.Falar();

/*
 * ====================================
 *       PILARES DA OOP
 * ====================================
 */
// 1. Encapsulamento
class ContaBancaria {
    private double saldo;

    public void Depositar(double valor) {
        if(valor > 0) saldo += valor;
    }

    public double GetSaldo() {
        return saldo;
    }
}

// 2. Herança
class Veiculo {
    public void Mover() { Console.WriteLine("Veículo se movendo"); }
}
class Carro : Veiculo {
    public void Buzinar() { Console.WriteLine("Buzinando"); }
}

// 3. Polimorfismo
class Animal {
    public virtual void FazerSom() { Console.WriteLine("Som genérico"); }
}
class Cachorro : Animal {
    public override void FazerSom() { Console.WriteLine("Au au"); }
}

// 4. Abstração
abstract class Forma {
    public abstract double CalcularArea();
}
class Circulo : Forma {
    public double Raio { get; set; }
    public Circulo(double r) { Raio = r; }
    public override double CalcularArea() { return Math.PI * Raio * Raio; }
}

/*
 * ====================================
 *            INTERFACES
 * ====================================
 */
interface IAutenticavel {
    bool Autenticar(string senha);
}

class Usuario : IAutenticavel {
    private string Senha;
    public Usuario(string senha) { Senha = senha; }
    public bool Autenticar(string senha) { return Senha == senha; }
}

/*
 * ====================================
 *          COLEÇÕES
 * ====================================
 */
using System.Collections.Generic;

// List
List<string> nomes = new List<string> { "Rian", "Dias" };

// Dictionary
Dictionary<string, int> idades = new Dictionary<string, int>();
idades.Add("Rian", 20);

// Array
int[] numeros = {1, 2, 3, 4, 5};

/*
 * ====================================
 *         TRATAMENTO DE EXCEÇÕES
 * ====================================
 */
try {
    int resultado = 10 / 0;
} catch(DivideByZeroException e) {
    Console.WriteLine("Divisão por zero!");
} finally {
    Console.WriteLine("Sempre executa");
}

/*
 * ====================================
 *        PROGRAMAS ASSÍNCRONOS
 * ====================================
 */
using System.Threading.Tasks;

async Task<int> SomarAsync(int a, int b) {
    await Task.Delay(1000);
    return a + b;
}

int somaAsync = await SomarAsync(5, 3);
Console.WriteLine(somaAsync);

/*
 * ====================================
 *           DICAS FINAIS
 * ====================================
 * - Nomeie variáveis de forma descritiva
 * - Documente seu código com comentários
 * - Use classes e métodos para organizar o código
 * - Pratique OOP e LINQ
 * - Teste e depure seu código frequentemente
 */
using UnityEngine;
public class Jogador : MonoBehaviour
{   
    public int vida = 100;

    public void ReceberDano(int dano)
    {
        vida -= dano;
        Debug.Log("Jogador levou " + dano + " de dano. Vida: " + vida);
    }
}

/*
 * ====================================
 *       Codigo completo  sem ser unity
 * ====================================
 */

using System;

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