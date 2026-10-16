// /*
//  * ====================================
//  *           INTRODUÇÃO AO JAVA
//  * ====================================
//  * Java é uma linguagem de programação orientada a objetos, 
//  * multiplataforma e robusta, desenvolvida pela Sun Microsystems (atualmente Oracle).
//  */

// /*
//  * ====================================
//  *             INSTALAÇÃO
//  * ====================================
//  * 1. Baixar o JDK (Java Development Kit) do site da Oracle
//  * 2. Instalar o JDK seguindo as instruções para seu sistema operacional
//  * 3. Configurar a variável de ambiente JAVA_HOME apontando para o diretório de instalação
//  * 4. Adicionar o diretório bin do JDK ao PATH do sistema
//  * 5. Verificar a instalação com 'java -version' no terminal/cmd
//  */

// /*
//  * ====================================
//  *        VARIÁVEIS EM JAVA
//  * ====================================
//  * Variáveis são containers para armazenar dados.
//  * Java é uma linguagem fortemente tipada.
//  */

// // Tipos primitivos
// byte umByte = 127;                // 8 bits (-128 a 127)
// short numeroPequeno = 32767;      // 16 bits (-32,768 a 32,767)
// int inteiro = 2147483647;         // 32 bits (-2^31 a 2^31-1)
// long numeroGrande = 9223372036854775807L; // 64 bits (sufixo L)

// float decimalPequeno = 3.14f;     // 32 bits (sufixo f)
// double decimalGrande = 3.141592653589793; // 64 bits

// char caractere = 'A';             // 16 bits (unicode)
// boolean verdadeiro = true;        // true ou false

// // Tipos por referência
// String texto = "Hello Java";      // Sequência de caracteres
// Integer numeroWrapper = 10;       // Versão objeto do int

// /*
//  * ====================================
//  *        OPERADORES
//  * ====================================
//  */
// // Aritméticos: + - * / % ++ --
// // Relacionais: == != > < >= <=
// // Lógicos: && || !
// // Atribuição: = += -= *= /= %=

// /*
//  * ====================================
//  *    ESTRUTURAS DE CONTROLE
//  * ====================================
//  */
// // Condicional if-else
// int idade = 18;
// if (idade < 12) {
//     System.out.println("Criança");
// } else if (idade < 18) {
//     System.out.println("Adolescente");
// } else {
//     System.out.println("Adulto");
// }

// // Switch-case
// int dia = 3;
// switch(dia) {
//     case 1: System.out.println("Domingo"); break;
//     case 2: System.out.println("Segunda"); break;
//     // ...
//     default: System.out.println("Dia inválido");
// }

// // Loops
// for(int i = 0; i < 5; i++) {
//     System.out.println("Contagem: " + i);
// }

// int j = 0;
// while(j < 5) {
//     System.out.println("While: " + j);
//     j++;
// }

// /*
//  * ====================================
//  *    ORIENTAÇÃO A OBJETOS (OOP)
//  * ====================================
//  */

// // Classe - modelo para criar objetos
// class Carro {
//     // Atributos (propriedades)
//     String marca;
//     String modelo;
//     int ano;
    
//     // Construtor
//     public Carro(String marca, String modelo, int ano) {
//         this.marca = marca;
//         this.modelo = modelo;
//         this.ano = ano;
//     }
    
//     // Método (comportamento)
//     public void acelerar() {
//         System.out.println(modelo + " está acelerando!");
//     }
// }

// /*
//  * ====================================
//  *    PILARES DA OOP
//  * ====================================
//  */

// // 1. Encapsulamento: ocultar detalhes internos
// class ContaBancaria {
//     private double saldo;  // privado
    
//     public void depositar(double valor) {
//         if (valor > 0) {
//             saldo += valor;
//         }
//     }
    
//     public double getSaldo() {  // getter
//         return saldo;
//     }
// }

// // 2. Herança: uma classe herda de outra
// class Veiculo {
//     void mover() {
//         System.out.println("O veículo está se movendo");
//     }
// }

// class Moto extends Veiculo {  // Moto herda de Veiculo
//     void empinar() {
//         System.out.println("Moto empinando!");
//     }
// }

// // 3. Polimorfismo: mesmo método, comportamentos diferentes
// class Animal {
//     void fazerSom() {
//         System.out.println("Som genérico");
//     }
// }

// class Cachorro extends Animal {
//     @Override
//     void fazerSom() {
//         System.out.println("Au au!");
//     }
// }

// class Gato extends Animal {
//     @Override
//     void fazerSom() {
//         System.out.println("Miau!");
//     }
// }

// // 4. Abstração: esconder complexidade
// abstract class Forma {
//     abstract double calcularArea();  // método abstrato
// }

