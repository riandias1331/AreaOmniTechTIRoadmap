/*
 * ============================================================================
 *  JAVA — GUIA DE REFERÊNCIA RÁPIDA
 * ============================================================================
 *  Tudo em UM arquivo, UMA classe pública (JavaReferencia), vários métodos —
 *  cada um cobrindo um tópico. Para rodar:
 *
 *      javac JavaReferencia.java
 *      java JavaReferencia
 *
 *  Para estudar só uma seção, comente as chamadas das outras dentro do main().
 * ============================================================================
 */

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Queue;
import java.util.Stack;

public class JavaRoadmap {

    public static void main(String[] args) {
        secaoVariaveis();
        secaoCondicionais();
        secaoLoops();
        secaoStrings();
        secaoMetodos();
        secaoDataStructures();
        secaoOOP();
    }

    // Helper só para imprimir um cabeçalho visual antes de cada seção
    static void titulo(String texto) {
        System.out.println();
        System.out.println("==================================================");
        System.out.println(texto);
        System.out.println("==================================================");
    }

    // ========================================================================
    // 1. VARIÁVEIS E TIPOS
    // ========================================================================
    static void secaoVariaveis() {
        titulo("1. VARIÁVEIS E TIPOS PRIMITIVOS");

        // Tipos numéricos inteiros
        byte byteVar = 127;                 // 8 bits  (-128 a 127)
        short shortVar = 32000;              // 16 bits
        int intVar = 2_000_000;              // 32 bits — o mais usado
        long longVar = 9_000_000_000L;       // 64 bits — precisa do "L" no final

        // Tipos numéricos decimais
        float floatVar = 3.14f;              // 32 bits — precisa do "f"
        double doubleVar = 3.14159265;        // 64 bits — o mais usado p/ decimais

        // Texto e caractere
        char charVar = 'A';                  // um único caractere, aspas simples
        String strVar = "Olá, Java";         // texto, aspas duplas (não é primitivo)

        // Lógico
        boolean boolVar = true;              // true ou false

        // var — o compilador infere o tipo (Java 10+)
        var inferido = 42;                   // vira int automaticamente

        System.out.println("byte: " + byteVar);
        System.out.println("int: " + intVar);
        System.out.println("long: " + longVar);
        System.out.println("double: " + doubleVar);
        System.out.println("char: " + charVar);
        System.out.println("String: " + strVar);
        System.out.println("boolean: " + boolVar);
        System.out.println("var (inferido como int): " + inferido);

        // Constantes — valor não pode mudar depois
        final double PI = 3.14159;
        System.out.println("Constante PI: " + PI);

        // Conversão entre tipos (casting)
        double valorDouble = 9.99;
        int valorInt = (int) valorDouble;     // perde a parte decimal → 9
        System.out.println("Cast double->int: " + valorInt);

        // Operadores aritméticos
        int a = 10, b = 3;
        System.out.println("Soma: " + (a + b));
        System.out.println("Subtração: " + (a - b));
        System.out.println("Multiplicação: " + (a * b));
        System.out.println("Divisão (int): " + (a / b));      // 3 — descarta resto
        System.out.println("Módulo (resto): " + (a % b));     // 1
    }

