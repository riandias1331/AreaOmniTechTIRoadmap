# =========================================================================
# Dockerfile multi-stage:
#   Estágio 1 (build): usa uma imagem com Maven + JDK completos para compilar
#   Estágio 2 (run):   usa apenas um JRE enxuto para RODAR o .jar já pronto
# Isso deixa a imagem final bem menor (não carrega Maven/JDK completo em produção).
# =========================================================================

# ---------- Estágio 1: build ----------
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copia primeiro só o pom.xml para aproveitar o cache de dependências do Docker
# (se o código mudar mas o pom.xml não, o Docker não baixa tudo de novo)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Agora copia o restante do código-fonte e compila, gerando o .jar
COPY src ./src
RUN mvn clean package -DskipTests -B

# ---------- Estágio 2: runtime ----------
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Cria um usuário não-root por segurança (evita rodar a aplicação como root)
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# Copia apenas o .jar final gerado no estágio anterior
COPY --from=build /app/target/crud-java-spring.jar app.jar

EXPOSE 8080

# Healthcheck: o Docker verifica periodicamente se a aplicação está saudável
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s \
    CMD wget --quiet --tries=1 --spider http://localhost:8080/actuator/health || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
