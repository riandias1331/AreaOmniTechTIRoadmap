// public class opp {
//     public static void main(String[] args) {
//         // // Instanciando objetos

//         // Animal animal = new Animal("Genérico", 5);
//         // Cachorro cachorro = new Cachorro("Rex", 3, "Labrador");
//         // CachorroTreinado cachorroTreinado = new CachorroTreinado("Buddy", 2, "Golden
//         // Retriever");

//         // // Chamando métodos
//         // animal.comer();
//         // animal.dormir();

//         // cachorro.comer();
//         // cachorro.latir();

//         // cachorroTreinado.comer();
//         // cachorroTreinado.sentar();
//         // cachorroTreinado.darAPata();

//         // // Polimorfismo
//         // Animal meuAnimal = new Cachorro("Toby", 4, "Beagle");
//         // meuAnimal.comer(); // Chama o método sobrescrito na classe Cachorro
//     }

//     //
//     // Classe base
//     class Animal {
//         // Atributos
//         private String nome;
//         private int idade;

//         // Construtor
//         public Animal(String nome, int idade) {
//             this.nome = nome;
//             this.idade = idade;
//         }

//         // Métodos
//         public void comer() {
//             System.out.println(nome + " está comendo.");
//         }

//         public void dormir() {
//             System.out.println(nome + " está dormindo.");
//         }

//         // Getters e Setters
//         public String getNome() {
//             return nome;
//         }

//         public int getIdade() {
//             return idade;
//         }

//         public void setIdade(int idade) {
//             this.idade = idade;
//         }
//     }

//     // Classe derivada (herança)
//     class Cachorro extends Animal {
//         private String raca;

//         public Cachorro(String nome, int idade, String raca) {
//             super(nome, idade);
//             this.raca = raca;
//         }

//         // Polimorfismo - sobrescrita de método
//         @Override
//         public void comer() {
//             System.out.println(getNome() + " (um cachorro) está comendo ração.");
//         }

//         // Método específico
//         public void latir() {
//             System.out.println("Au au!");
//         }

//         public String getRaca() {
//             return raca;
//         }
//     }

//     // Interface
//     interface Treinavel {
//         void sentar();

//         void darAPata();
//     }

//     // Classe que implementa interface
//     class CachorroTreinado extends Cachorro implements Treinavel {
//         public CachorroTreinado(String nome, int idade, String raca) {
//             super(nome, idade, raca);
//         }

//         @Override
//         public void sentar() {
//             System.out.println(getNome() + " sentou como um bom cachorro treinado!");
//         }

//         @Override
//         public void darAPata() {
//             System.out.println(getNome() + " deu a pata!");
//         }
//     }

//     // Classe base Pessoa
//     public class Pessoa {
//         protected String nome;
//         protected int idade;

//         public Pessoa(String nome, int idade) {
//             this.nome = nome;
//             this.idade = idade;
//         }

//         public void apresentar() {
//             System.out.println("Olá, meu nome é " + nome + " e tenho " + idade + " anos.");
//         }
//     }

//     // Subclasse Estudante herda de Pessoa
//     public class Estudante extends Pessoa {
//         private String curso;

//         public Estudante(String nome, int idade, String curso) {
//             super(nome, idade);
//             this.curso = curso;
//         }

//         // Polimorfismo: sobrescrita do método apresentar()
//         @Override
//         public void apresentar() {
//             System.out.println("Olá, sou " + nome + ", tenho " + idade +
//                     " anos e estudo " + curso + ".");
//         }
//     }

//     // Testando no main
//     public class Main {
//         public static void main(String[] args) {
//             Pessoa p1 = new Pessoa("Ana", 30);
//             Pessoa p2 = new Estudante("Bruno", 22, "Engenharia");

//             p1.apresentar(); // chamada de Pessoa.apresentar()
//             p2.apresentar(); // chamada de Estudante.apresentar() (polimorfismo)
//         }
//     }

// }