    // ========================================================================
    // 2. CONDICIONAIS
    // ========================================================================
    static void secaoCondicionais() {
        titulo("2. ESTRUTURAS CONDICIONAIS");

        int idade = 20;

        // if / else if / else
        if (idade < 12) {
            System.out.println("Criança");
        } else if (idade < 18) {
            System.out.println("Adolescente");
        } else {
            System.out.println("Adulto");
        }

        // Operador ternário — forma curta de if/else
        String resultado = (idade >= 18) ? "Maior de idade" : "Menor de idade";
        System.out.println("Ternário: " + resultado);

        // switch tradicional
        int diaSemana = 3;
        switch (diaSemana) {
            case 1:
                System.out.println("Segunda");
                break;
            case 2:
                System.out.println("Terça");
                break;
            case 3:
                System.out.println("Quarta");
                break;
            default:
                System.out.println("Outro dia");
        }

        // switch moderno com arrow (Java 14+) — sem precisar de "break"
        String nomeDia = switch (diaSemana) {
            case 1 -> "Segunda";
            case 2 -> "Terça";
            case 3 -> "Quarta";
            default -> "Outro dia";
        };
        System.out.println("Switch moderno: " + nomeDia);

        // Operadores lógicos
        boolean temCarteira = true;
        boolean temCarro = false;
        System.out.println("AND (&&): " + (temCarteira && temCarro));
        System.out.println("OR (||): " + (temCarteira || temCarro));
        System.out.println("NOT (!): " + (!temCarteira));
    }

    // ========================================================================
    // 3. LOOPS (ESTRUTURAS DE REPETIÇÃO)
    // ========================================================================
    static void secaoLoops() {
        titulo("3. LOOPS");

        // for tradicional — quando você sabe quantas vezes repetir
        System.out.println("for:");
        for (int i = 0; i < 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();

        // while — repete enquanto a condição for verdadeira
        System.out.println("while:");
        int contador = 0;
        while (contador < 5) {
            System.out.print(contador + " ");
            contador++;
        }
        System.out.println();

        // do-while — executa pelo menos uma vez, testa a condição depois
        System.out.println("do-while:");
        int n = 0;
        do {
            System.out.print(n + " ");
            n++;
        } while (n < 5);
        System.out.println();

        // for-each — percorre uma coleção/array sem usar índice
        System.out.println("for-each:");
        int[] numeros = {10, 20, 30, 40};
        for (int numero : numeros) {
            System.out.print(numero + " ");
        }
        System.out.println();

        // break — interrompe o loop imediatamente
        System.out.println("break (para no 3):");
        for (int i = 0; i < 10; i++) {
            if (i == 3) break;
            System.out.print(i + " ");
        }
        System.out.println();

        // continue — pula para a próxima iteração
        System.out.println("continue (pula os pares):");
        for (int i = 0; i < 6; i++) {
            if (i % 2 == 0) continue;
            System.out.print(i + " ");
        }
        System.out.println();
    }

    // ========================================================================
    // 4. STRINGS
    // ========================================================================
    static void secaoStrings() {
        titulo("4. STRINGS");

        String str1 = "Hello";
        String str2 = new String("World");

        // Concatenação
        String resultado = str1 + " " + str2;
        System.out.println("Concatenação: " + resultado);

        // Comprimento
        System.out.println("Tamanho: " + resultado.length());

        // Acessar caractere por posição
        char primeiroChar = resultado.charAt(0);
        System.out.println("Primeiro caractere: " + primeiroChar);

        // Substring (início inclusive, fim exclusivo)
        String sub = resultado.substring(6, 11);
        System.out.println("Substring: " + sub);

        // Comparação de conteúdo (nunca use == para strings!)
        boolean igual = str1.equals("Hello");
        System.out.println("equals: " + igual);

        boolean igualIgnoreCase = str1.equalsIgnoreCase("hElLo");
        System.out.println("equalsIgnoreCase: " + igualIgnoreCase);

        // Busca
        int indice = resultado.indexOf("World");
        System.out.println("indexOf 'World': " + indice);

        // Substituição
        String novaStr = resultado.replace("World", "Java");
        System.out.println("replace: " + novaStr);

        // Maiúsculas / minúsculas
        System.out.println("toUpperCase: " + resultado.toUpperCase());
        System.out.println("toLowerCase: " + resultado.toLowerCase());

        // Remover espaços nas pontas
        String comEspacos = "   Java   ";
        System.out.println("trim: '" + comEspacos.trim() + "'");

        // split — quebra a string em um array
        String frase = "Java é incrível";
        String[] palavras = frase.split(" ");
        System.out.print("split: ");
        for (String palavra : palavras) {
            System.out.print("[" + palavra + "] ");
        }
        System.out.println();

        // Formatação com placeholders
        String formatada = String.format("Nome: %s, Idade: %d", "Maria", 30);
        System.out.println("format: " + formatada);

        // startsWith / endsWith / contains
        System.out.println("startsWith 'Java': " + frase.startsWith("Java"));
        System.out.println("endsWith 'incrível': " + frase.endsWith("incrível"));
        System.out.println("contains 'incr': " + frase.contains("incr"));

        // join e repeat (Java 8+ / 11+)
        System.out.println("join: " + String.join("-", "Java", "is", "cool"));
        System.out.println("repeat: " + "Java ".repeat(3));

        // StringBuilder — para strings que mudam muito (mais eficiente)
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" é").append(" poderoso");      // adiciona no final
        sb.insert(8, "muito ");                    // insere em posição específica
        System.out.println("StringBuilder: " + sb);
        sb.reverse();
        System.out.println("Invertido: " + sb);
        sb.reverse(); // volta ao normal
    }

