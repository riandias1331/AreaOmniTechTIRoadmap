# --- Etapa 1: build ---
# Usa uma imagem com Maven + JDK só para compilar o projeto.
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
# Baixa as dependências antes de copiar o código -- aproveita cache do
# Docker: se o pom.xml não mudar, essa camada não é refeita.
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn clean package -DskipTests

# --- Etapa 2: runtime ---
# Imagem final só com o JRE (bem menor que ter o JDK + Maven completos).
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
