/**
 * Arquivo: opp.java
 *
 * Demonstração prática dos pilares da Orientação a Objetos em Java:
 * - Abstração
 * - Encapsulamento
 * - Herança
 * - Polimorfismo
 * - Interfaces
 */
public class opp {

    public static void main(String[] args) {

        System.out.println("=========================================");
        System.out.println("   DEMONSTRAÇÃO DE ORIENTAÇÃO A OBJETOS  ");
        System.out.println("=========================================");

        // ---------------------------------------------------------
        // 1. INSTANCIANDO OBJETOS E CHAMANDO MÉTODOS
        // ---------------------------------------------------------
        System.out.println("--- 1. ANIMAIS E HERANÇA ---");
        Animal animal = new Animal("Genérico", 5);
        Cachorro cachorro = new Cachorro("Rex", 3, "Labrador");
        CachorroTreinado cachorroTreinado = new CachorroTreinado("Buddy", 2, "Golden Retriever");

        animal.comer();
        animal.dormir();
        System.out.println();

        cachorro.comer();
        cachorro.latir();
        System.out.println();

        cachorroTreinado.comer();
        cachorroTreinado.sentar();
        cachorroTreinado.darAPata();
        System.out.println();

        // ---------------------------------------------------------
        // 2. POLIMORFISMO
        // ---------------------------------------------------------
        System.out.println("--- 2. POLIMORFISMO ---");
        Animal meuAnimal = new Cachorro("Toby", 4, "Beagle");
        meuAnimal.comer(); // Chama o método sobrescrito na classe Cachorro
        System.out.println();

        // ---------------------------------------------------------
        // 3. PESSOAS E ESTUDANTES (HERANÇA E POLIMORFISMO)
        // ---------------------------------------------------------
        System.out.println("--- 3. PESSOA E ESTUDANTE ---");
        Pessoa p1 = new Pessoa("Ana", 30);
        Pessoa p2 = new Estudante("Bruno", 22, "Engenharia");

        p1.apresentar(); // Chama Pessoa.apresentar()
        p2.apresentar(); // Chama Estudante.apresentar() por polimorfismo

        System.out.println("=========================================");
        System.out.println("           FIM DA EXECUÇÃO              ");
        System.out.println("=========================================");
    }

    // =============================================================
    // CLASSES DE ANIMAIS (INNER CLASSES ESTÁTICAS PARA O MESMO ARQUIVO)
    // =============================================================

    // Classe base
    static class Animal {
        private String nome;
        private int idade;

        public Animal(String nome, int idade) {
            this.nome = nome;
            this.idade = idade;
        }

        public void comer() {
            System.out.println(nome + " está comendo.");
        }

        public void dormir() {
            System.out.println(nome + " está dormindo.");
        }

        public String getNome() {
            return nome;
        }

        public int getIdade() {
            return idade;
        }

        public void setIdade(int idade) {
            this.idade = idade;
        }
    }

    // Classe derivada (herança)
    static class Cachorro extends Animal {
        private String raca;

        public Cachorro(String nome, int idade, String raca) {
            super(nome, idade);
            this.raca = raca;
        }

        @Override
        public void comer() {
            System.out.println(getNome() + " (um cachorro) está comendo ração.");
        }

        public void latir() {
            System.out.println(getNome() + " diz: Au au!");
        }

        public String getRaca() {
            return raca;
        }
    }

    // Interface
    interface Treinavel {
        void sentar();
        void darAPata();
    }

    // Classe que implementa interface
    static class CachorroTreinado extends Cachorro implements Treinavel {
        public CachorroTreinado(String nome, int idade, String raca) {
            super(nome, idade, raca);
        }

        @Override
        public void sentar() {
            System.out.println(getNome() + " sentou como um bom cachorro treinado!");
        }

        @Override
        public void darAPata() {
            System.out.println(getNome() + " deu a pata!");
        }
    }

    // =============================================================
    // CLASSES DE PESSOAS (INNER CLASSES ESTÁTICAS PARA O MESMO ARQUIVO)
    // =============================================================

    static class Pessoa {
        protected String nome;
        protected int idade;

        public Pessoa(String nome, int idade) {
            this.nome = nome;
            this.idade = idade;
        }

        public void apresentar() {
            System.out.println("Olá, meu nome é " + nome + " e tenho " + idade + " anos.");
        }
    }

    static class Estudante extends Pessoa {
        private String curso;

        public Estudante(String nome, int idade, String curso) {
            super(nome, idade);
            this.curso = curso;
        }

        @Override
        public void apresentar() {
            System.out.println("Olá, sou " + nome + ", tenho " + idade + " anos e estudo " + curso + ".");
        }
    }
}