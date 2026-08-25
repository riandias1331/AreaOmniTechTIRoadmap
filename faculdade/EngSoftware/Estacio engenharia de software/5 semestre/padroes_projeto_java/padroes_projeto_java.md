# 🧩 Padrões de Projeto em Java — Guia Completo para Prova

> **Disciplina:** Padrões de Projeto (Design Patterns)  
> **Foco:** Java, JPA, Arquitetura de Software, GRASP, POO

---

## 📌 Índice Rápido

- [🏗️ Padrões Criacionais](#️-padrões-criacionais)
- [🔧 Padrões Estruturais](#-padrões-estruturais)
- [🧠 Padrões Comportamentais](#-padrões-comportamentais)
- [🎯 Padrões GRASP](#-padrões-grasp)
- [📦 Padrões Arquiteturais](#-padrões-arquiteturais)
- [🗃️ JPA e Persistência](#️-jpa-e-persistência)
- [📝 Resumo Rápido para Prova](#-resumo-rápido-para-prova)

---

## 🏗️ Padrões Criacionais

| Padrão | Propósito | Exemplo em Java |
|--------|-----------|-----------------|
| **Abstract Factory** | Criar famílias de objetos relacionados sem especificar classes concretas. | `ConnectionFactory`, `GUIFactory` |
| **Singleton** | Garantir que uma classe tenha **apenas uma instância** em toda a aplicação. | `Runtime.getRuntime()`, `Logger` |
| **Builder** | Construir objetos complexos **passo a passo**. | `StringBuilder`, `Person.Builder()` |
| **Prototype** | Criar novos objetos **clonando** instâncias existentes. | `clone()` method, `PrototypeRegistry` |

---

### 🔍 Exemplo Prático — Builder

```java
public class Person {
    private String name;
    private int age;
    private String email;

    private Person(Builder builder) {
        this.name = builder.name;
        this.age = builder.age;
        this.email = builder.email;
    }

    public static class Builder {
        private String name;
        private int age;
        private String email;

        public Builder name(String name) { this.name = name; return this; }
        public Builder age(int age) { this.age = age; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Person build() { return new Person(this); }
    }
}

// Uso:
Person p = new Person.Builder().name("João").age(30).email("joao@email.com").build();
🔧 Padrões Estruturais
Padrão	Propósito	Exemplo em Java
Facade	Fornecer uma interface simplificada para um subsistema complexo.	JavaMailSender, JdbcTemplate
Decorator	Adicionar funcionalidades dinamicamente a um objeto.	BufferedReader(new FileReader(...))
Flyweight	Compartilhar objetos imutáveis para economizar memória.	Integer.valueOf(127), String.intern()
Composite	Tratar objetos individuais e agregados de forma uniforme.	JComponent (Swing), pastas/arquivos
Adapter	Converter uma interface em outra compatível.	InputStreamReader, Arrays.asList()
🔍 Exemplo Prático — Decorator
java
// Lendo arquivo com buffer (decorator)
Reader reader = new BufferedReader(new FileReader("arquivo.txt"));
🔍 Exemplo Prático — Adapter
java
// Adapter para integrar API externa
public class PayPalAdapter implements PaymentProcessor {
    private PayPalAPI paypal;

    @Override
    public void processPayment(double amount) {
        paypal.sendPayment(amount);
    }
}
🧠 Padrões Comportamentais
Padrão	Propósito	Exemplo em Java
Template Method	Definir o esqueleto de um algoritmo, adiando passos para subclasses.	AbstractList, HttpServlet
Strategy	Permitir a troca de algoritmos em tempo de execução.	Comparator, EncryptionStrategy
Observer	Notificar múltiplos objetos quando um estado muda.	EventListener, PropertyChangeListener
Command	Encapsular uma requisição como objeto.	Runnable, JMenuItem
State	Alterar comportamento de um objeto quando seu estado interno muda.	State pattern em Máquinas de Estado
🔍 Exemplo Prático — Template Method
java
public abstract class DataProcessor {
    public final void process() {
        loadData();
        processData();
        saveData();
    }
    protected abstract void loadData();
    protected abstract void processData();
    protected abstract void saveData();
}
🎯 Padrões GRASP
Padrão	Propósito	Exemplo
Especialista na Informação (Information Expert)	Atribuir responsabilidades à classe que possui os dados (getters/setters).	Person.calculateAge() em vez de AgeCalculator.calculate(Person)
Baixo Acoplamento	Reduzir dependências entre classes.	Usar interfaces em vez de classes concretas
Alta Coesão	Manter uma classe com responsabilidade única e bem definida.	Uma classe OrderService gerencia apenas pedidos
Controlador	Receber e coordenar eventos do sistema.	UserController em MVC
🔍 Coesão Procedural (CUIDADO!)
⚠️ Coesão Procedural é um anti-padrão — ocorre quando um módulo executa um caso de uso inteiro sozinho, sem distribuir responsabilidades.
Isso gera "God Classes" e código espaguete! ❌

📦 Padrões Arquiteturais
Padrão	Propósito	Exemplo
Broker	Coordenar comunicação entre componentes distribuídos.	CORBA, RMI, Microservices com API Gateway
MVC	Separar Model (dados), View (interface) e Controller (lógica).	Spring MVC, JSF
REST	Comunicação stateless via HTTP com recursos.	APIs RESTful com JSON
SOA	Serviços reutilizáveis e interoperáveis.	Web Services, ESB
🔍 Broker — Exemplo Conceitual
text
[Cliente] <---> [Broker] <---> [Servidor A]
                 |
                 +---------> [Servidor B]
🗃️ JPA e Persistência
Conceito	Explicação
EntityManager	Gerencia o ciclo de vida das entidades (persistir, buscar, remover).
@Entity	Marca a classe como entidade JPA.
@Table	Mapeia a classe para uma tabela do banco de dados.
@Id	Define a chave primária.
@Column	Mapeia um atributo para uma coluna específica.
@OneToOne	Relacionamento 1:1 (ex: Pessoa ↔ CPF).
@OneToMany / @ManyToOne	Relacionamentos 1:N e N:1.
@ManyToMany	Relacionamento N:N (ex: Aluno ↔ Disciplina).
🔍 Exemplo JPA
java
@Entity
@Table(name = "pessoas")
public class Person {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome_completo", nullable = false)
    private String name;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "cpf_id")
    private Document document;

    // getters e setters
}
📝 Resumo Rápido para Prova
✅ Padrões em Uma Frase
Padrão	Frase Resumo
Singleton	"Só pode existir UM."
Builder	"Construa passo a passo."
Adapter	"Traduza uma interface em outra."
Facade	"Simplifique um sistema complexo."
Decorator	"Envolva para adicionar comportamento."
Composite	"Trate parte e todo da mesma forma."
Template Method	"Defina o esqueleto, deixe os detalhes para depois."
Broker	"Mediador entre componentes distribuídos."
Information Expert	"Quem tem os dados, faz a operação."
EntityManager	"Gerente das entidades JPA."
🔢 Códigos HTTP (REST)
Código	Significado
200	OK — requisição bem-sucedida
201	Created — recurso criado
204	No Content — sucesso sem retorno
400	Bad Request — erro do cliente
404	Not Found — recurso não encontrado
500	Internal Server Error — erro no servidor
🧪 JUnit — Asserções
java
assertEquals(1, 1);           // ✅ verdadeiro
assertTrue(condicao);          // ✅ se condição for true
assertNotNull(objeto);         // ✅ se objeto não for nulo
assertThrows(Exception.class, () -> metodo());
🧩 jQuery — Seletores e Eventos
Código	Explicação
$("#id")	Seleciona elemento por ID
$(".classe")	Seleciona por classe CSS
$("#confirma").on("click", executar);	Associa evento click à função executar
$("#dialog").dialog();	Cria uma janela modal com jQuery UI
📊 Comparativo Final — Padrões de Projeto
Categoria	Padrões Incluídos
Criacionais	Singleton, Builder, Abstract Factory, Prototype
Estruturais	Facade, Decorator, Adapter, Composite, Flyweight
Comportamentais	Template Method, Strategy, Observer, Command, State
GRASP	Information Expert, Baixo Acoplamento, Alta Coesão, Controlador
Arquiteturais	Broker, MVC, REST, SOA
🚀 Dica Final para a Prova
🧠 Decore as frases-resumo e associe cada padrão a um exemplo prático em Java.
📚 Revise os códigos JPA e os status HTTP.
🧪 Treine JUnit e jQuery com os exemplos acima.
💡 Lembre-se: coesão procedural = bad smell (evite!).

✅ Arquivo 100% otimizado para VS Code (Markdown) — com tabelas, emojis, exemplos práticos, códigos Java e resumo para prova.
📂 Salve como padroes_projeto_java_prova.md e arrase na sua avaliação! 🎯