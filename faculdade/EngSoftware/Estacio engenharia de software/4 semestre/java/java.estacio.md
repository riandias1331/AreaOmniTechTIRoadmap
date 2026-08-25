# Java Completo — Fundamentos, Sintaxe e Programação Orientada a Objetos (POO)

## 🚀 Introdução

Java é uma **linguagem de programação orientada a objetos**, **fortemente tipada** e **portátil**, executada em qualquer sistema com a **JVM (Java Virtual Machine)**. Criada pela **Sun Microsystems** (atualmente Oracle) em 1995, é amplamente usada em backend, desenvolvimento Android, sistemas corporativos e aplicações distribuídas.

### Comandos Básicos

bash

`# Verificar se o Java está instaladojava -version# Compilar um arquivo Javajavac Main.java# Executar o arquivo compiladojava Main`

---

## 🧩 Estrutura Básica de um Programa Java

java

`public class Main {    public static void main(String[] args) {        System.out.println("Olá, mundo!");    }}`

### Explicação:

- public class Main: Define uma classe pública chamada *Main*.
- public static void main(String[] args): Ponto de entrada do programa.
- System.out.println(): Imprime texto no console.

---

## 🧱 Tipos de Dados

Java é **estaticamente tipada**, exigindo a declaração explícita do tipo de variável. Existem **8 tipos primitivos** e **tipos não primitivos (referência)**, como String.

### Tipos Primitivos

| Tipo | Descrição | Tamanho | Valor Padrão | Exemplo |
| --- | --- | --- | --- | --- |
| byte | Números inteiros pequenos | 1 byte | 0 | byte nivel = 10; |
| short | Números inteiros curtos | 2 bytes | 0 | short pontos = 300; |
| int | Números inteiros | 4 bytes | 0 | int idade = 20; |
| long | Números inteiros longos | 8 bytes | 0L | long populacao = 8000000000L; |
| float | Números decimais simples | 4 bytes | 0.0f | float altura = 1.75f; |
| double | Números decimais precisos | 8 bytes | 0.0d | double peso = 72.5; |
| boolean | Verdadeiro ou falso | 1 bit | false | boolean ativo = true; |
| char | Um único caractere Unicode | 2 bytes | '' | char letra = 'A'; |

### Exemplo de Tipos Primitivos

java

`public class TiposPrimitivos {    public static void main(String[] args) {        byte idadeByte = 25;        short numeroCurto = 1000;        int idade = 20;        long distancia = 15000000000L;        float preco = 9.99f;        double salario = 4500.75;        boolean ativo = true;        char genero = 'M';        System.out.println("Idade: " + idade);        System.out.println("Distância: " + distancia);        System.out.println("Preço: " + preco);        System.out.println("Salário: " + salario);        System.out.println("Ativo: " + ativo);        System.out.println("Gênero: " + genero);    }}`

### Tipo Não Primitivo — String

String é uma classe que representa texto.

java

`public class ExemploString {    public static void main(String[] args) {        String nome = "Rian";        String saudacao = "Olá, " + nome + "!";        int tamanho = nome.length();        System.out.println(saudacao);        System.out.println("Tamanho do nome: " + tamanho);        System.out.println("Em maiúsculas: " + nome.toUpperCase());        System.out.println("Em minúsculas: " + nome.toLowerCase());        System.out.println("Primeira letra: " + nome.charAt(0));    }}`

### Wrappers (Classes de Empacotamento)

Cada tipo primitivo possui uma **classe Wrapper** para tratá-lo como objeto.

| Tipo Primitivo | Classe Wrapper |
| --- | --- |
| byte | Byte |
| short | Short |
| int | Integer |
| long | Long |
| float | Float |
| double | Double |
| boolean | Boolean |
| char | Character |

java

`public class ExemploWrappers {    public static void main(String[] args) {        Integer idade = 25;        Double salario = 3500.50;        Boolean ativo = true;        System.out.println("Idade: " + idade);        System.out.println("Salário: " + salario);        System.out.println("Ativo: " + ativo);        // Autoboxing e unboxing        int idadePrimitivo = idade;        System.out.println("Idade primitiva: " + idadePrimitivo);    }}`

