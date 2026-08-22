O que é Spring Boot?

Spring Boot é um framework que simplifica o desenvolvimento de aplicações Java. Pense assim:

Java puro          → Muito verboso, muita configuração
↓
Spring Framework   → Menos verboso, mas ainda precisa configurar
↓
Spring Boot        → Pronto para usar! Auto-configuração mágica ✨

Características Principais
Característica	O que faz
Auto-Configuration	Adivinha o que você quer sem configurar
Embedded Server	Tomcat já vem dentro
Starter Dependencies	Tira o problema de versões de libs
Actuator	Monitoramento pronto
Profiles	dev, test, prod separados
🛠️ Setup Inicial
Pré-requisitos
Java 17+
Maven ou Gradle
IDE (IntelliJ IDEA ou VS Code)
Criar Projeto (3 Formas)

Forma 1: Spring Initializr (Recomendado)

Acesse start.spring.io

Project: Maven Project
Language: Java
Spring Boot: 3.3.4
Group: com.example
Artifact: todo-api

Dependencies a adicionar:
✅ Spring Web
✅ Spring Data JPA
✅ Spring Security
✅ PostgreSQL Driver
✅ Lombok
✅ Validation

Forma 2: Maven Command

bash
mvn archetype:generate \
  -DgroupId=com.example \
  -DartifactId=todo-api \
  -DarchetypeArtifactId=maven-archetype-quickstart

Forma 3: IDE (IntelliJ)

File → New → Project → Spring Boot → Next → Fill Details → Create



Estrutura Padrão
todo-api/
├── src/
│   ├── main/
│   │   ├── java/com/example/
│   │   │   ├── TodoApiApplication.java    (classe principal)
│   │   │   ├── controller/                (REST endpoints)
│   │   │   ├── service/                   (lógica de negócio)
│   │   │   ├── repository/                (acesso ao banco)
│   │   │   ├── model/                     (entidades)
│   │   │   ├── dto/                       (data transfer objects)
│   │   │   ├── security/                  (autenticação/autorização)
│   │   │   └── config/                    (configurações)
│   │   └── resources/
│   │       ├── application.yml            (configurações)
│   │       ├── application-dev.yml
│   │       └── application-prod.yml
│   └── test/
│       └── java/com/example/              (testes)
├── pom.xml                                (dependências)
└── README.md


Run:
# Maven
mvn spring-boot:run

# Ou compilar e rodar
mvn clean package
java -jar target/todo-api-1.0.0.jar

# Saída esperada:
# Started TodoApiApplication in 2.345 seconds
# Tomcat started on port(s): 8080




This video provides a concise overview of Spring Boot, a popular Java framework released in 2014 by Pivotal, designed to simplify the development of production-ready web applications (0:00-0:10).

Key features explained in the video include:

Auto-configuration: The framework automatically detects project needs and wires dependencies, removing the need for manual setup (0:27-0:38).
Embedded Servers: Developers no longer need to deploy to external servers like Tomcat or Jetty, as they are built directly into the application (0:39-0:50).
Starter Dependencies: Curated bundles of libraries, such as Spring Boot Starter Data JPA, make managing complex database connections much easier (0:51-1:05).
Why it is widely used:

Simplicity: It turns what used to be days of configuration into a task that can be completed with a few lines of code and annotations (1:06-1:27).
Enterprise Adoption: It is highly scalable and used by major organizations including Netflix, Amazon, JP Morgan Chase, and Alibaba to handle millions of requests (1:28-1:52).
In conclusion, the creator describes Spring Boot as an essential, high-demand tool that helps developers transition from "XML hell" to efficient microservices, making it a valuable skill for any enterprise development career (1:53-2:04).