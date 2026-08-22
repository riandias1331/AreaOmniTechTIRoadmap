Ferramentas principais (o que instalar)

Java JDK 17+ (OpenJDK ou Temurin).

VSCode.

Extensões VSCode:

Language Support for Java(TM) by Red Hat

Debugger for Java

Maven for Java

Spring Boot Extension Pack (Spring Tools)

Spring Boot Dashboard (opcional)

Lombok Annotations Support (se usar Lombok)

PostgreSQL (ou outra GUI)

REST Client (opcional)

Maven (ou Gradle) instalado (ou usar wrapper).

Docker & Docker Compose.

Git.

Setup rápido (comandos copy/paste)
1) Instalar Java (exemplo Linux/macOS brew)
# macOS (Homebrew)
brew install temurin

# Ubuntu (exemplo)
sudo apt update
sudo apt install -y openjdk-17-jdk


Verificar:

java -version
mvn -v

2) Criar projeto Spring Boot (Maven) com Spring Initializr (CLI)

Se tiver curl + unzip:

# Exemplo: gerar projeto Maven com Spring Web, Spring Data JPA, PostgreSQL, Spring Security, Lombok, Validation, Test
curl "https://start.spring.io/starter.zip?type=maven-project&language=java&bootVersion=3.1.4&baseDir=myapp&groupId=com.example&artifactId=myapp&name=myapp&dependencies=web,data-jpa,postgresql,security,lombok,validation,actuator" -o myapp.zip
unzip myapp.zip -d .
cd myapp
./mvnw spring-boot:run


Se preferir, use o site https://start.spring.io
 no navegador e baixe.

(Obs: a versão do Boot no curl acima é só exemplo — Start.Spring.io sempre escolhe a versão