---

## 📦 Arrays

Arrays armazenam múltiplos valores do mesmo tipo em uma única variável.

java

`public class ExemploArray {    public static void main(String[] args) {        int[] numeros = {10, 20, 30, 40, 50};        System.out.println("Primeiro número: " + numeros[0]);        System.out.println("Tamanho do array: " + numeros.length);        for (int i = 0; i < numeros.length; i++) {            System.out.println("Posição " + i + ": " + numeros[i]);        }        // For-each        for (int n : numeros) {            System.out.println(n);        }    }}`

---

## 🔁 Estruturas de Controle

### Condicional (if-else)

java

`int idade = 18;if (idade >= 18) {    System.out.println("Maior de idade");} else {    System.out.println("Menor de idade");}`

### Switch

java

`int dia = 3;switch (dia) {    case 1: System.out.println("Domingo"); break;    case 2: System.out.println("Segunda"); break;    default: System.out.println("Outro dia");}`

---

## 🔄 Estruturas de Repetição

### For

java

`for (int i = 0; i < 5; i++) {    System.out.println("Contagem: " + i);}`

### While

java

`int j = 0;while (j < 3) {    System.out.println("Número: " + j);    j++;}`

---

## 🧮 Métodos (Funções)

java

`public class Calculadora {    public static int somar(int a, int b) {        return a + b;    }    public static void main(String[] args) {        int resultado = somar(10, 5);        System.out.println("Resultado: " + resultado);    }}`

---

## 🧱 Programação Orientada a Objetos (POO)

### Classes e Objetos

Uma **classe** é um modelo para criar **objetos**, que são instâncias da classe.

java

`public class Pessoa {    String nome;    int idade;    void apresentar() {        System.out.println("Olá, meu nome é " + nome);    }}public class Main {    public static void main(String[] args) {        Pessoa p = new Pessoa();        p.nome = "Rian";        p.idade = 20;        p.apresentar();    }}`

### Instanciação de Classes

java

`Aluno objetoAluno = new Aluno();`

### Construtores

java

`public class Carro {    String modelo;    int ano;    Carro(String modelo, int ano) {        this.modelo = modelo;        this.ano = ano;    }    void mostrarInfo() {        System.out.println(modelo + " - " + ano);    }}class Main {    public static void main(String[] args) {        Carro c = new Carro("Civic", 2020);        c.mostrarInfo();    }}`

### Encapsulamento

Usa modificadores como private, public e protected para controlar acesso aos atributos e métodos.

java

`public class Conta {    private double saldo;    public void depositar(double valor) {        saldo += valor;    }    public double getSaldo() {        return saldo;    }}`

**Exemplo Completo de Encapsulamento**

java

`import java.util.Random;public class Pessoa {    private String nome;    private double codigo_identificador;    private Random aleatorio;    public Pessoa(String nome) {        aleatorio = new Random();        this.setNome(nome);        this.codigo_identificador = aleatorio.nextDouble();    }    private void setNome(String nome) {        this.nome = nome;    }    public String getNome() {        return this.nome;    }    public double getCodigoIdentificador() {        return this.codigo_identificador;    }    public static void main(String[] args) {        Pessoa p1 = new Pessoa("Teste A");        System.out.println("Pessoa 1: " + p1.getNome());    }}`

### Herança

Permite que uma classe (subclasse) herde atributos e métodos de outra (superclasse).

java

`class Animal {    void emitirSom() {        System.out.println("Som genérico");    }}class Cachorro extends Animal {    void emitirSom() {        System.out.println("Au au!");    }}class Main {    public static void main(String[] args) {        Cachorro c = new Cachorro();        c.emitirSom();    }}`

**Hierarquia de Herança**

- Uma **superclasse** define características gerais.
- **Subclasses** especializam comportamentos.
- Ex.: Cachorro e Gato herdam de Animal.

**Substituição de Liskov**

- Um objeto de uma subclasse pode substituir um objeto da superclasse sem quebrar o programa.

### Polimorfismo

