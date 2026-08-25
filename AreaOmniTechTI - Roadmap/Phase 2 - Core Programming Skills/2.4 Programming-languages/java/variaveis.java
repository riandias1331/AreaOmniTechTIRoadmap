/**
 * Guia Prático e Exemplo Completo de Variáveis em Java.
 * Nome do Arquivo: variaveis.java
 */
public class variaveis {

    // 4. Escopo: Variável de Instância (Atributo de objeto)
    int idUsuario = 101;

    // 4. Escopo: Variável Estática (Compartilhada por todas as instâncias da classe)
    static String nomeEmpresa = "TechCorp";

    // 3. Modificadores: Constantes (final) - Convenção UPPER_CASE
    public static final double PI = 3.14159;
    public static final int TAXA_LIMITE = 100;

    public static void main(String[] args) {

        System.out.println("=========================================");
        System.out.println("      DEMONSTRAÇÃO DE VARIÁVEIS EM JAVA   ");
        System.out.println("=========================================\n");

        // ---------------------------------------------------------
        // 1. SINTAXE BÁSICA E REATRIBUIÇÃO DE VALOR
        // ---------------------------------------------------------
        // Declaração inicial e alteração do valor respeitando o tipo
        int age = 3;
        System.out.println("Idade inicial: " + age);
        
        age = 35; // Reatribuição de valor
        System.out.println("Idade atualizada: " + age + "\n");

        // ---------------------------------------------------------
        // 2. TIPOS DE DADOS PRIMITIVOS
        // ---------------------------------------------------------
        System.out.println("--- 2.A. TIPOS PRIMITIVOS ---");
        
        byte bitByte = 100;                 // 1 byte (-128 a 127)
        short numeroCurto = 10000;          // 2 bytes (-32.768 a 32.767)
        int idade = 25;                     // 4 bytes (Inteiro padrão)
        long populacaoMundial = 8000000000L;// 8 bytes (Sufixo L obrigatório para longs grandes)
        
        float alturaFloat = 1.75f;          // 4 bytes (Precisão simples, sufixo f)
        double alturaDouble = 1.75;         // 8 bytes (Precisão dupla, padrão)
        
        boolean estaAtivo = true;           // 1 bit (true ou false)
        char genero = 'M';                  // 2 bytes (Caractere único entre aspas simples)

        System.out.println("Byte: " + bitByte);
        System.out.println("Short: " + numeroCurto);
        System.out.println("Int (Idade): " + idade);
        System.out.println("Long: " + populacaoMundial);
        System.out.println("Float: " + alturaFloat);
        System.out.println("Double: " + alturaDouble);
        System.out.println("Boolean (Ativo?): " + estaAtivo);
        System.out.println("Char (Gênero): " + genero + "\n");

        // ---------------------------------------------------------
        // 2.B. TIPOS POR REFERÊNCIA
        // ---------------------------------------------------------
        System.out.println("--- 2.B. TIPOS POR REFERÊNCIA ---");
        
        String nome = "Maria";              // Cadeia de caracteres (aspas duplas)
        String textoSaudacao = "Olá, mundo!";
        int[] numeros = {1, 2, 3, 4, 5};     // Array de inteiros

        System.out.println("String (Nome): " + nome);
        System.out.println("String (Mensagem): " + textoSaudacao);
        System.out.print("Array (Primeiro elemento): " + numeros[0] + "\n\n");

        // ---------------------------------------------------------
        // 3. MODIFICADORES DE VARIÁVEIS
        // ---------------------------------------------------------
        System.out.println("--- 3. MODIFICADORES E INFERÊNCIA ---");
        
        // A. Constantes (final)
        final double VALOR_PI = 3.14159;
        // VALOR_PI = 3.14; // ERRO DE COMPILAÇÃO! Não é possível reatribuir valor a uma constante.
        System.out.println("Constante PI: " + VALOR_PI);

        // B. Inferência de Tipo (var - Java 10+)
        var nomeInferido = "Carlos"; // O compilador infere como String
        var idadeInferida = 30;       // O compilador infere como int
        System.out.println("Var Inferido (String): " + nomeInferido);
        System.out.println("Var Inferido (int): " + idadeInferida + "\n");

        // ---------------------------------------------------------
        // 4. ESCOPO DE VARIÁVEIS LOCAL E DE BLOCO
        // ---------------------------------------------------------
        System.out.println("--- 4. ESCOPO DE VARIÁVEIS ---");
        
        int numeroLocal = 10; // Variável local do método main

        if (numeroLocal > 5) {
            // Variável de bloco: existe apenas dentro deste bloco 'if'
            String mensagemBloco = "O número local é maior que 5!";
            System.out.println("Dentro do bloco IF: " + mensagemBloco);
        }
        // System.out.println(mensagemBloco); // ERRO! Fora do escopo do 'if'.

        // Acessando variável estática da classe
        System.out.println("Empresa (Variável Estática): " + nomeEmpresa);
        
        // Para acessar a variável de instância, precisamos criar um objeto:
        variaveis meuObjeto = new variaveis();
        System.out.println("ID Usuário (Variável de Instância): " + meuObjeto.idUsuario + "\n");

        // ---------------------------------------------------------
        // 5. CONVENÇÕES E REGRAS DE NOMENCLATURA
        // ---------------------------------------------------------
        System.out.println("--- 5. REGRAS DE NOMENCLATURA ---");
        // - camelCase para variáveis: saldoDaConta, dataNascimento
        // - Sensível a maiúsculas/minúsculas: idade, Idade, IDADE são diferentes.
        // - Caracteres permitidos: letras, números, _ e $
        // - Não pode começar com números nem usar palavras reservadas (int, class, void, etc.)
        int saldoDaConta = 1500;
        int _contador = 1;
        double $valorComDesconto = 99.90;

        System.out.println("Exemplos válidos: " + saldoDaConta + ", " + _contador + ", " + $valorComDesconto);
        System.out.println("\n=========================================");
        System.out.println("           FIM DA EXECUÇÃO              ");
        System.out.println("=========================================");
    }

    public void meuMetodoExemplo() {
        // Exemplo de método demonstrando escopo local
        int numeroLocal = 10;
        if (numeroLocal > 5) {
            String mensagem = "Maior que 5";
            System.out.println(mensagem);
        }
    }
}