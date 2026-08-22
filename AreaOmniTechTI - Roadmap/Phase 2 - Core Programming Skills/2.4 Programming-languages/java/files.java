import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

public class files{
    public static void main(String[] args) {
        // Escrevendo em arquivo
        try (BufferedWriter writer = new BufferedWriter(new FileWriter("exemplo.txt"))) {
            writer.write("Linha 1\n");
            writer.write("Linha 2\n");
            writer.write("Linha 3\n");
            System.out.println("Arquivo escrito com sucesso!");
        } catch (IOException e) {
            System.err.println("Erro ao escrever no arquivo: " + e.getMessage());
        }
        
        // Lendo arquivo linha por linha (forma tradicional)
        System.out.println("\nLendo arquivo (BufferedReader):");
        try (BufferedReader reader = new BufferedReader(new FileReader("exemplo.txt"))) {
            String linha;
            while ((linha = reader.readLine()) != null) {
                System.out.println(linha);
            }
        } catch (IOException e) {
            System.err.println("Erro ao ler o arquivo: " + e.getMessage());
        }
        
        // Lendo arquivo com Files (Java 7+)
        System.out.println("\nLendo arquivo (Files.readAllLines):");
        try {
            List<String> linhas = Files.readAllLines(Paths.get("exemplo.txt"));
            for (String linha : linhas) {
                System.out.println(linha);
            }
        } catch (IOException e) {
            System.err.println("Erro ao ler o arquivo: " + e.getMessage());
        }
        
        // Manipulando arquivos e diretórios
        Path path = Paths.get("exemplo.txt");
        try {
            System.out.println("\nInformações do arquivo:");
            System.out.println("Tamanho: " + Files.size(path) + " bytes");
            System.out.println("É um diretório? " + Files.isDirectory(path));
            System.out.println("Última modificação: " + Files.getLastModifiedTime(path));
            
            // Criando diretório
            File dir = new File("meu_diretorio");
            if (dir.mkdir()) {
                System.out.println("\nDiretório criado com sucesso!");
                
                // Movendo arquivo para o novo diretório
                Path destino = Paths.get("meu_diretorio/exemplo_movido.txt");
                Files.move(path, destino);
                System.out.println("Arquivo movido para: " + destino);
            }
        } catch (IOException e) {
            System.err.println("Erro ao manipular arquivo: " + e.getMessage());
        }
    }
}