Permite que objetos de diferentes classes sejam tratados como instâncias de uma superclasse.

java

`Animal a = new Cachorro();a.emitirSom(); // Saída: Au au!`

### Classes Abstratas

Não podem ser instanciadas, servem como modelos para subclasses.

java

`abstract class Forma {    abstract void desenhar();}class Circulo extends Forma {    void desenhar() {        System.out.println("Desenhando um círculo");    }}`

### Interfaces

Definem contratos que as classes devem implementar.

java

`interface Sonho {    void sonhar();}class Aluno implements Sonho {    public void sonhar() {        System.out.println("Sonhando com aprovação!");    }}`

**Herança e Interfaces Aninhadas**

- Uma classe que estende outra pública herda seus membros com os modificadores originais.
- Ex.: Uma classe interna protected é visível para subclasses em pacotes distintos.

### Associação, Agregação e Composição

- **Associação**: Relação genérica entre classes (ex.: Aluno e Curso).
- **Agregação**: Relação "tem-um" onde objetos podem existir independentemente (ex.: Escola com Departamentos).
- **Composição**: Relação forte onde objetos dependem da classe pai (ex.: Escola com Endereco).

java

`class Escola {    private String nome, CNPJ;    private Endereco endereco;    private Departamento[] departamentos;    private Aluno[] discentes;    private int nr_discentes, nr_departamentos;    public Escola(String nome, String CNPJ) {        this.nome = nome;        this.CNPJ = CNPJ;        this.departamentos = new Departamento[10];        this.discentes = new Aluno[1000];        this.nr_departamentos = 0;        this.nr_discentes = 0;    }    public void criarDepartamento(String nomeDepartamento) {        if (nr_departamentos <= 10) {            departamentos[nr_departamentos] = new Departamento(nomeDepartamento);            nr_departamentos++;        } else {            System.out.println("Não é possível criar outro Departamento.");        }    }    public void matricularAluno(Aluno novoAluno) {        discentes[nr_discentes] = novoAluno;        nr_discentes++;    }}`

---

## ⚙️ Exceções

Java usa **exceções** para lidar com erros, gerenciadas pela JVM.

### Tipos de Exceções

- **Checked (Explícitas)**: Devem ser tratadas (ex.: IOException).
- **Unchecked (Implícitas)**: Não exigem tratamento (ex.: ArithmeticException).

**Classes Principais**

- Error: Erros graves (ex.: OutOfMemoryError).
- Exception: Erros recuperáveis (ex.: NullPointerException).

**Mecanismo de Tratamento**

- try: Bloco onde o erro pode ocorrer.
- catch: Trata o erro.
- finally: Executa sempre, com ou sem erro.
- throw: Lança uma exceção manualmente.
- throws: Declara exceções no método.

java

`try {    int resultado = 10 / 0;} catch (ArithmeticException e) {    System.out.println("Erro: divisão por zero!");} finally {    System.out.println("Fim da execução");}`

---

## 💾 Manipulação de Arquivos

java

`import java.io.FileWriter;import java.io.IOException;public class Arquivo {    public static void main(String[] args) {        try {            FileWriter fw = new FileWriter("dados.txt");            fw.write("Aprendendo Java!");            fw.close();        } catch (IOException e) {            e.printStackTrace();        }    }}`

---

## 🧰 Pacotes e Imports

java

`package util;public class MathUtil {    public static int quadrado(int x) {        return x * x;    }}`

java

`import util.MathUtil;public class Main {    public static void main(String[] args) {        System.out.println(MathUtil.quadrado(5));    }}`

---

## 🗃️ Coleções em Java

Java oferece o **Collections Framework** para manipular grupos de objetos.

### Interfaces Principais

- **Set**: Coleção sem duplicatas (ex.: HashSet).
- **List**: Lista ordenada, permite duplicatas (ex.: ArrayList).
- **Queue**: Fila para processamento ordenado (ex.: LinkedList).
- **Deque**: Fila de dupla entrada (ex.: ArrayDeque).
- **Map**: Mapeia chaves para valores (ex.: HashMap).

### Métodos Comuns

