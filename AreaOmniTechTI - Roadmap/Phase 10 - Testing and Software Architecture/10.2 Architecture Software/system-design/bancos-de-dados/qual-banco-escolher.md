Como Escolher o Banco de Dados Correto
System Design & Arquitetura de Software
1️⃣ Comece pela PERGUNTA CERTA (90% erram aqui)

Antes de pensar em MySQL, Mongo ou Redis, responda:

🔹 Que tipo de dado vou armazenar?
🔹 Como esse dado será acessado? (leitura pesada? escrita pesada?)
🔹 Preciso de consistência forte ou posso aceitar atraso?
🔹 Vai escalar para milhares ou milhões de usuários?
🔹 Preciso de transações?
🔹 Consultas complexas ou simples?

👉 Banco é consequência do problema, não da moda.

2️⃣ Tipos de Banco de Dados (Mapa Mental)
🧱 1. Relacional (SQL)

Ex: PostgreSQL, MySQL, SQL Server, Oracle

📌 Use quando:

Dados estruturados

Relacionamentos claros

Necessidade de ACID

Consultas complexas (JOIN, GROUP BY)

📦 Exemplos de uso:

Sistemas financeiros

ERP

E-commerce

Sistemas corporativos

💡 Destaque no mercado:

PostgreSQL é o queridinho de arquitetos modernos.

📄 2. NoSQL — Documento

Ex: MongoDB, Firestore, CouchDB

📌 Use quando:

Estrutura flexível

JSON

Evolução rápida de schema

Leitura rápida

📦 Exemplos:

APIs REST

Sistemas de conteúdo

Perfis de usuários

Logs estruturados

⚠️ Cuidado:

JOINs fracos

Consistência eventual em muitos cenários

🔑 3. Key-Value

Ex: Redis, DynamoDB

📌 Use quando:

Acesso ultra rápido

Cache

Sessão

Contadores

📦 Exemplos:

Login

Carrinho de compras

Rate limit

Feature flags

💡 Redis ≠ banco principal
👉 Redis é acelerador, não fonte de verdade.

📊 4. Colunar / Analytics

Ex: BigQuery, Redshift, ClickHouse

📌 Use quando:

BI

Dados históricos

Leitura massiva

Poucas escritas

📦 Exemplos:

Dashboards

Relatórios

Data Warehouse

🌐 5. Grafos

Ex: Neo4j, Amazon Neptune

📌 Use quando:

Relações profundas

Muitas conexões

Caminhos complexos

📦 Exemplos:

Redes sociais

Sistemas de recomendação

Antifraude

3️⃣ CAP Theorem (Essencial em System Design)

Você só pode garantir 2 de 3:

C – Consistency

A – Availability

P – Partition Tolerance

Tipo	Exemplo	Prioridade
CA	PostgreSQL	Consistência
AP	MongoDB	Disponibilidade
CP	HBase	Consistência

💡 Pergunta de entrevista:

"Você prefere dados sempre corretos ou sistema sempre disponível?"

4️⃣ Arquitetura Moderna (Banco Único é Mito)
❌ Antigo

Um banco pra tudo

✅ Moderno

Polyglot Persistence

📦 Exemplo real:

PostgreSQL → dados principais

Redis → cache e sessão

MongoDB → logs

BigQuery → analytics

💼 Empresas grandes sempre misturam bancos.

5️⃣ Checklist Rápido de Decisão
Pergunta	Escolha
Precisa de transação?	SQL
Dados flexíveis?	MongoDB
Leitura ultra rápida?	Redis
Relatórios pesados?	Colunar
Relações complexas?	Grafo
Escala global?	NoSQL distribuído
6️⃣ Erros Comuns (Que Te Eliminam em Entrevistas)

❌ Escolher Mongo só porque “escala”
❌ Usar Redis como banco principal
❌ Ignorar índices
❌ Não pensar em crescimento
❌ Não separar leitura de escrita

7️⃣ Como se Destacar em System Design
Quando perguntarem:

"Qual banco você usaria?"

Responda assim:

"Depende do padrão de acesso, volume de dados e requisitos de consistência. Para dados críticos usaria PostgreSQL, para cache Redis e para analytics um banco colunar."

🎯 Isso mostra maturidade de arquiteto.

8️⃣ Quer avançar mais?
Posso te ajudar com:


🧠 Perguntas reais de entrevistas


🏗️ Arquitetura completa (diagrama)


🧪 Exemplos de projetos pra portfólio


☁️ Escolha de banco na AWS, GCP ou Azure


##


Como escolher o banco de dados correto

A escolha do banco é uma decisão arquitetural, não apenas técnica.

Perguntas-chave

Precisa de transações?

Dados estruturados ou flexíveis?

Volume de leitura vs escrita?

Consistência forte ou eventual?

Tipos

SQL: PostgreSQL, MySQL

NoSQL Documento: MongoDB

Key-Value: Redis

Colunar: BigQuery

Grafo: Neo4j

Estratégia moderna

Polyglot Persistence — usar mais de um banco conforme o problema.


Como escolher o banco de dados correto
A escolha do banco de dados é uma decisão arquitetural — não apenas técnica. Ela afeta desempenho, consistência, complexidade operacional e custo. Use as perguntas-chave abaixo para guiar a decisão.

Perguntas-chave
Precisa de transações ACID (consistência forte)?
Sim → prefira bancos relacionais (PostgreSQL, MySQL) ou bancos com suporte a transações.
Os dados são altamente estruturados (esquema fixo) ou flexíveis (documentos, atributos variáveis)?
Estruturados → SQL; Flexíveis → NoSQL documento (MongoDB) ou chave-valor.
Qual o padrão de carga: muitas leituras ou muitas escritas?
Leitura pesada → caches e soluções colunar para analítica (ex.: BigQuery);
Escrita pesada → bancos otimizados para ingestão (NoSQL, sharding).
Precisa de consistência forte ou eventual (latência vs disponibilidade)?
Consistência forte → bancos relacionais ou configurações de réplica com síncrona;
Consistência eventual → muitos NoSQL escalam melhor.
Tipos de bancos e quando usar
SQL (relacional) — PostgreSQL, MySQL
Uso: transações, dados estruturados, integridade referencial, queries complexas (joins).
NoSQL Documento — MongoDB
Uso: modelos flexíveis, APIs rápidas, desenvolvimentos ágeis, quando o esquema muda com frequência.
Key‑Value — Redis
Uso: cache, sessão, filas, dados com acesso direto por chave (latência muito baixa).
Colunar / Data Warehouse — BigQuery, Redshift, Snowflake
Uso: análises OLAP, grandes volumes de leitura, consultas agregadas em colunas.
Grafo — Neo4j, JanusGraph
Uso: relacionamentos complexos (recomendação, redes sociais, detecção de fraude).
Estratégia moderna
Polyglot Persistence — combine bancos distintos conforme os requisitos do subdomínio: ex.: PostgreSQL para transações, Redis para cache, Elasticsearch para buscas e BigQuery para análise histórica.
Evite escolher um único banco “para tudo”; alinhe cada carga de trabalho ao tipo de armazenamento ideal.
Checklist rápido para decisão
Liste requisitos funcionais (transações, integridade, consultas).
Liste requisitos não funcionais (escala, latência, custo).
Priorize: consistência vs disponibilidade vs latência.
Escolha um tipo de banco por caso de uso; considere Polyglot Persistence.
Prove com um protótipo e teste carga/consulta antes do rollout.