// class Circulo extends Forma {
//     double raio;
    
//     Circulo(double raio) {
//         this.raio = raio;
//     }
    
//     @Override
//     double calcularArea() {
//         return Math.PI * raio * raio;
//     }
// }

// /*
//  * ====================================
//  *        INTERFACES
//  * ====================================
//  */
// interface Autenticavel {
//     boolean autenticar(String senha);  // método sem implementação
// }

// class Usuario implements Autenticavel {
//     private String senha;
    
//     Usuario(String senha) {
//         this.senha = senha;
//     }
    
//     @Override
//     public boolean autenticar(String senha) {
//         return this.senha.equals(senha);
//     }
// }

// /*
//  * ====================================
//  *        COLETIONS
//  * ====================================
//  */
// import java.util.ArrayList;
// import java.util.HashMap;
// import java.util.List;
// import java.util.Map;

// List<String> nomes = new ArrayList<>();
// nomes.add("Alice");
// nomes.add("Bob");

// Map<String, Integer> idades = new HashMap<>();
// idades.put("Alice", 25);
// idades.put("Bob", 30);

// /*
//  * ====================================
//  *        TRATAMENTO DE EXCEÇÕES
//  * ====================================
//  */
// try {
//     int resultado = 10 / 0;
// } catch (ArithmeticException e) {
//     System.out.println("Divisão por zero!");
// } finally {
//     System.out.println("Sempre executa");
// }

// /*
//  * ====================================
//  *        ENTRADA/SAÍDA
//  * ====================================
//  */
// import java.util.Scanner;

// Scanner scanner = new Scanner(System.in);
// System.out.print("Digite seu nome: ");
// String nome = scanner.nextLine();
// System.out.println("Olá, " + nome + "!");

// /*
//  * ====================================
//  *        MODIFICADORES DE ACESSO
//  * ====================================
//  * public: acessível de qualquer lugar
//  * protected: mesma classe, mesmo pacote e subclasses
//  * default (sem modificador): mesma classe e mesmo pacote
//  * private: apenas na mesma classe
//  */

// /*
//  * ====================================
//  *        MÉTODOS ESPECIAIS
//  * ====================================
//  */
// class Exemplo {
//     // Método main - ponto de entrada
//     public static void main(String[] args) {
//         System.out.println("Programa Java!");
//     }
    
//     // Método toString - representação em string
//     @Override
//     public String toString() {
//         return "Exemplo de classe";
//     }
    
//     // Métodos estáticos
//     static void metodoEstatico() {
//         System.out.println("Método estático");
//     }
// }

// /*
//  * ====================================
//  *        JAVA MODERNO (8+)
//  * ====================================
//  */
// // Expressões lambda
// interface Operacao {
//     int calcular(int a, int b);
// }

// Operacao soma = (a, b) -> a + b;
// System.out.println(soma.calcular(5, 3));

// // Streams
// List<Integer> numeros = List.of(1, 2, 3, 4, 5);
// numeros.stream()
//        .filter(n -> n % 2 == 0)
//        .forEach(System.out::println);

// // Records (Java 14+)
// record Pessoa(String nome, int idade) {}

// /*
//  * ====================================
//  *        DICAS FINAIS
//  * ====================================
//  * - Sempre use nomes descritivos para variáveis e métodos
//  * - Documente seu código com comentários
//  * - Pratique os conceitos de OOP
//  * - Mantenha-se atualizado com as novas versões do Java
//  */



// // Exemplo básico em Java

// public class Main {
//     public static void main(String[] args) {
        
//         // Variáveis
//         int numero = 10;
//         double preco = 19.99;
//         String nome = "Rian";
//         boolean ativo = true;

//         System.out.println("Número: " + numero);
//         System.out.println("Preço: " + preco);
//         System.out.println("Nome: " + nome);
//         System.out.println("Ativo: " + ativo);

//         // If
//         if (numero > 5) {
//             System.out.println("Número maior que 5");
//         } else {
//             System.out.println("Número menor ou igual a 5");
//         }

//         // For
//         for (int i = 0; i < 5; i++) {
//             System.out.println("Contagem: " + i);
//         }

//         // Switch
//         int opcao = 2;
//         switch (opcao) {
//             case 1:
//                 System.out.println("Opção 1 escolhida");
//                 break;
//             case 2:
//                 System.out.println("Opção 2 escolhida");
//                 break;
//             default:
//                 System.out.println("Opção inválida");
//         }

//         // Função
//         int soma = somar(5, 7);
//         System.out.println("Soma: " + soma);
//     }

//     // Método (função)
//     public static int somar(int a, int b) {
//         return a + b;
//     }
// }
// // Fim do código Java