    // ========================================================================
    // 5. MÉTODOS
    // ========================================================================
    static void secaoMetodos() {
        titulo("5. MÉTODOS");

        // Método simples sem retorno (void) e sem parâmetro
        saudacao();

        // Método com parâmetro e retorno
        int soma = somar(5, 7);
        System.out.println("somar(5, 7) = " + soma);

        // Sobrecarga (overload) — mesmo nome, parâmetros diferentes
        System.out.println("somar(5, 7, 3) = " + somar(5, 7, 3));

        // Método com número variável de argumentos (varargs)
        System.out.println("media(2,4,6,8) = " + media(2, 4, 6, 8));

        // Recursão — método que chama ele mesmo
        System.out.println("fatorial(5) = " + fatorial(5));
    }

    static void saudacao() {
        System.out.println("Olá! Este método não retorna nada (void).");
    }

    static int somar(int a, int b) {
        return a + b;
    }

    // Sobrecarga: mesmo nome "somar", assinatura diferente
    static int somar(int a, int b, int c) {
        return a + b + c;
    }

    // Varargs: aceita 0 ou mais valores de uma vez
    static double media(double... valores) {
        double total = 0;
        for (double v : valores) total += v;
        return total / valores.length;
    }

    // Recursão: a função chama a si mesma até atingir o caso base
    static long fatorial(int n) {
        if (n <= 1) return 1;          // caso base — para a recursão
        return n * fatorial(n - 1);    // chamada recursiva
    }

    // ========================================================================
    // 6. ESTRUTURAS DE DADOS
    // ========================================================================
    static void secaoDataStructures() {
        titulo("6. ESTRUTURAS DE DADOS");

        // Array — tamanho fixo, definido na criação
        int[] array = {1, 2, 3, 4, 5};
        System.out.println("Array: tamanho=" + array.length + ", array[2]=" + array[2]);

        // ArrayList — lista de tamanho dinâmico (a mais usada no dia a dia)
        List<String> lista = new ArrayList<>();
        lista.add("primeiro");
        lista.add("segundo");
        lista.add("terceiro");
        lista.remove("segundo");
        System.out.println("ArrayList depois de remover: " + lista);
        System.out.println("Acessar índice 0: " + lista.get(0));

        // LinkedList — lista encadeada, boa para inserir/remover nas pontas
        LinkedList<Integer> linkedList = new LinkedList<>();
        linkedList.addFirst(10);
        linkedList.addLast(20);
        linkedList.addFirst(5);
        System.out.println("LinkedList: " + linkedList);

        // Stack (pilha) — LIFO: último a entrar é o primeiro a sair
        Stack<Integer> pilha = new Stack<>();
        pilha.push(1);
        pilha.push(2);
        pilha.push(3);
        System.out.println("Pilha antes do pop: " + pilha);
        System.out.println("pop() retira: " + pilha.pop());
        System.out.println("Pilha depois do pop: " + pilha);

        // Queue (fila) — FIFO: primeiro a entrar é o primeiro a sair
        Queue<Integer> fila = new LinkedList<>();
        fila.offer(1);
        fila.offer(2);
        fila.offer(3);
        System.out.println("Fila antes do poll: " + fila);
        System.out.println("poll() retira: " + fila.poll());
        System.out.println("Fila depois do poll: " + fila);

        // HashMap — pares chave/valor, sem ordem garantida
        Map<String, Integer> idades = new HashMap<>();
        idades.put("Ana", 25);
        idades.put("Bruno", 30);
        idades.put("Carla", 28);
        System.out.println("HashMap: " + idades);
        System.out.println("Idade de Bruno: " + idades.get("Bruno"));
        System.out.println("Contém chave 'Ana'? " + idades.containsKey("Ana"));

        // Percorrendo um HashMap
        System.out.println("Percorrendo o HashMap:");
        for (Map.Entry<String, Integer> entrada : idades.entrySet()) {
            System.out.println("  " + entrada.getKey() + " -> " + entrada.getValue());
        }
    }

