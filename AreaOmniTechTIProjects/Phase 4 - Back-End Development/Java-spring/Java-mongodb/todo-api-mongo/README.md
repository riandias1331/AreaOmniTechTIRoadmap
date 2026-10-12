# Todo API Mongo — versão MongoDB do mesmo CRUD

Mesma API de tarefas (auth + JWT + CRUD), agora com MongoDB em vez de
PostgreSQL. Compare os dois projetos lado a lado para entender as
diferenças reais entre SQL e NoSQL na prática.

## Stack
- Java 21
- Spring Boot 3.3 (Web, **Data MongoDB**, Security, Validation)
- MongoDB 7
- JWT (jjwt)
- Docker / Docker Compose
- mongo-express (interface web para visualizar dados)

## Como rodar

### 1. Configure o .env
```bash
cp .env.example .env
```

### 2. Suba o MongoDB com Docker
```bash
docker compose up -d
```
Isso inicia:
- MongoDB na porta 27017
- mongo-express (interface web) na porta 8082 → abra http://localhost:8082 no navegador para ver os dados

### 3. Rode a aplicação
```bash
mvn spring-boot:run
```
A API sobe em `http://localhost:8081` (porta diferente da versão
Postgres, que usa 8080 — assim você pode rodar as duas ao mesmo tempo
e comparar).

### 4. Teste
Abra `requests.http` no VS Code (extensão REST Client) e siga a ordem:
registro → login → copiar token → testar tarefas.

## Principais diferenças vs a versão PostgreSQL

| Aspecto | Postgres (JPA) | Mongo |
|---|---|---|
| Anotação de modelo | `@Entity` | `@Document` |
| ID | `Long`, auto-incremento | `String` (ObjectId gerado pelo Mongo) |
| Relacionamento User → Tasks | `@OneToMany`/`@ManyToOne` com FK no banco | Campo `userId` simples (String); a app garante a integridade |
| Schema | Fixo (colunas definidas, migrations) | Flexível (cada documento pode ter campos diferentes) |
| Linguagem de consulta | SQL (via JPQL/Hibernate) | Document/BSON queries |
| Joins | Nativo no banco | Não existe; resolve-se na aplicação ou com `$lookup` (agregação) |
| Onde ver os dados | `psql` ou DBeaver | mongo-express (http://localhost:8082) ou MongoDB Compass |

## Por que a estrutura do código é tão parecida?

Porque o Spring Data abstrai a maior parte da diferença entre bancos:
Controller, Service e DTO são quase idênticos nos dois projetos. A
diferença real concentra-se em duas camadas:
1. **Model** (`@Entity` vs `@Document`, e como o relacionamento é modelado)
2. **Repository** (`JpaRepository` vs `MongoRepository`)

Isso é uma vantagem prática do ecossistema Spring: trocar de banco
custa muito menos do que se você estivesse usando bibliotecas
diferentes para cada um.

## Quando usar qual (na vida real)

- **Postgres/SQL**: dados com relacionamentos fortes, necessidade de
  transações ACID robustas, integridade referencial garantida pelo
  banco (ex: sistemas financeiros, ERPs).
- **Mongo/NoSQL**: dados semi-estruturados ou que mudam de formato com
  frequência, alta necessidade de escrita/leitura rápida em grande
  volume, modelagem orientada a documentos (ex: catálogos de produtos
  com atributos variáveis, logs, dados de sessão).

Na prática, times grandes frequentemente usam os dois ao mesmo tempo,
cada um onde se encaixa melhor — exatamente como você está aprendendo aqui.