| Método | Comportamento |
| --- | --- |
| add(Object e) | Insere um elemento na coleção. |
| addAll(Collection c) | Adiciona elementos de outra coleção. |
| clear() | Remove todos os elementos. |
| contains(Object c) | Verifica se um elemento está na coleção. |
| isEmpty() | Verifica se a coleção está vazia. |
| size() | Retorna o número de elementos. |
| toArray() | Converte a coleção em um array. |
| remove(Object e) | Remove um elemento da coleção. |
| removeAll(Collection c) | Remove todos os elementos de uma coleção. |
| retainAll(Collection c) | Remove todos os elementos exceto os de outra coleção. |
| equals(Object e) | Verifica se dois objetos são iguais. |
| hashCode() | Retorna o hash de uma coleção. |
| iterator() | Retorna um iterador para percorrer a coleção. |

**Exemplo com ArrayList**

java

`import java.util.ArrayList;public class Main {    public static void main(String[] args) {        ArrayList<String> nomes = new ArrayList<>();        nomes.add("Ana");        nomes.add("João");        System.out.println(nomes); // [Ana, João]    }}`

---

## 🛠️ Java JDK e IDEs

### O que é Java JDK?

- **JDK (Java Development Kit)**: Conjunto de ferramentas para desenvolver em Java, incluindo compilador (javac), JVM e bibliotecas padrão.
- **JRE (Java Runtime Environment)**: Subconjunto do JDK, apenas para executar programas Java.

### OpenJDK

- Versão open-source do JDK, mantida pela comunidade.
- Alternativa ao JDK da Oracle, usada em projetos open-source.

### O que é Eclipse?

- **Eclipse**: IDE popular para Java, com suporte a edição, depuração e integração com Maven e Git.

### Melhores IDEs para Java (2025)

1. **IntelliJ IDEA**: Poderosa, com autocompletar inteligente e integração avançada.
2. **Eclipse**: Gratuito, robusto, ideal para projetos corporativos.
3. **VS Code**: Leve, com extensões para Java (ex.: Java Extension Pack).
4. **NetBeans**: Simples, com suporte nativo a Java EE.

---

## 🔗 Banco de Dados e Java

### JDBC (Java Database Connectivity)

Permite conectar Java a bancos de dados relacionais (ex.: PostgreSQL, MySQL).

**4 Tipos de Drivers JDBC**

1. **JDBC-ODBC Bridge**: Usa ODBC (obsoleto).
2. **JDBC-Native API**: Usa bibliotecas nativas do banco.
3. **Network Protocol**: Comunicação via rede (ex.: MySQL Connector).
4. **Pure Java**: Driver 100% Java, mais portátil (ex.: PostgreSQL JDBC).

**Exemplo com PostgreSQL**

java

`import java.sql.Connection;import java.sql.DriverManager;import java.sql.ResultSet;import java.sql.Statement;public class Main {    public static void main(String[] args) {        try {            Connection conn = DriverManager.getConnection("jdbc:postgresql://localhost:5432/escola", "user", "password");            Statement stmt = conn.createStatement();            ResultSet rs = stmt.executeQuery("SELECT * FROM alunos");            while (rs.next()) {                System.out.println(rs.getString("nome"));            }            conn.close();        } catch (Exception e) {            e.printStackTrace();        }    }}`

### Integração com MongoDB

Usa drivers como mongo-java-driver para bancos NoSQL.

java

`import com.mongodb.client.MongoClients;import com.mongodb.client.MongoCollection;import org.bson.Document;public class Main {    public static void main(String[] args) {        var client = MongoClients.create("mongodb://localhost:27017");        var db = client.getDatabase("escola");        MongoCollection<Document> alunos = db.getCollection("alunos");        Document aluno = new Document("nome", "Ana").append("idade", 20);        alunos.insertOne(aluno);    }}`

---

## ⚡ Programação Paralela em Java: Threads

Threads permitem **execução concorrente** dentro de um processo, compartilhando o mesmo espaço de memória.

**Exemplo de Thread**

java

