import java.util.InputMismatchException;
import java.util.Scanner;

public class exceçoes {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        try {
            System.out.print("Digite um número inteiro: ");
            int numero = scanner.nextInt();
            System.out.println("Você digitou: " + numero);
            
            // Divisão por zero
            System.out.print("Digite um divisor: ");
            int divisor = scanner.nextInt();
            int resultado = numero / divisor;
            System.out.println("Resultado da divisão: " + resultado);
            
        } catch (InputMismatchException e) {
            System.err.println("Erro: Você deve digitar um número inteiro!");
        } catch (ArithmeticException e) {
            System.err.println("Erro: Divisão por zero não é permitida!");
        } catch (Exception e) {
            System.err.println("Ocorreu um erro inesperado: " + e.getMessage());
        } finally {
            System.out.println("Bloco finally sempre é executado.");
            scanner.close();
        }
        
        // Exceção personalizada
        try {
            validarIdade(15);
        } catch (IdadeInvalidaException e) {
            System.err.println(e.getMessage());
        }
    }
    
    // Método que lança exceção personalizada
    public static void validarIdade(int idade) throws IdadeInvalidaException {
        if (idade < 18) {
            throw new IdadeInvalidaException("Idade mínima é 18 anos.");
        }
        System.out.println("Idade válida: " + idade);
    }
}

// Exceção personalizada
class IdadeInvalidaException extends Exception {
    public IdadeInvalidaException(String mensagem) {
        super(mensagem);
    }
}