/*
 * ====================================
 *         INTRODUÇÃO AO C# UNITY
 * ====================================
 * C# é a linguagem principal usada no Unity.
 * É uma linguagem orientada a objetos, moderna e fortemente tipada,
 * desenvolvida pela Microsoft.
 * 
 * No Unity, scripts em C# controlam comportamento de objetos,
 * lógica de jogo e interações.
 */

/*
 * ====================================
 *           INSTALAÇÃO
 * ====================================
 * 1. Baixar e instalar o Unity Hub
 * 2. Instalar a versão do Unity desejada
 * 3. Escolher o Editor de Código (Visual Studio ou VS Code)
 * 4. Criar um novo projeto no Unity Hub
 * 5. Criar scripts C# no Unity (clicar com botão direito > Create > C# Script)
 */

/*
 * ====================================
 *        VARIÁVEIS EM C#
 * ====================================
 * Variáveis armazenam dados.
 * Tipagem forte como em Java.
 */

// Tipos primitivos
byte umByte = 255;         // 8 bits (0 a 255)
short numeroCurto = 32767; // 16 bits
int inteiro = 2147483647;  // 32 bits
long numeroGrande = 9223372036854775807; // 64 bits

float decimalPequeno = 3.14f;   // 32 bits (sufixo f)
double decimalGrande = 3.14159; // 64 bits

char letra = 'A';       // caractere
bool verdadeiro = true; // booleano

// Tipo por referência
string texto = "Hello Unity";

/*
 * ====================================
 *        OPERADORES
 * ====================================
 */
// Aritméticos: + - * / % ++ --
// Relacionais: == != > < >= <=
// Lógicos: && || !
// Atribuição: = += -= *= /= %=

/*
 * ====================================
 *    ESTRUTURAS DE CONTROLE
 * ====================================
 */
int idade = 18;
if (idade < 12) {
    Debug.Log("Criança");
} else if (idade < 18) {
    Debug.Log("Adolescente");
} else {
    Debug.Log("Adulto");
}

for (int i = 0; i < 5; i++) {
    Debug.Log("Contagem: " + i);
}

int j = 0;
while (j < 5) {
    Debug.Log("While: " + j);
    j++;
}

/*
 * ====================================
 *     SCRIPT UNITY BÁSICO
 * ====================================
 */
using UnityEngine;

public class Player : MonoBehaviour
{
    public float speed = 5f;  // variável pública aparece no Inspector
    private Rigidbody rb;

    void Start()  // chamado ao iniciar
    {
        rb = GetComponent<Rigidbody>();
    }

    void Update()  // chamado a cada frame
    {
        float move = Input.GetAxis("Horizontal");
        rb.velocity = new Vector3(move * speed, rb.velocity.y, 0);
    }
}

/*
 * ====================================
 *     ORIENTAÇÃO A OBJETOS (OOP)
 * ====================================
 */

// Classe e método
public class Carro
{
    public string marca;
    public string modelo;
    public int ano;

    public Carro(string marca, string modelo, int ano)
    {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    public void Acelerar()
    {
        Debug.Log(modelo + " está acelerando!");
    }
}

// Encapsulamento
public class ContaBancaria
{
    private float saldo;

    public void Depositar(float valor)
    {
        if (valor > 0) saldo += valor;
    }

    public float GetSaldo()
    {
        return saldo;
    }
}

// Herança
public class Inimigo : MonoBehaviour
{
    public virtual void Atacar()
    {
        Debug.Log("Inimigo atacou!");
    }
}

public class Boss : Inimigo
{
    public override void Atacar()
    {
        Debug.Log("Boss usou super ataque!");
    }
}

// Abstração com Interfaces
public interface IDano
{
    void ReceberDano(int dano);
}

public class Jogador : MonoBehaviour, IDano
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
 *       UNITY ESPECÍFICO
 * ====================================
 * Métodos principais de MonoBehaviour:
 * - Start() → executa no início
 * - Update() → executa a cada frame
 * - FixedUpdate() → física
 * - OnTriggerEnter / OnCollisionEnter → colisões
 */

void OnTriggerEnter(Collider other)
{
    if (other.CompareTag("Inimigo"))
    {
        Debug.Log("Colidiu com inimigo!");
    }
}

/*
 * ====================================
 *       COLEÇÕES EM C#
 * ====================================
 */
using System.Collections.Generic;

List<string> nomes = new List<string>();
nomes.Add("Alice");
nomes.Add("Bob");

Dictionary<string, int> idades = new Dictionary<string, int>();
idades["Alice"] = 25;
idades["Bob"] = 30;

/*
 * ====================================
 *     TRATAMENTO DE EXCEÇÕES
 * ====================================
 */
try {
    int resultado = 10 / 0;
} catch (System.DivideByZeroException e) {
    Debug.Log("Erro: " + e.Message);
}

/*
 * ====================================
 *         DICAS FINAIS UNITY
 * ====================================
 * - Use Debug.Log para debug
 * - Use [SerializeField] para expor variáveis privadas no Inspector
 * - Prefabs = objetos reaproveitáveis
 * - Scene = nível do jogo
 * - Sempre use Time.deltaTime para movimento
 * - Organize scripts em pastas (Scripts, Managers, Player, etc.)
 * - Boas práticas de OOP ajudam a manter projetos grandes
 */