`public class MinhaThread extends Thread {    public void run() {        System.out.println("Thread executando: " + Thread.currentThread().getName());    }    public static void main(String[] args) {        MinhaThread t1 = new MinhaThread();        t1.start();    }}`

**Paralelismo**

- Usa múltiplos núcleos para executar tarefas simultaneamente.
- Ex.: ExecutorService para gerenciar pool de threads.

---

## 🔍 Métodos da Classe Object

A classe Object é a superclasse de todas as classes em Java.

| Método | Descrição |
| --- | --- |
| toString() | Retorna representação em string do objeto. |
| equals(Object) | Compara igualdade entre objetos. |
| hashCode() | Gera um código hash para o objeto. |
| instanceof | Verifica se um objeto pertence a uma classe. |

**Exemplo**

java

`public class Aluno {    private String nome;    public Aluno(String nome) {        this.nome = nome;    }    @Override    public String toString() {        return "Aluno: " + nome;    }    @Override    public boolean equals(Object obj) {        if (obj instanceof Aluno) {            return this.nome.equals(((Aluno) obj).nome);        }        return false;    }    public static void main(String[] args) {        Aluno a1 = new Aluno("Ana");        Aluno a2 = new Aluno("Ana");        System.out.println(a1.equals(a2)); // true        System.out.println(a1); // Aluno: Ana    }}`

---

## 🧬 Herança Múltipla e Problemas

Java **não suporta herança múltipla** de classes para evitar ambiguidades (ex.: conflito de métodos). Usa **interfaces** para simular herança múltipla.

**Exemplo com Interfaces**

java

`interface Corredor {    void correr();}interface Nadador {    void nadar();}class Atleta implements Corredor, Nadador {    public void correr() {        System.out.println("Correndo!");    }    public void nadar() {        System.out.println("Nadando!");    }}`

**Problemas da Herança Múltipla**

- **Diamante**: Conflito quando duas superclasses têm o mesmo método.
- Solução: Interfaces com métodos default (Java 8+).

---

## 🏛️ Inner Classes

Classes definidas dentro de outras classes.

java

`public class Escola {    class Departamento {        String nome;        Departamento(String nome) {            this.nome = nome;        }    }    public static void main(String[] args) {        Escola escola = new Escola();        Departamento dep = escola.new Departamento("TI");        System.out.println(dep.nome);    }}`

---

## 🛠️ Declaração de Classes e Modificadores

### Modificadores

- public: Acesso irrestrito.
- protected: Acesso na mesma classe, subclasses ou mesmo pacote.
- private: Acesso apenas na mesma classe.
- abstract: Classe/método não instanciável, deve ser implementado por subclasses.
- final: Impede herança (classe) ou sobrescrita (método).
- static: Pertence à classe, não a instâncias.
- strictfp: Garante precisão em cálculos de ponto flutuante.

**Exemplo com Modificadores**

java

`@Deprecated@SuppressWarnings("deprecation")public abstract strictfp class Aluno extends Pessoa implements Sonho {    private String nome;    public void inserirNome(String nn) {        nome = nn;    }    public String recuperarNome() {        return nome;    }}`

---

## 🌐 Java Backend

Java é amplamente usado em **backend corporativo** com frameworks como:

- **Spring Boot**: APIs REST e microsserviços.
- **Jakarta EE**: Aplicações corporativas.
- **Quarkus/Micronaut**: Soluções modernas para nuvem.

---

## 🆕 Boas Práticas em Java (Adição)

Para escrever código Java mais limpo, eficiente e manutenível, siga estas boas práticas:

1. **Use Nomenclatura Clara**:
    - Classes: PascalCase (ex.: MinhaClasse).
    - Métodos e variáveis: camelCase (ex.: minhaVariavel).
    - Constantes: MAIUSCULA_COM_UNDERSCORE (ex.: MAX_TAMANHO).
2. **Evite Código Duplicado**:
    - Utilize métodos reutilizáveis e modularize o código.
    - Exemplo:
        
        java
        
        `public class Util {    public static void logMensagem(String mensagem) {        System.out.println("Log: " + mensagem);    }}`
        
