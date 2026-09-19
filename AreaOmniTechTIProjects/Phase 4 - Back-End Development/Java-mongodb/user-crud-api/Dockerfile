# Stage 1: Build
FROM maven:3.9-eclipse-temurin-21 AS builder

WORKDIR /app

# Copiar arquivos do projeto
COPY pom.xml .
COPY src ./src

# Compilar e empacotar
RUN mvn clean package -DskipTests

# Stage 2: Runtime
FROM openjdk:21-jdk-slim

WORKDIR /app

# Copiar o JAR compilado do estágio anterior
COPY --from=builder /app/target/user-crud-api-*.jar app.jar

# Expor porta
EXPOSE 8080

# Rodar aplicação
ENTRYPOINT ["java", "-jar", "app.jar"]
