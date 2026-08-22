public class Strings {
    public static void main(String[] args) {
        // Declaração de strings
        String str1 = "Hello";
        String str2 = new String("World");
 
        // Concatenação
        String resultado = str1 + " " + str2;
        System.out.println("Concatenação: " + resultado);
 
        // Comprimento da string
        System.out.println("Tamanho: " + resultado.length());
 
        // Acessar caracteres
        char primeiroChar = resultado.charAt(0);
        System.out.println("Primeiro caractere: " + primeiroChar);
 
        // Substring
        String sub = resultado.substring(6, 11);
        System.out.println("Substring: " + sub);
 
        // Comparação de strings
        boolean igual = str1.equals("Hello");
        System.out.println("str1 é igual a 'Hello'? " + igual);
 
        // Ignorando case na comparação
        boolean igualIgnoreCase = str1.equalsIgnoreCase("hElLo");
        System.out.println("Ignorando case: " + igualIgnoreCase);
 
        // Busca em strings
        int indice = resultado.indexOf("World");
        System.out.println("Índice de 'World': " + indice);
 
        // Substituição
        String novaStr = resultado.replace("World", "Java");
        System.out.println("Substituição: " + novaStr);
 
        // Maiúsculas e minúsculas
        System.out.println("Maiúsculas: " + resultado.toUpperCase());
        System.out.println("Minúsculas: " + resultado.toLowerCase());
 
        // Removendo espaços em branco
        String comEspacos = "   Java   ";
        System.out.println("Trim: '" + comEspacos.trim() + "'");
 
        // Split (dividir string)
        String frase = "Java é incrível";
        String[] palavras = frase.split(" ");
        System.out.println("Split:");
        for (String palavra : palavras) {
            System.out.println(palavra);
        }
 
        // Formatação de strings
        String nome = "Maria";
        int idade = 30;
        String formatada = String.format("Nome: %s, Idade: %d", nome, idade);
        System.out.println("String formatada: " + formatada);
 
        System.out.println();
        System.out.println("==== ExemploStringBuilder ====");
        ExemploStringBuilder.executar();
 
        System.out.println();
        System.out.println("==== MetodosString ====");
        MetodosString.executar();
    }
}
 
// Classe sem "public" — só a classe principal (Strings) pode ser public no arquivo.
// Por isso o método foi nomeado "executar()" em vez de "main()": assim conseguimos
// chamá-lo a partir do main de Strings, e ainda rodar a classe sozinha se quisermos.
class ExemploStringBuilder {
    public static void main(String[] args) {
        executar();
    }
 
    static void executar() {
        // Criando um StringBuilder
        StringBuilder sb = new StringBuilder("Java");
 
        // Append (adicionar ao final)
        sb.append(" é");
        sb.append(" poderoso");
        System.out.println(sb.toString());
 
        // Insert (inserir em posição específica)
        sb.insert(8, "muito ");
        System.out.println(sb.toString());
 
        // Delete (remover caracteres)
        sb.delete(8, 13);
        System.out.println(sb.toString());
 
        // Reverse (inverter string)
        sb.reverse();
        System.out.println("Invertido: " + sb.toString());
        sb.reverse(); // voltando ao normal
 
        // Capacidade e tamanho
        System.out.println("Tamanho: " + sb.length());
        System.out.println("Capacidade: " + sb.capacity());
 
        // Reduzir capacidade ao tamanho atual
        sb.trimToSize();
        System.out.println("Capacidade após trim: " + sb.capacity());
    }
}
 
class MetodosString {
    public static void main(String[] args) {
        executar();
    }
 
    static void executar() {
        String texto = "Java Programming";
 
        // Verifica se começa com determinado prefixo
        boolean comecaCom = texto.startsWith("Java");
        System.out.println("Começa com 'Java'? " + comecaCom);
 
        // Verifica se termina com determinado sufixo
        boolean terminaCom = texto.endsWith("ing");
        System.out.println("Termina com 'ing'? " + terminaCom);
 
        // Verifica se contém determinada sequência
        boolean contem = texto.contains("Pro");
        System.out.println("Contém 'Pro'? " + contem);
 
        // Comparação lexicográfica
        int comparacao = texto.compareTo("Java");
        System.out.println("Resultado da comparação: " + comparacao);
 
        // Verifica se string está vazia
        boolean vazia = texto.isEmpty();
        System.out.println("Está vazia? " + vazia);
 
        // Junção de strings (Java 8+)
        String joined = String.join("-", "Java", "is", "cool");
        System.out.println("String join: " + joined);
 
        // Repetição de string (Java 11+)
        String repetida = "Java ".repeat(3);
        System.out.println("String repetida: " + repetida);
    }
}
 