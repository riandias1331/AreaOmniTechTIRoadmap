import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import javax.persistence.EntityManager;
import javax.persistence.EntityManagerFactory;
import javax.persistence.Persistence;

public class RevisaoJavaPoo {

    // ====================================================================
    // CONCEITOS ABORDADOS NAS QUESTÕES 1, 2, 3 E 4 (EXCEÇÕES)
    // ====================================================================

    /**
     * Questão 2: Em Java, a palavra-chave 'throws' é usada para:
     * (E) Especificar os tipos de exceções que um dado método pode causar.
     */
    public void demonstrarThrows() throws NullPointerException, MinhaExcecaoChecada {
        // Lógica que pode lançar a exceção
        if (Math.random() < 0.1) {
            throw new MinhaExcecaoChecada("Erro específico da aplicação.");
        }
    }

    /**
     * Questão 1: Em qual bloco deve ser inserida a operação de fechamento da
     * conexão com o banco de dados?
     * (E) finally
     * * Questão 4 (I, II, IV): 'try' para código que lança exceção, 'catch' para
     * manipular/tratar.
     */
    public void demonstrarTratamentoExcecao(String dado) {
        Connection conn = null; // Questão 8: Conexão JDBC
        PreparedStatement stmt = null;
        
        try { // Bloco 'try': Contém o código que PODE lançar a exceção. (Questão 4)
            
            // Simulação de operação que falha, como uma NullPointerException (Questão 1)
            if (dado == null) {
                // Questão 3: Um objeto de exceção possui, na linguagem Java, o método:
                // (E) getMessage() - Usado ao construir a exceção
                throw new NullPointerException("O dado de entrada não pode ser nulo.");
            }
            
            // Simulação de acesso a banco de dados (JDBC)
            conn = DriverManager.getConnection("jdbc:h2:mem:test");
            
            // Simulação de chamada a um método que Lança exceção checada (Questão 2)
            demonstrarThrows(); 

        } catch (NullPointerException e) { // Bloco 'catch': Captura e MANIPULA a exceção. (Questão 4)
            System.err.println("Erro: " + e.getMessage()); // Uso do getMessage() (Questão 3)
            // Questão 4 (III): O método toString() de um objeto de exceção retorna uma mensagem de erro.
            System.err.println("Detalhes: " + e.toString()); 

        } catch (MinhaExcecaoChecada e) {
            System.err.println("Exceção Checada: " + e.getMessage());

        } finally { // Bloco 'finally': SEMPRE executado, garantindo o fechamento. (Questão 1)
            System.out.println("\nExecutando bloco 'finally'...");
            if (conn != null) {
                try {
                    conn.close();
                    System.out.println("Conexão com banco de dados fechada (Questão 1).");
                } catch (SQLException e) {
                    System.err.println("Erro ao fechar conexão.");
                }
            }
        }
    }

    // ====================================================================
    // CONCEITOS ABORDADOS NAS QUESTÕES 5, 6 E 10 (THREADS)
    // ====================================================================
    
    // Questão 5: O que pode ser feito para que M seja executado somente por uma thread?
    // (D) Declarar o método M como synchronized.
    public synchronized void metodoM() {
        System.out.println("Método M (synchronized) executado por: " + Thread.currentThread().getName());
        try {
            // Questão 6: Uma thread pode entrar em estado de espera sincronizada
            // por tempo específico ou notificação.
            // O método sleep lança InterruptedException. (Questão 10 - C)
            System.out.println(Thread.currentThread().getName() + " vai dormir (sleep)...");
            Thread.sleep(500); // Entra em estado Timed Waiting (Espera Sincronizada)
            System.out.println(Thread.currentThread().getName() + " acordou.");
        } catch (InterruptedException e) {
            // Questão 10 (E): interrupt() não encerra imediatamente, apenas sinaliza.
            Thread.currentThread().interrupt(); 
            System.out.println("Thread interrompida.");
        }
    }

