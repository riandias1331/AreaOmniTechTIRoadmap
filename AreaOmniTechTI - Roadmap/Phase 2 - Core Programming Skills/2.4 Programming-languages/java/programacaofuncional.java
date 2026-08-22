import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class programacaofuncional {
    public static void main(String[] args) {
        // Interfaces funcionais
        // Predicate
        Predicate<Integer> isPar = num -> num % 2 == 0;
        System.out.println("4 é par? " + isPar.test(4));
        
        // Function
        Function<Integer, Integer> quadrado = num -> num * num;
        System.out.println("Quadrado de 5: " + quadrado.apply(5));
        
        // Consumer
        Consumer<String> imprimir = System.out::println;
        imprimir.accept("Hello, Functional Java!");
        
        // Streams
        List<Integer> numeros = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
        
        // System.out.println("\nNúmeros pares:");
        // numeros.stream()
        //        .filter(isPar)
        //        .forEach(imprimir);
               
        // System.out.println("\nNúmeros ao quadrado:");
        // numeros.stream()
        //        .map(quadrado)
        //        .forEach(imprimir);
               
        System.out.println("\nSoma dos números: " + 
            numeros.stream()
                  .reduce(0, Integer::sum));
                  
        // Optional
        Optional<Integer> primeiroImpar = numeros.stream()
                                               .filter(n -> n % 2 != 0)
                                               .findFirst();
                                               
        primeiroImpar.ifPresent(n -> System.out.println("\nPrimeiro número ímpar: " + n));
        
        // Métodos de referência
        List<String> palavras = Arrays.asList("java", "python", "c", "javascript");
        
        System.out.println("\nPalavras em maiúsculas:");
        palavras.stream()
                .map(String::toUpperCase)
                .forEach(imprimir);
                
        // Coletando resultados
        List<Integer> numerosParesAoQuadrado = numeros.stream()
                                                     .filter(isPar)
                                                     .map(quadrado)
                                                     .collect(Collectors.toList());
                                                     
        System.out.println("\nNúmeros pares ao quadrado: " + numerosParesAoQuadrado);
        
        // Stream de strings
        String frase = "Programação funcional em Java é poderosa";
        System.out.println("\nPalavras com mais de 3 letras:");
        Stream.of(frase.split(" "))
              .filter(p -> p.length() > 3)
              .forEach(imprimir);
    }
}