    // ========================================================================
    // 7. OOP — PROGRAMAÇÃO ORIENTADA A OBJETOS
    // ========================================================================
    static void secaoOOP() {
        titulo("7. OOP — CLASSES, HERANÇA E POLIMORFISMO");

        // Instanciando um objeto (criando a partir da classe)
        Animal animalGenerico = new Animal("Bicho", 3);
        animalGenerico.emitirSom();

        // Herança — Cachorro e Gato "herdam" de Animal
        Cachorro rex = new Cachorro("Rex", 4);
        Gato mimi = new Gato("Mimi", 2);

        rex.emitirSom();   // sobrescrito (override) na classe Cachorro
        mimi.emitirSom();  // sobrescrito (override) na classe Gato

        // Polimorfismo — tratar objetos diferentes pela mesma referência (Animal)
        Animal[] animais = { animalGenerico, rex, mimi };
        System.out.println("Polimorfismo — cada um emite seu próprio som:");
        for (Animal a : animais) {
            a.emitirSom();   // chama a versão certa de cada classe automaticamente
        }

        // Encapsulamento — acesso controlado via getters/setters
        rex.setIdade(5);
        System.out.println(rex.getNome() + " agora tem " + rex.getIdade() + " anos.");
    }
}

// ----------------------------------------------------------------------------
// Classes de apoio para a seção de OOP.
// Não são "public" porque só pode haver UMA classe public por arquivo
// (e essa já é JavaReferencia). Isso não afeta o funcionamento.
// ----------------------------------------------------------------------------

// Classe base (superclasse)
class Animal {
    // Atributos privados — encapsulamento: só a própria classe acessa direto
    private String nome;
    private int idade;

    // Construtor — roda quando o objeto é criado com "new"
    public Animal(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    // Getters e setters — forma controlada de ler/alterar atributos privados
    public String getNome() {
        return nome;
    }

    public int getIdade() {
        return idade;
    }

    public void setIdade(int idade) {
        this.idade = idade;
    }

    // Método que pode ser sobrescrito pelas subclasses
    public void emitirSom() {
        System.out.println(nome + " faz um som genérico de animal.");
    }
}

// Herança: "extends" significa que Cachorro É UM Animal, com tudo que ele tem
class Cachorro extends Animal {

    public Cachorro(String nome, int idade) {
        super(nome, idade); // chama o construtor da classe pai (Animal)
    }

    // Override — sobrescreve o comportamento do método da classe pai
    @Override
    public void emitirSom() {
        System.out.println(getNome() + " faz: Au au!");
    }
}

class Gato extends Animal {

    public Gato(String nome, int idade) {
        super(nome, idade);
    }

    @Override
    public void emitirSom() {
        System.out.println(getNome() + " faz: Miau!");
    }
}