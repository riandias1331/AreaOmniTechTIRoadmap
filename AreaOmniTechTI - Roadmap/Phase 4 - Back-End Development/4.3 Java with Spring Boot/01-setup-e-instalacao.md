

java -version
mvn -version

1. Instalar o Java 21 (JDK)
PowerShell
winget install EclipseAdoptium.Temurin.21.JDK


2. Instalar o Apache Maven
PowerShell
winget install Apache.Maven

# Instala o JDK 21 (versão necessária para o projeto)
winget install EclipseAdoptium.Temurin.21.JDK

# Instala o Maven usando o ID correto do repositório
winget install Apache.Maven --source winget



## Java Ubuntu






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