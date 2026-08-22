import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class conexaobancodados {
    // Dados de conexão (substitua com seus dados)
    private static final String URL = "jdbc:mysql://localhost:3306/seubanco";
    private static final String USUARIO = "usuario";
    private static final String SENHA = "senha";
    
    public static void main(String[] args) {
        // Criar tabela (se não existir)
        criarTabela();
        
        // Inserir dados
        inserirDados("Alice", 25);
        inserirDados("Bob", 30);
        inserirDados("Charlie", 35);
        
        // Consultar dados
        consultarDados();
        
        // Atualizar dados
        atualizarDados(1, "Alice Smith", 26);
        
        // Consultar após atualização
        System.out.println("\nApós atualização:");
        consultarDados();
        
        // Deletar dados
        deletarDados(3);
        
        // Consultar após deleção
        System.out.println("\nApós deleção:");
        consultarDados();
    }
    
    private static Connection conectar() throws SQLException {
        return DriverManager.getConnection(URL, USUARIO, SENHA);
    }
    
    private static void criarTabela() {
        String sql = "CREATE TABLE IF NOT EXISTS pessoas (" +
                     "id INT AUTO_INCREMENT PRIMARY KEY, " +
                     "nome VARCHAR(100) NOT NULL, " +
                     "idade INT NOT NULL)";
        
        try (Connection conn = conectar();
             Statement stmt = conn.createStatement()) {
            stmt.execute(sql);
            System.out.println("Tabela criada com sucesso!");
        } catch (SQLException e) {
            System.err.println("Erro ao criar tabela: " + e.getMessage());
        }
    }
    
    private static void inserirDados(String nome, int idade) {
        String sql = "INSERT INTO pessoas (nome, idade) VALUES (?, ?)";
        
        try (Connection conn = conectar();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, nome);
            pstmt.setInt(2, idade);
            pstmt.executeUpdate();
            System.out.println("Dados inseridos com sucesso!");
        } catch (SQLException e) {
            System.err.println("Erro ao inserir dados: " + e.getMessage());
        }
    }
    
    private static void consultarDados() {
        String sql = "SELECT * FROM pessoas";
        
        try (Connection conn = conectar();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {
            
            System.out.println("\nRegistros na tabela:");
            while (rs.next()) {
                System.out.println("ID: " + rs.getInt("id") + 
                                 ", Nome: " + rs.getString("nome") + 
                                 ", Idade: " + rs.getInt("idade"));
            }
        } catch (SQLException e) {
            System.err.println("Erro ao consultar dados: " + e.getMessage());
        }
    }
    
    private static void atualizarDados(int id, String novoNome, int novaIdade) {
        String sql = "UPDATE pessoas SET nome = ?, idade = ? WHERE id = ?";
        
        try (Connection conn = conectar();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, novoNome);
            pstmt.setInt(2, novaIdade);
            pstmt.setInt(3, id);
            int linhasAfetadas = pstmt.executeUpdate();
            System.out.println(linhasAfetadas + " registro(s) atualizado(s)!");
        } catch (SQLException e) {
            System.err.println("Erro ao atualizar dados: " + e.getMessage());
        }
    }
    
    private static void deletarDados(int id) {
        String sql = "DELETE FROM pessoas WHERE id = ?";
        
        try (Connection conn = conectar();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            int linhasAfetadas = pstmt.executeUpdate();
            System.out.println(linhasAfetadas + " registro(s) deletado(s)!");
        } catch (SQLException e) {
            System.err.println("Erro ao deletar dados: " + e.getMessage());
        }
    }
}