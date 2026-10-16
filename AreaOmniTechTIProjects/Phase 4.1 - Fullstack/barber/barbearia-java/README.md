# Barbearia — Spring Boot + Thymeleaf

Requisitos: JDK 17+ e Maven 3.9+.

    mvn spring-boot:run        # http://localhost:8080

Admin inicial: admin@barbearia.com / admin123 (troque via ADMIN_EMAIL e ADMIN_PASSWORD
ANTES da primeira execução; o admin só é criado se ainda não existir).

PostgreSQL (opcional) — defina variáveis de ambiente (o Spring NÃO lê arquivo .env sozinho):

    export DB_URL=jdbc:postgresql://localhost:5432/barbearia
    export DB_USER=postgres
    export DB_PASSWORD=...
    mvn spring-boot:run

Gerar JAR: mvn package && java -jar target/barbearia-1.0.0.jar