    /**
     * Questão 10: Em relação à criação e controle de threads, assinale a correta.
     * (C) O método sleep() faz com que o thread atual pause sua execução por um 
     * tempo determinado, mas ele pode lançar a exceção InterruptedException.
     */
    public void demonstrarThreads() {
        Runnable tarefa = () -> { // Usa interface Runnable (Questão 10 - B)
            metodoM();
        };

        Thread t1 = new Thread(tarefa, "Thread-1");
        Thread t2 = new Thread(tarefa, "Thread-2");

        // Questão 10 (A): O método 'run()' NÃO inicia execução concorrente.
        // t1.run(); // Errado!

        t1.start(); // Inicia execução concorrente
        t2.start(); // Inicia execução concorrente
        
        // Simulação do erro da Questão 10 (D) - não tente fazer isso em código real!
        // try {
        //     t1.join();
        //     t1.start(); // Lançaria IllegalThreadStateException
        // } catch (InterruptedException e) {}
    }


    // ====================================================================
    // CONCEITOS ABORDADOS NAS QUESTÕES 7, 8 E 9 (DAO/JPA/JDBC)
    // ====================================================================
    
    /**
     * Questão 8: O controle transacional é modificado desligando-se o modo 
     * automático, o que é viabilizado pelo método:
     * (D) rollback.
     */
    public void demonstrarTransacaoJDBC() {
        Connection conn = null;
        try {
            conn = DriverManager.getConnection("jdbc:h2:mem:transacao");
            
            // Desligando o auto-commit para controle manual (Questão 8)
            conn.setAutoCommit(false); 

            // Operação DML 1: INSERT
            // Operação DML 2: UPDATE (Questão 7)
            
            // Simulação de erro em DML (Data Manipulation Language)
            boolean erro = true;
            if (erro) {
                // Cancela todas as operações DML desde o último commit (Questão 8)
                System.out.println("\nTransação JDBC: Ocorreu erro, chamando rollback()...");
                conn.rollback(); 
            } else {
                conn.commit();
            }
            
        } catch (SQLException e) {
            e.printStackTrace();
        } finally {
            if (conn != null) {
                try {
                    conn.close();
                } catch (SQLException e) {}
            }
        }
    }

    // Simulação de uma Entidade JPA
    @javax.persistence.Entity
    public static class Entidade {
        @javax.persistence.Id
        private Long id;
        private String nome;
        // Getters e Setters
        // ...
    }

    /**
     * Questão 9: Na obtenção de uma coleção de entidades a partir de consulta JPQL,
     * ocorre com base no método:
     * (A) getResultList.
     * * Questão 7: Em um DAO, o método 'alterar' invocaria um comando do tipo:
     * (E) UPDATE. (Métodos de acesso a dados)
     */
    public void demonstrarJPA() {
        // Simulação de uso do JPA
        EntityManagerFactory emf = Persistence.createEntityManagerFactory("pu");
        EntityManager em = emf.createEntityManager();

        try {
            // Simulação de consulta JPQL (Java Persistence Query Language)
            javax.persistence.Query query = em.createQuery("SELECT e FROM Entidade e WHERE e.nome LIKE :padrao");
            query.setParameter("padrao", "Teste%");

            // Obtenção da coleção de entidades (Questão 9)
            List<Entidade> resultados = (List<Entidade>) query.getResultList();
            
            System.out.println("\nJPA: Consulta com getResultList() executada.");
            // Na vida real, o DAO chamaria em.merge(entidade) que resultaria em um UPDATE (Questão 7)

        } finally {
            em.close();
            emf.close();
        }
    }
    
    public static void main(String[] args) {
        RevisaoJavaPoo revisao = new RevisaoJavaPoo();

        System.out.println("--- DEMONSTRAÇÃO EXCEÇÕES (QUESTÕES 1, 2, 3, 4) ---");
        revisao.demonstrarTratamentoExcecao("Valor OK");
        revisao.demonstrarTratamentoExcecao(null);
        
        System.out.println("\n--- DEMONSTRAÇÃO THREADS (QUESTÕES 5, 6, 10) ---");
        revisao.demonstrarThreads();
        
        // Garantir que as threads terminem antes de prosseguir
        try {
            Thread.sleep(2000); 
        } catch (InterruptedException e) {}
        
        System.out.println("\n--- DEMONSTRAÇÃO JDBC/JPA (QUESTÕES 7, 8, 9) ---");
        revisao.demonstrarTransacaoJDBC();
        revisao.demonstrarJPA();
    }
}

// Exceção customizada (Questão 2)
class MinhaExcecaoChecada extends Exception {
    public MinhaExcecaoChecada(String message) {
        super(message);
    }
}