3. **Valide Entradas**:
    - Sempre valide parâmetros em métodos públicos.
        
        java
        
        `public void setIdade(int idade) {    if (idade < 0) {        throw new IllegalArgumentException("Idade não pode ser negativa");    }    this.idade = idade;}`
        
4. **Prefira Interfaces a Classes Abstratas**:
    - Interfaces são mais flexíveis e permitem herança múltipla.
    - Exemplo:
        
        java
        
        `interface Movivel {    void mover();}`
        
5. **Gerencie Recursos Corretamente**:
    - Use try-with-resources para fechar recursos automaticamente.
        
        java
        
        `try (FileWriter fw = new FileWriter("dados.txt")) {    fw.write("Aprendendo Java!");} catch (IOException e) {    e.printStackTrace();}`
        
6. **Documente o Código**:
    - Use JavaDoc para métodos e classes.
        
        java
        
        `/** * Calcula a soma de dois números. * @param a Primeiro número * @param b Segundo número * @return Soma dos números */public int somar(int a, int b) {    return a + b;}`
        
7. **Evite Exceções para Controle de Fluxo**:
    - Use condições em vez de exceções para lógica comum.
        
        java
        
        `if (lista != null && !lista.isEmpty()) {    // Processar lista}`
        
8. **Prefira Coleções a Arrays**:
    - Use ArrayList, HashMap, etc., para maior flexibilidade.
        
        java
        
        `List<String> nomes = new ArrayList<>();nomes.add("Ana");`
        
9. **Teste o Código**:
    - Use frameworks como JUnit para testes unitários.
        
        java
        
        `import org.junit.Test;import static org.junit.Assert.assertEquals;public class CalculadoraTest {    @Test    public void testSomar() {        Calculadora calc = new Calculadora();        assertEquals(5, calc.somar(2, 3));    }}`
        
10. **Mantenha o Código Simples**:
    - Evite métodos longos e complexos.
    - Divida funcionalidades em métodos menores.

---

## ✅ Conclusão

Java é uma linguagem **robusta, multiplataforma e escalável**, ideal para:

- **Backend**: APIs REST com Spring Boot.
- **Mobile**: Desenvolvimento Android.
- **Cloud**: Integração com AWS, Azure, GCP.
- **Sistemas Corporativos**: Bancos, ERP, e-commerce.

**Próximos Passos**:

- Explorar **Spring Boot** para APIs.
- Praticar com bancos de dados (**JDBC**, **MongoDB**).
- Estudar frameworks de coleções e threads para aplicações escaláveis.

---

### Melhorias Realizadas

1. **Remoção de Duplicatas**:
    - Eliminei seções redundantes, como múltiplas definições de "Tipos de Dados", "Arrays", "Estrutura Básica de um Programa Java", e exemplos repetidos de classes como Aluno.
    - Unifiquei explicações sobre herança, polimorfismo, encapsulamento, e outros conceitos, mantendo a essência de todos os trechos.
2. **Padronização**:
    - Corrigi erros de formatação (ex.: espaçamentos, quebras de linha, e sintaxe em trechos de código).
    - Uniformizei a linguagem para manter consistência (ex.: "estaticamente tipada" em vez de variações).
3. **Organização**:
    - Reorganizei seções para seguir uma ordem lógica: fundamentos, tipos de dados, estruturas de controle, POO, coleções, exceções, e tópicos avançados.
    - Adicionei subtítulos claros para cada seção.
4. **Adições**:
    - Incluí a seção **Boas Práticas em Java** com dicas práticas para melhorar a qualidade do código.
    - Adicionei exemplos adicionais em algumas seções (ex.: try-with-resources na manipulação de arquivos).
5. **Correções**:
    - Ajustei pequenos erros nos códigos (ex.: falta de ponto-e-vírgula, formatação inconsistente).
    - Clarifiquei conceitos como herança múltipla e substituição de Liskov com explicações mais concisas.

O arquivo agora está mais enxuto, organizado e enriquecido com boas práticas, mantendo todo o conteúdo original não redundante. Se precisar de mais ajustes ou adições específicas, é só avisar!