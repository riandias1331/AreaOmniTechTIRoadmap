# 3º Semestre – Superfaculdade AreaTIOmnitech - SQL e Bancos de Dados Relacionais

> Bancos de dados relacionais organizam dados em tabelas com linhas e colunas, usando **SQL (Structured Query Language)** para manipulação e consulta. PostgreSQL, SQL Server e MySQL são sistemas de gerenciamento de bancos de dados (SGBDs) amplamente usados.

---

## 📚 Índice
1. [Fundamentos](#fundamentos)
2. [Comandos SQL Essenciais](#comandos-sql)
3. [SGBDs Comparação](#sgbds)
4. [Exemplos Práticos](#exemplos-práticos)
5. [Exercícios](#exercícios)

---

## 📖 História e Conceitos Base

### 👨‍💼 Edgar F. Codd
**Criador do Modelo Relacional de Banco de Dados** - revolucionou o gerenciamento de dados em 1970.

---

## Fundamentos

### ✅ Definição
Banco de dados baseado em **tabelas relacionadas** por chaves primárias e estrangeiras, garantindo integridade e consistência.

### 🔑 Conceitos-Chave

| Conceito | Descrição | Exemplo |
|----------|-----------|---------|
| **Tabela** | Estrutura com colunas (atributos) e linhas (registros) | Tabela: `usuarios` |
| **Chave Primária** | Identifica unicamente cada registro | `id INT PRIMARY KEY` |
| **Chave Estrangeira** | Liga tabelas, referencia chave primária de outra | `id_usuario` em `pedidos` |
| **Normalização** | Elimina redundâncias (1NF, 2NF, 3NF) | Dividir tabelas redundantes |

### 💼 Aplicações Práticas
- ✔️ Gerenciamento de estoques
- ✔️ Sistemas de vendas
- ✔️ Cadastros de usuários
- ✔️ Sistemas financeiros
- ✔️ Relatórios e análises

---

## Comandos SQL

### 1️⃣ CREATE TABLE
**Cria uma nova tabela com colunas e tipos de dados.**

```sql
CREATE TABLE usuarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Uso:** Definir estrutura de dados no banco

---

### 2️⃣ INSERT
**Adiciona registros a uma tabela.**

```sql
-- Inserir um registro
INSERT INTO usuarios (nome, email) 
VALUES ('Ana', 'ana@email.com');

-- Inserir múltiplos registros
INSERT INTO usuarios (nome, email) VALUES 
    ('João', 'joao@email.com'),
    ('Maria', 'maria@email.com');
```

**Uso:** Adicionar dados ao banco

---

### 3️⃣ SELECT
**Consulta dados com filtros e agregações.**

```sql
-- Todos os registros
SELECT * FROM usuarios;

-- Colunas específicas
SELECT nome, email FROM usuarios;

-- Com filtro WHERE
SELECT * FROM usuarios WHERE id = 1;

-- Ordenação
SELECT * FROM usuarios ORDER BY nome ASC;

-- Limite de resultados
SELECT * FROM usuarios LIMIT 10;
```

**Uso:** Recuperar dados do banco

---

### 4️⃣ UPDATE
**Modifica registros existentes.**

```sql
-- Atualizar um registro
UPDATE usuarios 
SET email = 'ana.silva@email.com' 
WHERE id = 1;

-- Atualizar múltiplos campos
UPDATE usuarios 
SET nome = 'Ana Silva', email = 'ana.silva@email.com' 
WHERE id = 1;
```

⚠️ **Aviso:** Sempre use `WHERE` para evitar atualizar todos os registros!

---

### 5️⃣ DELETE
**Remove registros.**

```sql
-- Deletar um registro específico
DELETE FROM usuarios WHERE id = 1;

-- Deletar com condição complexa
DELETE FROM usuarios WHERE email LIKE '%@old.com';
```

⚠️ **Aviso:** Sempre use `WHERE`! Delete sem WHERE deleta toda a tabela!

---

### 6️⃣ ALTER TABLE
**Altera estrutura de tabelas existentes.**

```sql
-- Adicionar coluna
ALTER TABLE usuarios ADD COLUMN telefone VARCHAR(15);

-- Modificar coluna
ALTER TABLE usuarios MODIFY COLUMN nome VARCHAR(100);

-- Remover coluna
ALTER TABLE usuarios DROP COLUMN telefone;
```

---

### 7️⃣ DROP
**Remove tabelas ou bancos completamente.**

```sql
-- Remover tabela
DROP TABLE usuarios;

-- Remover banco de dados
DROP DATABASE meu_banco;
```

⚠️ **Crítico:** Essa ação é irreversível!

---

### 8️⃣ JOIN - Combinando Tabelas

#### **INNER JOIN**
Retorna apenas registros que existem em ambas as tabelas.

```sql
SELECT c.nome, p.produto 
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente;
```

#### **LEFT JOIN**
Retorna todos de `clientes` e correspondências em `pedidos`.

```sql
SELECT c.nome, p.produto 
FROM clientes c
LEFT JOIN pedidos p ON c.id = p.id_cliente;
```

#### **FULL OUTER JOIN**
Retorna todos de ambas as tabelas.

```sql
SELECT c.nome, p.produto 
FROM clientes c
FULL OUTER JOIN pedidos p ON c.id = p.id_cliente;
```

---

### 9️⃣ Funções de Agregação

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| **COUNT()** | Conta registros | `SELECT COUNT(*) FROM usuarios;` |
| **SUM()** | Soma valores | `SELECT SUM(preco) FROM pedidos;` |
| **AVG()** | Média | `SELECT AVG(preco) FROM produtos;` |
| **MAX()** | Valor máximo | `SELECT MAX(preco) FROM produtos;` |
| **MIN()** | Valor mínimo | `SELECT MIN(preco) FROM produtos;` |

```sql
-- Exemplo prático
SELECT 
    COUNT(*) as total_clientes,
    AVG(idade) as idade_media
FROM clientes;
```

---

### 🔟 GROUP BY e HAVING

```sql
-- Agrupar por sexo e contar
SELECT sexo, COUNT(*) as total 
FROM clientes 
GROUP BY sexo;

-- Agrupar e filtrar grupos
SELECT categoria, SUM(preco) as total 
FROM produtos 
GROUP BY categoria 
HAVING SUM(preco) > 1000;
```

---

## SGBDs

### PostgreSQL
| Aspecto | Detalhes |
|--------|---------|
| **Tipo** | Open-source |
| **Pontos Fortes** | SQL avançado, JSONB, índices complexos |
| **Ideal Para** | Aplicações escaláveis e robustas |
| **Exemplo Recurso** | Suporte a índices GiST para dados espaciais |

**Quando usar:** Projetos grandes, dados complexos, múltiplas extensões necessárias.

---

### SQL Server
| Aspecto | Detalhes |
|--------|---------|
| **Tipo** | Proprietário (Microsoft) |
| **Pontos Fortes** | Integração Windows, BI avançado |
| **Ideal Para** | Grandes empresas, ambientes corporativos |
| **Exemplo Recurso** | SSRS (SQL Server Reporting Services) para BI |

**Quando usar:** Ambiente 100% Microsoft, BI complexo, suporte corporativo necessário.

---

### MySQL
| Aspecto | Detalhes |
|--------|---------|
| **Tipo** | Open-source |
| **Pontos Fortes** | Rápido, simples, amplamente usado na web |
| **Ideal Para** | Aplicações web leves e rápidas |
| **Exemplo Recurso** | Motor InnoDB para transações |

**Quando usar:** Aplicações web rápidas, startups, projetos simples.

---

### 📊 Comparação Rápida

```
┌─────────────┬──────────────┬──────────────┬──────────────┐
│ Critério    │ PostgreSQL   │ SQL Server   │ MySQL        │
├─────────────┼──────────────┼──────────────┼──────────────┤
│ Custo       │ Gratuito     │ Caro         │ Gratuito     │
│ Flexibilidade│ Alta        │ Média        │ Média        │
│ Performance │ Excelente    │ Excelente    │ Muito Bom    │
│ Web         │ Bom          │ Ruim         │ Excelente    │
│ BI/Analytics│ Médio        │ Excelente    │ Básico       │
│ Complexidade│ Médio        │ Médio        │ Baixa        │
└─────────────┴──────────────┴──────────────┴──────────────┘
```

---

## Exemplos Práticos

### 📝 Exemplo 1: Criar e Consultar Tabela

```sql
-- Criar tabela
CREATE TABLE clientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir dados
INSERT INTO clientes (nome, email) VALUES 
    ('João Silva', 'joao@email.com'),
    ('Maria Santos', 'maria@email.com');

-- Consultar dados
SELECT * FROM clientes;

-- Resultado esperado:
-- id | nome          | email              | criado_em
-- 1  | João Silva    | joao@email.com     | 2026-01-18 10:30:00
-- 2  | Maria Santos  | maria@email.com    | 2026-01-18 10:30:01
```

---

### 📝 Exemplo 2: JOIN com Relacionamento

```sql
-- Criar tabela de pedidos
CREATE TABLE pedidos (
    id_pedido INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    produto VARCHAR(50),
    quantidade INT,
    preco DECIMAL(10,2),
    FOREIGN KEY (id_cliente) REFERENCES clientes(id)
);

-- Inserir pedidos
INSERT INTO pedidos (id_cliente, produto, quantidade, preco) VALUES 
    (1, 'Notebook', 1, 2500.00),
    (1, 'Mouse', 2, 50.00),
    (2, 'Teclado', 1, 150.00);

-- Consultar com JOIN
SELECT 
    c.nome,
    p.produto,
    p.quantidade,
    p.preco,
    (p.quantidade * p.preco) as total
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
ORDER BY c.nome;

-- Resultado:
-- nome          | produto   | quantidade | preco | total
-- João Silva    | Notebook  | 1          | 2500  | 2500.00
-- João Silva    | Mouse     | 2          | 50    | 100.00
-- Maria Santos  | Teclado   | 1          | 150   | 150.00
```

---

### 📝 Exemplo 3: Agregações e GROUP BY

```sql
-- Vendas por cliente
SELECT 
    c.nome,
    COUNT(p.id_pedido) as total_pedidos,
    SUM(p.quantidade * p.preco) as valor_total
FROM clientes c
LEFT JOIN pedidos p ON c.id = p.id_cliente
GROUP BY c.id, c.nome
ORDER BY valor_total DESC;

-- Resultado:
-- nome          | total_pedidos | valor_total
-- João Silva    | 2             | 2600.00
-- Maria Santos  | 1             | 150.00
```

---

### 📝 Exemplo 4: Subconsultas

```sql
-- Encontrar clientes que compraram acima da média
SELECT c.nome
FROM clientes c
WHERE c.id IN (
    SELECT p.id_cliente
    FROM pedidos p
    GROUP BY p.id_cliente
    HAVING SUM(p.quantidade * p.preco) > (
        SELECT AVG(total)
        FROM (
            SELECT SUM(quantidade * preco) as total
            FROM pedidos
            GROUP BY id_cliente
        ) subquery
    )
);
```

---

## Exercícios

### 🎯 Exercícios Práticos (Implementar no banco)

**Exercício 1:** Criar Tabela com Constrains
```sql
-- Crie uma tabela 'produtos' com:
-- - id (chave primária, auto-incremento)
-- - nome (VARCHAR 100, não nulo)
-- - preco (DECIMAL 10,2, não nulo)
-- - estoque (INT, padrão 0)
-- - criado_em (TIMESTAMP, padrão CURRENT_TIMESTAMP)
```

**Exercício 2:** Inserir e Consultar
```sql
-- Insira 5 produtos diferentes
-- Consulte produtos com preço maior que 100
-- Consulte produtos ordenados por preço descente
```

**Exercício 3:** UPDATE e DELETE
```sql
-- Atualize o estoque de um produto
-- Delete um produto específico
```

**Exercício 4:** JOIN e Agregação
```sql
-- Crie relação entre clientes, pedidos e produtos
-- Liste clientes com total gasto
-- Encontre produto mais vendido
```

---

### 🎯 Exercícios Teóricos

**Pergunta 1:** 
Explique a diferença entre **chave primária** e **chave estrangeira**. Dê um exemplo em contexto de vendas online.

**Pergunta 2:** 
Por que a **normalização** é importante em bancos relacionais? Liste 2 vantagens.

**Pergunta 3:** 
Compare **PostgreSQL** e **MySQL** em termos de casos de uso. Quando escolher cada um?

**Pergunta 4:** 
Como o **JOIN** melhora a análise de dados? Dê 1 exemplo prático de negócio.

**Pergunta 5:** 
Qual a diferença entre **INNER JOIN**, **LEFT JOIN** e **FULL OUTER JOIN**? Explique cada um.

---

## ✅ Respostas dos Exercícios

### ✅ Exercício 1 - Criar Tabela

```sql
CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT DEFAULT 0,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### ✅ Exercício 2 - Inserir e Consultar

```sql
-- Inserir 5 produtos
INSERT INTO produtos (nome, preco, estoque) VALUES
    ('Notebook Dell', 2500.00, 5),
    ('Mouse Logitech', 50.00, 20),
    ('Teclado Mecanico', 250.00, 10),
    ('Monitor LG', 800.00, 8),
    ('Headset Gamer', 150.00, 15);

-- Produtos com preço > 100
SELECT * FROM produtos WHERE preco > 100;

-- Ordenados por preço (decrescente)
SELECT * FROM produtos ORDER BY preco DESC;
```

---

### ✅ Exercício 3 - UPDATE e DELETE

```sql
-- Atualizar estoque
UPDATE produtos SET estoque = 3 WHERE id = 1;

-- Deletar um produto
DELETE FROM produtos WHERE id = 5;
```

---

### ✅ Exercício 4 - JOIN e Agregação

```sql
-- Total gasto por cliente
SELECT 
    c.nome,
    COUNT(DISTINCT p.id_pedido) as total_pedidos,
    SUM(p.quantidade * pr.preco) as total_gasto
FROM clientes c
LEFT JOIN pedidos p ON c.id = p.id_cliente
LEFT JOIN produtos pr ON p.produto = pr.nome
GROUP BY c.id, c.nome
ORDER BY total_gasto DESC;

-- Produto mais vendido
SELECT 
    pr.nome,
    SUM(p.quantidade) as total_vendido
FROM pedidos p
JOIN produtos pr ON p.produto = pr.nome
GROUP BY pr.id, pr.nome
ORDER BY total_vendido DESC
LIMIT 1;
```

---

### ✅ Perguntas Teóricas - Respostas

**P1 - Chaves:**
- **Primária:** Identifica unicamente UM registro (ex: `id` em `clientes`)
- **Estrangeira:** Referencia chave primária de outra tabela (ex: `id_cliente` em `pedidos` aponta para `id` em `clientes`)

**P2 - Normalização:**
- Vantagem 1: Elimina redundância de dados
- Vantagem 2: Mantém consistência (atualizar uma vez afeta todo banco)

**P3 - PostgreSQL vs MySQL:**
- PostgreSQL: Grandes projetos, dados complexos, BI
- MySQL: Web, startups, simplicidade

**P4 - JOIN em Negócio:**
- Exemplo: Vendedor vê clientes que mais compraram = `SELECT c.nome FROM clientes c JOIN pedidos p ON c.id = p.id_cliente GROUP BY c.id ORDER BY COUNT(p.id) DESC`

**P5 - Tipos de JOIN:**
- **INNER:** Apenas correspondências em ambas
- **LEFT:** Todos de esquerda + correspondências direita
- **FULL:** Todos de ambas, com NULL onde não houver correspondência

---

## 📚 Tópicos Adicionais Importantes

### Transações e ACID

**Definição:** Grupo de operações tratadas como unidade lógica.

**Propriedades ACID:**
| Propriedade | Descrição |
|------------|-----------|
| **Atomicidade** | Transação completa ou revertida totalmente |
| **Consistência** | Mantém o banco em estado válido |
| **Isolamento** | Transações não interferem entre si |
| **Durabilidade** | Alterações persistem após commit |

**Comandos de Controle de Transação:**
```sql
BEGIN;                  -- Inicia transação
INSERT INTO ...;
UPDATE ...;
COMMIT;                 -- Confirma alterações

-- OU em caso de erro

ROLLBACK;               -- Desfaz alterações
```

---

### Normalização de Banco de Dados

**O que é:** Processo de organização de dados para reduzir redundância e melhorar integridade.

**Formas Normais:**

**1ª Forma Normal (1FN):**
- Elimina grupos repetitivos
- Cada coluna contém apenas valores atômicos

**2ª Forma Normal (2FN):**
- Cumpre 1FN
- Remove dependências parciais

**3ª Forma Normal (3FN):**
- Cumpre 2FN
- Remove dependências transitivas

---

### Modelagem de Banco de Dados

**Etapas:**

1. **Levantamento de Requisitos** - Identifica necessidades do sistema
2. **Projeto Conceitual** - Cria DER (Diagrama Entidade-Relacionamento)
3. **Projeto Lógico** - Mapeia DER para tabelas relacionais
4. **Projeto Físico** - Define armazenamento no SGBD específico

---

### Conceitos de Modelagem

**DER (Diagrama de Entidades):**
- Representa entidades (fortes/fracas)
- Mostra relacionamentos entre entidades
- Define cardinalidade

**Independência de Dados:**
- **Independência Física:** Alterar estrutura física sem afetar aplicações
- **Independência Lógica:** Alterar esquema lógico sem afetar visões de usuários

---

## Subconsultas e Consultas Avançadas

### Subconsultas (Subqueries)

```sql
-- Encontrar clientes que fizeram pedidos acima da média
SELECT nome 
FROM clientes 
WHERE id IN (
    SELECT id_cliente 
    FROM pedidos 
    WHERE total > (
        SELECT AVG(total) 
        FROM pedidos
    )
);
```

---

### UNION, INTERSECT, EXCEPT

```sql
-- UNION: Combina resultados (elimina duplicatas)
SELECT nome FROM clientes 
UNION 
SELECT nome FROM fornecedores;

-- INTERSECT: Apenas registros comuns
SELECT nome FROM clientes 
INTERSECT 
SELECT nome FROM alunos;

-- EXCEPT: Registros da primeira não na segunda
SELECT nome FROM clientes 
EXCEPT 
SELECT nome FROM devedores;
```

---

## 📖 Conceitos Complementares

### Metadados
Dados sobre dados (ex: esquema do banco, tipos de dados).

### Álgebra Relacional
Base matemática do modelo relacional com operações (seleção, projeção, junção).

### Tipos de Bancos de Dados
- **Relacional:** Tabelas com relacionamentos (tradicional)
- **NoSQL:** Documentos, chave-valor, grafos (não estruturado)

### Arquitetura de Dados

```
Modelo Conceitual (como usuários entendem)
         ↓
Modelo Lógico (como dados são organizados)
         ↓
Modelo Físico (como dados são armazenados)
```

### Funções no SGBD

- **Usuários Casuais:** Realizam consultas
- **Programadores:** Desenvolvem aplicações
- **DBA (Administradores):** Gerenciam segurança e desempenho
- **Pré-compiladores:** Traduzem linguagens para SGBD

---

## 🛡️ Segurança e Integridade

### Integridade de Dados

- **Referencial:** Chaves estrangeiras mantêm relacionamentos
- **Domínio:** Valores válidos para cada coluna
- **Entidade:** Cada linha é única

### Controle de Acesso

- Permissões por usuário
- Roles (papéis) de acesso
- Auditoria de alterações

---

## 📋 Tipos de Dados em SQL

| Tipo | Descrição | Exemplo |
|------|-----------|---------|
| **INT** | Números inteiros | `INSERT INTO usuarios VALUES (1)` |
| **VARCHAR(n)** | Texto com limite | `VARCHAR(100)` |
| **DECIMAL(p,s)** | Números decimais | `DECIMAL(10,2)` |
| **DATE** | Data | `'2026-01-18'` |
| **TIMESTAMP** | Data e hora | `CURRENT_TIMESTAMP` |
| **BOOLEAN** | Verdadeiro/Falso | `true`, `false` |

---

## ✨ Dicas Importantes

⚠️ **Sempre use WHERE em UPDATE/DELETE** para não afetar toda a tabela

📌 **Chaves estrangeiras** garantem integridade entre tabelas

🔑 **Índices** melhoram performance em buscas

🔄 **Transações ACID** garantem consistência dos dados

💾 **Faça backups** regularmente

---

## 🎓 Conclusão

Este arquivo fornece uma base sólida para entender **Bancos de Dados e SQL**. Com os conceitos fundamentais, comandos, exemplos práticos e exercícios, você está preparado para:

✅ Criar e manipular bancos de dados relacionais

✅ Escrever consultas eficientes

✅ Modelar sistemas com DER

✅ Garantir integridade e segurança de dados

✅ Escolher o SGBD mais adequado para seu projeto

**Próximas etapas:** Praticar nos SGBDs (PostgreSQL, MySQL, SQL Server) e estudar tópicos avançados como Índices, Triggers e Stored Procedures!

🏫 2º Semestre – Superfaculdade AreaT iChatGPT
🔹 SQL e Bancos de Dados Relacionais
Bancos de dados relacionais organizam dados em tabelas relacionadas por chaves, usando SQL para manipulação. PostgreSQL, SQL Server e MySQL são SGBDs populares. Esta seção cobre conceitos fundamentais, comandos SQL, modelagem, transações e características dos SGBDs, com exemplos e exercícios.
1. Fundamentos de Bancos Relacionais

:DefiniçãoDados em tabelas com chaves primárias e estrangeiras, baseadas no modelo relacional de Edgar Codd.  
:Conceitos  
Tabela: Linhas (registros) e colunas (atributos).  
Chave Primária: Identifica unicamente um registro.  
Chave Estrangeira: Liga tabelas, garantindo integridade.  
Normalização: Elimina redundâncias (ex.: 1FN – atomicidade).  
Metadados: Dados sobre a estrutura do banco (ex.: esquema).


:Aplicações  
Cadastros, vendas, sistemas financeiros.



2. Comandos SQL Essenciais

:CREATECria bancos ou tabelas.  
Ex.: CREATE TABLE clientes (id INT PRIMARY KEY, nome VARCHAR(50));


:INSERTAdiciona registros.  
Ex.: INSERT INTO clientes (id, nome) VALUES (1, 'Ana');


:SELECTConsulta dados com filtros.  
Ex.: SELECT nome FROM clientes WHERE id = 1;


:UPDATEModifica registros.  
Ex.: UPDATE clientes SET nome = 'Ana Silva' WHERE id = 1;


:DELETERemove registros.  
Ex.: DELETE FROM clientes WHERE id = 1;


:ALTERAltera estrutura de tabelas.  
Ex.: ALTER TABLE clientes ADD email VARCHAR(100);


:DROPRemove tabelas ou bancos.  
Ex.: DROP TABLE clientes;


:JOINCombina tabelas.  
Ex.: SELECT c.nome, p.produto FROM clientes c INNER JOIN pedidos p ON c.id = p.id_cliente;


:UNION/INTERSECT/EXCEPTCombina (UNION), encontra comuns (INTERSECT) ou diferenças (EXCEPT) entre consultas.  
Ex.: SELECT nome FROM clientes INTERSECT SELECT nome FROM alunos;



3. Transações e ACID

:DefiniçãoGrupo de operações tratadas como unidade lógica.  
:Propriedades ACID  
Atomicidade: Transação completa ou revertida.  
Consistência: Mantém o banco em estado válido.  
Isolamento: Transações não interferem entre si.  
Durabilidade: Alterações persistem após commit.


:Comandos  
BEGIN: Inicia transação.  
COMMIT: Confirma alterações.  
ROLLBACK: Desfaz alterações.  
Ex.: BEGIN; INSERT INTO clientes (id, nome) VALUES (2, 'João'); COMMIT;



4. Modelagem de Banco de Dados

:Etapas  
Levantamento de Requisitos: Identifica necessidades.  
Projeto Conceitual: Cria DER (entidades, relacionamentos).  
Projeto Lógico: Mapeia DER para tabelas relacionais.  
Projeto Físico: Define armazenamento no SGBD.


:Conceitos  
DER: Diagrama de entidades (fortes/fracas) e relacionamentos.  
Normalização: Remove redundâncias (ex.: 1FN – elimina grupos repetitivos).  
Independência Lógica: Altera esquema lógico sem afetar aplicações.



5. SGBDs: PostgreSQL, SQL Server, MySQL

:PostgreSQLOpen-source, suporta SQL avançado, JSONB, índices complexos. Ideal para aplicações escaláveis.  
:SQL ServerProprietário (Microsoft), integrado com Windows, focado em empresas. Ex.: SSRS para BI.  
:MySQLOpen-source, rápido, usado em aplicações web. Ex.: Motor InnoDB para transações.  
:Comparação  
PostgreSQL: Flexível, robusto.  
SQL Server: Corporativo, integração Microsoft.  
MySQL: Simples, otimizado para web.



6. Consultas Avançadas

:SubconsultasConsultas aninhadas para filtros dinâmicos.  
Ex.: SELECT nome FROM clientes WHERE id IN (SELECT id_cliente FROM pedidos);


:Funções de AgregaçãoCOUNT, SUM, AVG, MAX, MIN.  
Ex.: SELECT COUNT(*) FROM clientes WHERE sexo = 'F';


:Junções  
INNER JOIN: Apenas correspondências.  
LEFT/RIGHT/FULL JOIN: Inclui não correspondentes.  
Ex.: SELECT d.nome, e.nome FROM departamento d LEFT JOIN empregado e ON d.id = e.id_depto;


:GROUP BY/HAVINGAgrupa dados e filtra grupos.  
Ex.: SELECT sexo, COUNT(*) FROM clientes GROUP BY sexo HAVING COUNT(*) > 10;



Exemplos Práticos
Criar e Consultar (PostgreSQL/MySQL/SQL Server)
CREATE TABLE clientes (
    id INT PRIMARY KEY,
    nome VARCHAR(50),
    email VARCHAR(100)
);
INSERT INTO clientes (id, nome, email) VALUES (1, 'João', 'joao@email.com');
SELECT * FROM clientes WHERE id = 1;

JOIN com Subconsulta
CREATE TABLE pedidos (
    id_pedido INT PRIMARY KEY,
    id_cliente INT,
    produto VARCHAR(50),
    FOREIGN KEY (id_cliente) REFERENCES clientes(id)
);
INSERT INTO pedidos (id_pedido, id_cliente, produto) VALUES (1, 1, 'Celular');
SELECT c.nome, p.produto
FROM clientes c
INNER JOIN pedidos p ON c.id = p.id_cliente
WHERE c.id IN (SELECT id_cliente FROM pedidos WHERE produto = 'Celular');

Mini Exercícios Práticos

Crie uma tabela alunos com colunas id (INT, chave primária), nome (VARCHAR), nascimento (DATE).
Insira dois registros em alunos e consulte alunos nascidos antes de 2005.
Escreva um comando SQL com LEFT JOIN para listar todos os departamentos e seus empregados, incluindo departamentos sem empregados.
Use uma subconsulta para selecionar clientes que fizeram pedidos com valor total (SUM) acima de 1000.

Mini Exercícios Teóricos

Explique como a propriedade ACID garante a integridade de transações.
Qual a diferença entre INNER JOIN e LEFT JOIN? Dê um exemplo.
Por que a normalização (1FN) é importante em bancos relacionais?
Compare PostgreSQL e MySQL para aplicações web.

✅ Respostas dos Exercícios Práticos

Criar Tabela:CREATE TABLE alunos (
    id INT PRIMARY KEY,
    nome VARCHAR(50),
    nascimento DATE
);


Inserir e Consultar:INSERT INTO alunos (id, nome, nascimento) VALUES (1, 'Ana', '2000-05-15'), (2, 'Pedro', '2006-03-10');
SELECT * FROM alunos WHERE EXTRACT(YEAR FROM nascimento) < 2005;


Saída: (1, 'Ana', '2000-05-15').


LEFT JOIN:SELECT d.nome, e.nome
FROM departamento d
LEFT JOIN empregado e ON d.id = e.id_depto;


Saída: Todos os departamentos, com e.nome como NULL para departamentos sem empregados.


Subconsulta:SELECT nome
FROM clientes
WHERE id IN (SELECT id_cliente FROM pedidos GROUP BY id_cliente HAVING SUM(valor) > 1000);





////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////






Banco de Dados - Engenharia de Software

Tema 2: Sistemas de Banco de Dados
Conceitos Básicos
Dados: Elementos brutos, sem significado interpretado.


Informação: Dados organizados e interpretados.


Sistema de Arquivos: Armazenamento manual dos dados em arquivos, sem controle centralizado.


Sistema de Banco de Dados (SBD): Conjunto de dados integrados com um software (SGBD) que facilita o acesso e gerenciamento.





IDS e IMS: Sistemas de gerenciamento de dados antigos (hierárquicos e de rede).


Álgebra Relacional: Base matemática do modelo relacional.


Tipos de Bancos de Dados
Banco de Dados Relacional: Dados armazenados em tabelas (modelo mais tradicional).


Banco de Dados Não Relacional (NoSQL): Para dados não estruturados (documentos, grafos, etc.).


Arquiteturas
Modelo Monolítico: Programas e dados fortemente acoplados.


Modelos:


Físico: Como os dados são armazenados.


Lógico: Como os dados são organizados.


Conceitual: Como os dados são entendidos pelo usuário.


Componentes de um SBD
Metadados: Dados sobre dados (ex.: esquema do banco).


Módulos do SGBD: Controle de acesso, armazenamento, manipulação, etc.


Funções no SGBD
Usuários Casuais: Realizam consultas.


Programadores de Aplicação: Desenvolvem aplicações que usam o banco.


Administradores de Banco de Dados (DBA): Gerenciam a segurança, integridade e desempenho do banco.


Pré-compiladores e Compiladores: Traduzem linguagens de alto nível para interagir com o SGBD.


Usuários Parametrizados: Acessam o banco por meio de programas prontos.


Tecnologias e Plataformas
Processador Runtime: Executa instruções em tempo de execução (Ex.: PostgreSQL).


IBM: Uma das pioneiras em sistemas de banco de dados.
Conceitos Básicos:
Dados: Fatos brutos que, organizados, formam informações.


Sistema de Arquivos: Método antigo de armazenamento; não possui integração, segurança ou consistência.


Banco de Dados (BD): Conjunto organizado de dados relacionados.


SGBD (Sistema Gerenciador de Banco de Dados): Software que permite a criação, manipulação e administração dos bancos de dados.


IDS: Sistemas de Detecção de Intrusão (ligado à segurança).


Álgebra Relacional: Conjunto de operações para manipular relações em banco de dados relacional.


Banco de Dados Relacional: Armazena dados em tabelas (relacionadas por chaves).


Banco de Dados Não Relacional (NoSQL): Armazena dados em formatos como documentos (JSON), chave-valor, grafos, etc.


SQL (Structured Query Language): Linguagem padrão para manipulação de dados relacionais.


Modelo Monolítico: Estrutura de software centralizada, comum em SGBDs mais antigos (ex: IBM DB2).


PostgreSQL: SGBD relacional open source robusto.




Tema 3 e 4: Projeto de Banco de Dados e Modelagem Conceitual
Modelagens de Banco de Dados e 
Levantamento de Requisitos: Entendimento das necessidades do sistema.


Projeto Conceitual: Criação do DER (Diagrama de Entidade-Relacionamento).


Projeto Lógico: Mapeamento do DER para tabelas relacionais.


Projeto Físico: Definição da estrutura física de armazenamento no SGBD.


Etapas do Projeto de Banco de Dados
Levantamento de Requisitos.


Projeto Conceitual (DER usando MER - Modelo Entidade-Relacionamento).


Projeto Lógico (modelo relacional).


Projeto Físico (implementação com SQL).


Moderação e validação dos modelos.


Principais Conceitos
Chave Primária: Identifica unicamente uma linha.


Chave Candidata: Atributos candidatos a ser chave primária.


Chave Alternativa: Chaves candidatas não escolhidas.


Chave Estrangeira: Relaciona tabelas diferentes.


Mapeamento Conceitual e Lógico
Mapeamento de atributos multivalorados.


Consultas e transações em banco.


Normalização: Processo de eliminação de redundâncias.


1ª Forma Normal (1FN): Elimina grupos repetitivos.



Conceitos Importantes:
DER (Diagrama Entidade-Relacionamento): Diagrama que representa entidades, atributos e relacionamentos.


MER (Modelo Entidade-Relacionamento): Modelo conceitual baseado em entidades e seus relacionamentos.


Chave Primária: Identificador único para cada registro de uma tabela.


Chave Candidata: Atributos que podem ser chave primária.


Chave Estrangeira: Relaciona uma tabela a outra, mantendo integridade referencial.


Monalização: Normalização (possivelmente houve erro de digitação).


Mapeamento de Atributos: Transformar atributos em colunas.


Mapeamento de Especialização: Tratar herança e subclasses em bancos relacionais.


Consultas e Transações: Operações que garantem integridade e consistência dos dados.


Modelo Relacional: Base para a criação do banco de dados lógico.


1FN (Primeira Forma Normal): Remove grupos repetitivos e garante atomicidade dos dados.





Tema 5: Criação e Manipulação de Objetos
Comandos SQL:
CREATE DATABASE nome;


CREATE TABLE nome (colunas...);


ALTER TABLE nome ADD/COLUMN/ALTER...;


DROP TABLE nome;


DROP DATABASE nome;


DROP COLUMN coluna FROM tabela;


Tipos de Dados:
Inteiros (INT)


Texto (VARCHAR)


Datas (DATE), entre outros.


Chaves:
PRIMARY KEY (coluna);


FOREIGN KEY (coluna) REFERENCES outra_tabela(coluna);


CRUD SQL:
Create: INSERT INTO tabela VALUES (...);


Read: SELECT * FROM tabela;


Update: UPDATE tabela SET coluna=valor WHERE condição;


Delete: DELETE FROM tabela WHERE condição;


Conceitos:
Atomicidade: Toda transação deve ser completa ou não ocorrer.


ACID:


Atomicidade


Consistência


Isolamento


Durabilidade


Transação de Dados: Grupo de operações realizadas como uma única unidade lógica.


Comandos SQL Básicos
CREATE DATABASE: Criar banco de dados.


CREATE TABLE: Criar tabela com colunas, tipos de dados, chaves primárias e estrangeiras.


ALTER TABLE: Alterar estrutura da tabela (adicionar, remover colunas).


DROP TABLE: Remover tabela.


DROP DATABASE: Remover banco de dados.


Tipos de Dados em SQL (PostgreSQL)
INT: Número inteiro.


VARCHAR(n): Cadeia de caracteres de tamanho n.


DATE: Datas.


TIMESTAMP: Data e hora.


BOOLEAN: Verdadeiro ou falso.


Outras Observações
Aspas Simples (' '): Usadas para valores literais (strings).


Aspas Duplas (" "): Usadas para nomes de tabelas ou colunas sensíveis a maiúsculas/minúsculas.


Controle de Transações
BEGIN: Inicia uma transação.


COMMIT: Confirma as alterações.


ROLLBACK: Desfaz alterações.


Conceitos Importantes
ACID: Atomicidade, Consistência, Isolamento e Durabilidade (propriedades das transações).


Atualização Perdida: Problema de concorrência em bancos.



Tema 6: Consultas em Tabelas
Exemplo de Criação e Manipulação
sql
CopyEdit
CREATE TABLE faculdade (...);

USE faculdade;

CREATE TABLE alunos (
  codigo INT NOT NULL,
  nome VARCHAR(90) NOT NULL,
  data_nascimento DATE NOT NULL,
  email VARCHAR(30)
);

INSERT INTO alunos (codigo, nome, email) 
VALUES (1, 'Rian', 'rpd@gmail.com');

SELECT * FROM alunos;

SELECT codigo, nome, email FROM alunos;

Datas no SQL
CURRENT_DATE: Data atual.


CURRENT_TIME: Hora atual.


CURRENT_TIMESTAMP: Data e hora atuais.


Extração de Dados de Datas
sql
CopyEdit
EXTRACT(DAY FROM CURRENT_DATE);
EXTRACT(MONTH FROM CURRENT_DATE);
EXTRACT(YEAR FROM CURRENT_DATE);

Funções de Agregação
COUNT: Conta o número de linhas.


MAX: Maior valor.


MIN: Menor valor.


AVG: Média.


SUM: Soma dos valores.


STDDEV: Desvio padrão.


VARIANCE: Variância.


Recuperação de Dados
WHERE: Condições de seleção.


Operadores:


=, <, >, <=, >=, <>


IN, AND, OR, NOT, BETWEEN, LIKE


GROUP BY: Agrupamento.


HAVING: Condição para grupos.


VIEW: Visualizações.


IS NULL: Verificação de valor nulo.


Exemplos práticos:
sql
CopyEdit
CREATE DATABASE faculdade;

CREATE TABLE alunos (
  id INT PRIMARY KEY,
  nome VARCHAR(100),
  sexo CHAR(1),
  nascimento DATE,
  email VARCHAR(100)
);

-- Consultas com datas
SELECT nome, nascimento FROM alunos
WHERE EXTRACT(YEAR FROM nascimento) < 2005;

Tema 7: Junções de Tabelas
Tipos de Junção
INNER JOIN: Retorna apenas registros que têm correspondência em ambas as tabelas.


LEFT OUTER JOIN (LEFT JOIN): Retorna todos os registros da tabela da esquerda e os correspondentes da direita (se houver).


RIGHT OUTER JOIN (RIGHT JOIN): Retorna todos os registros da tabela da direita e os correspondentes da esquerda (se houver).


FULL OUTER JOIN: Retorna registros quando há correspondência em uma das tabelas.


UNION: Combina o resultado de duas consultas.


INTERSECT: Retorna os registros comuns entre duas consultas.


EXCEPT: Retorna registros da primeira consulta que não aparecem na segunda.



Tema 8: praticando


Desafio 1
Você é um administrador de banco de dados recém-contratado por uma grande corporação e sua primeira tarefa é identificar o melhor sistema de banco de dados para as novas necessidades da empresa, que envolvem o gerenciamento de grandes volumes de dados não estruturados e a necessidade de escalabilidade. Considerando a evolução dos sistemas de banco de dados e suas características, qual tipo de SGBD seria mais apropriado para atender a essas necessidades?
A
Sistema de Banco de Dados Relacional com suporte SQL.

B
Sistema de Banco de Dados Hierárquico com suporte a grandes volumes de dados.

C
Sistema de Banco de Dados NoSQL, especializado em dados não estruturados.

D
Sistema de Arquivos Tradicional com capacidade de escalabilidade.

E
Sistema de Banco de Dados Navegacional baseado em estruturas de grafos.

A) Sistema de Banco de Dados Relacional com suporte SQL: Incorreta. Embora os SGBDs relacionais sejam amplamente utilizados devido à sua estrutura baseada em tabelas e uso da linguagem SQL, eles não são a melhor escolha para dados não estruturados e grandes volumes de dados que exigem escalabilidade. Esses sistemas são ideais para dados estruturados e normalizados, mas podem ter limitações significativas ao lidar com as necessidades mencionadas.
 
B) Sistema de Banco de Dados Hierárquico com suporte a grandes volumes de dados: Parcialmente incorreta. Os bancos de dados hierárquicos eram comuns nos primeiros dias da computação, especialmente para dados com uma estrutura rígida e clara. No entanto, eles não são adequados para lidar com dados não estruturados ou para escalar de maneira eficiente em um ambiente moderno de grandes volumes de dados.
 


CORRETA:
C) Sistema de Banco de Dados NoSQL, especializado em dados não estruturados: Correta. Sistemas de banco de dados NoSQL são projetados especificamente para gerenciar grandes volumes de dados não estruturados, oferecendo flexibilidade e escalabilidade que os SGBDs tradicionais não conseguem fornecer. Eles são ideais para aplicações modernas que lidam com Big Data, Internet das Coisas (IoT) e outras situações onde a estrutura dos dados não é rígida.
 
D) Sistema de Arquivos Tradicional com capacidade de escalabilidade: Incorreta. Sistemas de arquivos tradicionais são limitados na maneira como gerenciam dados, não oferecendo as funcionalidades avançadas que SGBDs modernos proporcionam, especialmente em termos de escalabilidade e gerenciamento de grandes volumes de dados não estruturados.
 
E) Sistema de Banco de Dados Navegacional baseado em estruturas de grafos: Parcialmente incorreta. Enquanto bancos de dados navegacionais, especialmente aqueles baseados em grafos, podem ser úteis para certos tipos de dados e relações, eles não são a melhor escolha para gerenciar grandes volumes de dados não estruturados com eficiência e escalabilidade.


Desafio 2
Como administrador de um banco de dados, você foi informado sobre a necessidade de realizar alterações no esquema lógico de um banco de dados sem afetar o esquema externo ou os dados físicos armazenados. Com base na arquitetura dos sistemas de banco de dados, qual das seguintes características seria fundamental para realizar essa tarefa?
A
Independência física dos dados.

B
Independência de plataforma de hardware.

C
Independência lógica dos dados.

D
Compartilhamento de dados entre múltiplos usuários.

E
Natureza autocontida dos dados.
A) Independência física dos dados: Parcialmente incorreta. A independência física dos dados se refere à capacidade de modificar a estrutura física do banco de dados (como a reorganização dos arquivos) sem alterar a estrutura lógica do banco de dados. Embora importante, essa característica não aborda diretamente a alteração do esquema lógico sem afetar o esquema externo.
 
B) Independência de plataforma de hardware: Incorreta. Essa característica permitiria que o banco de dados operasse em diferentes plataformas de hardware, mas não está relacionada à capacidade de alterar o esquema lógico sem impacto nas visões dos usuários finais ou na estrutura física.
 
C) Independência lógica dos dados: Correta. A independência lógica dos dados permite que o esquema lógico do banco de dados seja alterado sem afetar o esquema externo, que é a visão dos usuários finais, ou a estrutura física dos dados. Essa característica é fundamental para garantir flexibilidade na manutenção e evolução do banco de dados sem prejudicar as aplicações que dependem dele.
 
D) Compartilhamento de dados entre múltiplos usuários: Incorreta. Essa característica está relacionada à capacidade de múltiplos usuários acessarem e manipularem os dados simultaneamente, mas não à alteração do esquema lógico sem afetar outras camadas.
 
E) Natureza autocontida dos dados: Parcialmente incorreta. A natureza autocontida dos dados refere-se ao fato de que os dados contêm tanto as informações quanto a descrição dessas informações, mas não aborda diretamente a independência lógica do esquema.

Desafio 3
Você é responsável por gerenciar a segurança e a integridade dos dados em um sistema de banco de dados relacional utilizado em uma empresa multinacional. Durante uma auditoria, foi solicitado que você explicasse como o banco de dados garante que todas as transações sejam completadas com sucesso ou revertidas completamente em caso de falha. Qual princípio fundamental dos sistemas de banco de dados você descreveria?
A
Durabilidade dos dados.

B
Atomicidade das transações.

C
Isolamento das transações.

D
Consistência dos dados.

E
Controle de redundância de dados.

Responder
A) Durabilidade dos dados: Parcialmente incorreta. A durabilidade garante que, uma vez que uma transação é concluída, suas alterações permanecem no banco de dados mesmo após uma falha de sistema. Embora importante, esse conceito não aborda a questão de garantir que uma transação seja completada totalmente ou revertida em caso de falha.
 
B) Atomicidade das transações: Correta. A atomicidade é um dos princípios fundamentais da propriedade ACID (Atomicidade, Consistência, Isolamento, Durabilidade) em sistemas de banco de dados, garantindo que cada transação seja tratada como uma unidade indivisível. Isso significa que, se qualquer parte da transação falhar, toda a transação é revertida, garantindo que o banco de dados nunca permaneça em um estado parcial ou inconsistente.
 
C) Isolamento das transações: Parcialmente incorreta. O isolamento garante que as transações sejam executadas de forma independente, sem interferências umas das outras. Embora importante para a integridade dos dados, não aborda diretamente a garantia de completude ou reversão das transações.
 
D) Consistência dos dados: Parcialmente incorreta. A consistência garante que uma transação leve o banco de dados de um estado válido para outro estado válido. No entanto, a consistência sozinha não garante a completude ou reversão de uma transação em caso de falha.
 
E) Controle de redundância de dados: Incorreta. Esse conceito está relacionado à minimização da duplicação de dados no banco de dados e não aborda o comportamento das transações.

Para saber mais sobre esse conteúdo, acesse:
 
Módulo 2
 
VANTAGENS E DESVANTAGENS DA ABORDAGEM DE BANCO DE DADOS
 
“Atomicidade (Atomicity) Cada transação é tratada como uma unidade composta de uma sequência de operações, de modo que deve executar completamente com sucesso ou falhar completamente.”

Desafio 4
Você está trabalhando como analista de banco de dados em uma empresa de comércio eletrônico que processa um grande volume de transações diariamente. Um dos desafios que você enfrenta é garantir que todas as transações sejam consistentes, mesmo quando ocorrem falhas durante o processamento. Qual propriedade do banco de dados garante que, após a conclusão de uma transação, todas as mudanças feitas pelo processo sejam permanentemente gravadas, independentemente de falhas subsequentes?
A
Atomicidade.

B
Consistência.

C
Durabilidade.

D
Isolamento.

E
Independência lógica.

Responder
A) Atomicidade: Parcialmente incorreta. A atomicidade garante que uma transação seja executada completamente ou não seja executada de forma alguma, mas não se refere à permanência das mudanças após a conclusão da transação, que é o foco da durabilidade.
 
B) Consistência: Parcialmente incorreta. A consistência assegura que uma transação leve o banco de dados de um estado válido para outro, mas não garante a permanência das mudanças feitas por uma transação após sua conclusão.
 
C) Durabilidade: Correta. A durabilidade é uma propriedade fundamental dos sistemas de banco de dados, garantindo que, uma vez que uma transação é confirmada (committed), todas as alterações feitas são permanentemente gravadas no banco de dados, mesmo que ocorram falhas subsequentes. Isso assegura que as mudanças persistam e estejam disponíveis para futuras operações.
 
D) Isolamento: Parcialmente incorreta. O isolamento assegura que as transações concorrentes sejam executadas de forma que não interfiram entre si, mas não está relacionado à permanência das mudanças feitas por uma transação após sua conclusão.
 
E) Independência lógica: Incorreta. A independência lógica refere-se à capacidade de alterar o esquema lógico do banco de dados sem afetar as visões externas ou os dados físicos, mas não está relacionada à garantia de permanência das mudanças feitas por uma transação.

Para saber mais sobre esse conteúdo, acesse: 
 
Módulo 2
 
VANTAGENS E DESVANTAGENS DA ABORDAGEM DE BANCO DE DADOS
 
"Durabilidade (Durability): Uma vez que a transação é aceita (committed), o que significa que seu resultado foi gravado em memória não volátil, esse resultado permanecerá válido mesmo em caso de falhas do sistema.



Exercicos

Tema 2 - Sistema banco de dados
Pergunta 1: Qual foi a contribuição mais significativa de Edgar F. Codd para a evolução dos sistemas de banco de dados? Resposta: C) Criação do modelo relacional de banco de dados.
Explicação: O modelo relacional é uma estrutura fundamental para a organização de dados em bancos de dados. Ele se baseia no conceito de relações, que são representadas por tabelas. Cada tabela consiste em tuplas (linhas ou registros) e atributos (colunas). A força do modelo relacional reside na sua capacidade de estabelecer relacionamentos entre diferentes tabelas por meio de chaves primárias e chaves estrangeiras, garantindo a integridade e a consistência dos dados. A linguagem padrão para interagir com bancos de dados relacionais é o SQL (Structured Query Language).
Pergunta 2: Analise as afirmações abaixo e responda qual alternativa corresponde a afirmações verdadeiras sobre os módulos de um SGBD: I - O catálogo armazena as metadados do sistema de banco de dados. II - Os programas de aplicação são pré-compilados para separar os comandos da linguagem de programação dos comandos de manipulação de dados. III - As transações são compiladas após passarem pelo otimizador de consultas. Resposta: A) Somente a afirmação I está correta.  
Explicação:
Metadados: São "dados sobre os dados". No contexto de um SGBD, os metadados descrevem a estrutura do banco de dados (tabelas, colunas, tipos de dados, restrições, usuários, etc.). O catálogo ou dicionário de dados é o componente do SGBD responsável por armazenar e gerenciar esses metadados.
Programas de Aplicação e SQL: Programas de aplicação interagem com o banco de dados geralmente incorporando comandos SQL diretamente no código da linguagem de programação ou construindo-os dinamicamente. Não há uma separação por pré-compilação nesse sentido.
Otimizador de Consultas e Transações: O otimizador de consultas analisa as consultas SQL para determinar o plano de execução mais eficiente antes da execução. Uma transação é uma sequência de operações no banco de dados tratada como uma unidade atômica. As consultas dentro de uma transação são otimizadas individualmente, mas a transação em si não é "compilada" após a otimização.
Pergunta 3: NoSQL é um termo usado para se referir a uma categoria de sistemas de gerenciamento de banco de dados (SGBDs) que são diferentes dos bancos de dados relacionais tradicionais. O que significa NoSQL em bancos de dados? Resposta: C) Não somente SQL.  
Explicação: O termo NoSQL (Not Only SQL) indica que esses bancos de dados não utilizam o SQL como sua linguagem principal de consulta. Eles surgiram para lidar com os desafios de escalabilidade, flexibilidade e desempenho de aplicações modernas que manipulam grandes volumes de dados não estruturados ou semiestruturados. Existem diversos tipos de bancos de dados NoSQL, cada um com seu próprio modelo de dados (chave-valor, documentos, colunas, grafos).
Exemplo (Banco de Dados de Documentos - MongoDB):
JavaScript
// Inserir um documento
db.colecao.insertOne({ nome: "João", idade: 30, cidade: "São Paulo" })

// Consultar documentos
db.colecao.find({ idade: { $gt: 25 } })

Pergunta 4: Qual das alternativas abaixo não é uma propriedade desejada das transações em um sistema de banco de dados? Resposta: D) Integridade.
Explicação: As propriedades desejadas das transações em um SGBD são conhecidas pelo acrônimo ACID:
Atomicidade: Todas as operações em uma transação são tratadas como uma única unidade. Ou todas são bem-sucedidas (commit), ou nenhuma é (rollback).
Consistência: Uma transação leva o banco de dados de um estado consistente para outro estado consistente, respeitando as regras e restrições definidas.
Isolamento: Transações concorrentes devem operar de forma isolada, como se estivessem executando sequencialmente, evitando interferências.
Durabilidade: Após o commit de uma transação, as alterações nos dados são permanentes, mesmo em caso de falhas no sistema.
Embora a integridade dos dados seja um objetivo crucial de um sistema de banco de dados, ela é garantida pela aplicação das restrições (chaves primárias, estrangeiras, etc.) e pelas propriedades ACID das transações, mas não é considerada uma das quatro propriedades ACID em si.
Pergunta 5: Qual conjunto de comandos da SQL abaixo serve para manipular o estado ou a instância do banco de dados? Resposta: D) INSERT, UPDATE, DELETE.
Explicação: Neste contexto, "manipular o estado ou a instância do banco de dados" foi interpretado como alterar os dados contidos no banco de dados. Os comandos da DML (Data Manipulation Language) são responsáveis por isso:
INSERT: Adiciona novos registros às tabelas.
UPDATE: Modifica registros existentes nas tabelas.
DELETE: Remove registros das tabelas.
Os comandos DDL (Data Definition Language) (CREATE, ALTER, DROP) manipulam a estrutura do banco de dados (esquema), e não os dados diretamente.
Pergunta 6: Qual conjunto de comandos da SQL abaixo serve para o administrador do banco de dados gerenciar os metadados de um banco de dados? Resposta: C) CREATE, ALTER, DROP.  
Explicação: Como discutido anteriormente, os metadados descrevem a estrutura do banco de dados. O administrador do banco de dados usa os comandos da DDL (Data Definition Language) para gerenciar essa estrutura:
CREATE: Para criar novos objetos (tabelas, índices, usuários, etc.).
ALTER: Para modificar a estrutura de objetos existentes.
DROP: Para remover objetos do banco de dados.
Pergunta 7: Que invenção da IBM permitiu a utilização dos computadores na implementação de sistemas de informação, inaugurando a chamada era do processamento de dados? Resposta: A) O disco magnético.  
Explicação: A invenção do disco magnético pela IBM foi um marco crucial para o armazenamento de dados em larga escala e acesso aleatório, o que possibilitou o desenvolvimento de sistemas de informação complexos e deu início à era do processamento de dados. Antes, a manipulação e o armazenamento de grandes volumes de dados eram muito mais limitados com tecnologias como fitas magnéticas e cartões perfurados. O acesso direto e rápido fornecido pelos discos magnéticos tornou viável a implementação eficiente de bancos de dados e outras aplicações de processamento de informações.
Espero que este resumo detalhado com explicações tenha sido útil! Se tiver mais alguma dúvida ou precisar de mais exemplos, é só pergunta


Tema 3 - Projeto De Banco De Dados: Modelagem Conceitual

Pergunta 1: Após a análise dos requisitos de um projeto de banco de dados para representar estradas, obteve-se as seguintes especificações... Na criação de um modelo de entidades-relacionamento para o problema acima, marque a alternativa correta:
 * Resposta: B)  TRECHO pode ser modelado como uma entidade fraca com relação a ESTRADA.
 * Explicação:
   * Entidade Forte vs. Entidade Fraca: Uma entidade forte tem uma existência independente e possui um atributo chave primário próprio. Uma entidade fraca depende da existência de outra entidade (forte) para sua identificação e geralmente não possui uma chave primária completa por si só, dependendo da chave da entidade forte em um relacionamento de identificação.
   * No cenário das estradas e trechos, um TRECHO sempre pertence a uma única ESTRADA e sua identificação pode depender da estrada à qual pertence (por exemplo, o "Trecho 1 da BR-101"). A existência do trecho está intrinsecamente ligada à estrada.
   * A relação entre ESTRADA e TRECHO seria tipicamente de um para muitos (1:N), onde uma estrada pode ter vários trechos, mas cada trecho pertence a apenas uma estrada.
   * Exemplo de Modelagem:
     ESTRADA (<u>ID_ESTRADA</u>, NomeOficial, Apelido, Tipo, Extensao)
TRECHO (<u>ID_TRECHO</u>, <u>ID_ESTRADA</u>*, NumeroSequencial, Comprimento, Localizacao)

     No exemplo acima, ID_ESTRADA na tabela TRECHO é uma chave estrangeira (indicada por *) referenciando a chave primária de ESTRADA. A chave primária de TRECHO seria uma combinação de ID_ESTRADA e NumeroSequencial, caracterizando uma entidade fraca com dependência de identificação.
Pergunta 2: Em relação aos conceitos de bancos de dados, é correto afirmar que:
 * Resposta: E) Em uma generalização/especialização total, para cada ocorrência da entidade genérica, existe sempre uma ocorrência em uma das entidades especializadas.
 * Explicação:
   * Generalização/Especialização: É um processo de modelagem que organiza entidades em uma hierarquia com base em suas características comuns e distintas.
     * Generalização: Agrupa entidades com características comuns em uma superclasse (entidade genérica).
     * Especialização: Divide uma entidade genérica em subclasses (entidades especializadas) com características mais específicas.
   * Total vs. Parcial:
     * Especialização Total (Cobertura): Cada ocorrência da superclasse deve pertencer a pelo menos uma das subclasses. Não pode haver instâncias da superclasse que não sejam instâncias de alguma subclasse.
     * Especialização Parcial: Uma ocorrência da superclasse pode não pertencer a nenhuma das subclasses.
   * No caso de uma especialização total, a união de todas as subclasses cobre completamente a superclasse.
   * Exemplo: Considere uma entidade FUNCIONARIO. Podemos especializá-la em GERENTE e ENGENHEIRO. Se a especialização for total, todo funcionário deve ser ou um gerente ou um engenheiro (ou ambos, em caso de sobreposição, se permitido). Não haveria um funcionário que não se encaixasse em nenhuma dessas categorias.
Pergunta 3: Em Modelo de Entidade de Relacionamento, possuímos entidades e atributos. A esse respeito, analise as assertivas e assinale a alternativa que aponta a(s) correta(s):
 * Resposta: E) I, II, III e IV.
 * Explicação:
   * Entidade: Um objeto distinto do mundo real sobre o qual se deseja armazenar informações. Possui existência independente.
   * Atributo: Uma propriedade ou característica de uma entidade.
   * Assertiva I (Correta): A entidade é o bloco fundamental do MER, representando "algo" com existência independente.
   * Assertiva II (Correta): Entidades podem ser físicas (tangíveis) ou conceituais (abstratas).
   * Assertiva III (Correta): Os valores dos atributos formam a maior parte dos dados armazenados.
   * Assertiva IV (Correta): Cada entidade é descrita por seus atributos.
   * Exemplo: Para a entidade CLIENTE, atributos poderiam ser Nome, CPF, Endereco, Telefone. Os valores desses atributos para cada cliente individual seriam os dados armazenados no banco de dados.
Pergunta 4: Na nomenclatura de banco de dados, restrição corresponde a uma regra que deve ser obedecida pelo SGBD. Seja a restrição "um funcionário não pode ter salário maior que seu chefe imediato", esta deve ser classificada como restrição de:
 * Resposta: B) Semântica.
 * Explicação:
   * Tipos de Restrições:
     * Restrições de Domínio: Definem os valores permitidos para um atributo (tipo de dado, faixa de valores, etc.).
     * Restrições de Chave: Garantem a unicidade das chaves primárias e a integridade referencial das chaves estrangeiras.
     * Restrições de Integridade Referencial: Asseguram que os valores das chaves estrangeiras correspondam a valores existentes nas chaves primárias das tabelas referenciadas.
     * Restrições Semânticas (ou de Negócio): São regras específicas do negócio que não são diretamente expressas pelas restrições de domínio, chave ou integridade referencial. Elas capturam o significado e as relações lógicas entre os dados.
   * A restrição sobre o salário do funcionário em relação ao do chefe é uma regra de negócio que envolve a comparação de valores de diferentes atributos (o salário do funcionário e o salário do chefe, possivelmente em outra linha da mesma tabela ou em outra tabela relacionada). Ela não se enquadra diretamente nas outras categorias de restrições.
   * Exemplo de Código (Restrição Semântica - pode variar dependendo do SGBD e da forma de implementação):
     Em alguns SGBDs, você pode implementar essa lógica usando TRIGGERS (gatilhos) que são executados antes ou depois de operações de inserção ou atualização na tabela de funcionários para verificar essa condição.
     -- Exemplo conceitual de um trigger em PostgreSQL
CREATE OR REPLACE FUNCTION check_salary_vs_boss()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.salario > (SELECT salario FROM empregados WHERE id_empregado = NEW.id_chefe) THEN
        RAISE EXCEPTION 'Salário do funcionário não pode ser maior que o do chefe.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER before_insert_empregado
BEFORE INSERT OR UPDATE ON empregados
FOR EACH ROW
EXECUTE FUNCTION check_salary_vs_boss();

Pergunta 5: O projeto conceitual e o projeto lógico de um banco de dados são duas etapas fundamentais no processo de desenvolvimento de um sistema de gerenciamento de banco de dados (SGBD). Qual é a principal diferença entre o projeto conceitual e o projeto lógico de banco de dados?
 * Resposta: A) O projeto lógico se concentra em detalhes de implementação, enquanto o projeto conceitual é de alto nível. (Nota: Há uma pequena imprecisão na primeira parte da resposta original. O projeto lógico é mais detalhado que o conceitual, mas ainda não é o projeto físico ou de implementação.)
 * Explicação:
   * Projeto Conceitual:
     * Foco: Compreensão e modelagem dos requisitos de informação do negócio.
     * Nível de Abstração: Alto nível, independente de qualquer SGBD específico.
     * Modelo Utilizado: Geralmente o Modelo Entidade-Relacionamento (MER) ou outros modelos conceituais.
     * Resultado: Esquema conceitual (diagrama ER).
   * Projeto Lógico:
     * Foco: Tradução do esquema conceitual para um modelo de dados que pode ser implementado em um tipo específico de SGBD (relacional, NoSQL, etc.).
     * Nível de Abstração: Nível intermediário, dependente do modelo de dados do SGBD escolhido.
     * Modelo Utilizado: Esquema relacional (tabelas, colunas, chaves), modelos NoSQL (coleções, documentos, grafos), etc.
     * Resultado: Esquema lógico.
   * Projeto Físico:
     * Foco: Detalhes de implementação do banco de dados no SGBD escolhido (estruturas de armazenamento, índices, otimizações).
     * Nível de Abstração: Baixo nível, específico para o SGBD.
Pergunta 6: Considere os seguintes exemplos de atributos contidos em uma tabela de um banco de dados relacional... Constitui(em) exemplo(s) de atributo(s) composto(s) o contido em:
 * Resposta: A) I, apenas.
 * Explicação:
   * Atributo Simples (Atômico): Um atributo que não pode ser dividido em partes menores que tenham significado independente (ex: Parafuso, Masculino).
   * Atributo Composto: Um atributo que pode ser dividido em subpartes menores que possuem significado independente (ex: Endereço pode ser dividido em Rua, Número, Cidade, Estado, CEP).
   * No exemplo:
     * I. Rua das Rosas, 505, São Paulo, SP: É um endereço, claramente divisível em partes significativas.
     * II. Parafuso: É um nome de um item, não divisível em subpartes significativas nesse contexto.
     * III. Masculino: É um valor único para o atributo sexo, não divisível.
Pergunta 7: Em alguns casos, dois ou mais valores de atributos em um modelo de Entidade-Relacionamento estão relacionados... As lacunas I e II são, correta e respectivamente, preenchidas com:
 * Resposta: A) armazenado - derivado.
 * Explicação:
   * Atributo Armazenado: Um atributo cujo valor é diretamente armazenado no banco de dados.
   * Atributo Derivado: Um atributo cujo valor pode ser calculado ou determinado a partir de outros atributos armazenados ou de informações externas (como a data corrente).
   * No exemplo da Idade e Data de Nascimento:
     * A Data de Nascimento é armazenada.
     * A Idade pode ser derivada calculando a diferença entre a data corrente e a Data de Nascimento. Não é necessário armazenar a idade, pois ela muda com o tempo e pode ser recalculada sempre que necessário, garantindo a consistência com a data de nascimento.
Espero que este resumo detalhado com explicações e exemplos tenha sido útil para esclarecer ainda mais os conceitos! Se tiver mais alguma dúvida ou precisar de algo mais, é só perguntar. 😊







	tema 7 - Consulta Com Várias Tabelas No Postgresql

		1. Consulta com WHERE NOT EXISTS:
Pergunta (Resumo): Qual o resultado da consulta que seleciona alunos onde não existe o seu código na tabela de telefones?


Resposta: A consulta retorna os registros dos alunos que não possuem nenhum telefone cadastrado na tabela FONEALUNO.


Explicação: O NOT EXISTS verifica a ausência de registros correspondentes na subconsulta. A subconsulta tenta encontrar telefones para cada aluno. Se não encontrar, o aluno é incluído no resultado.

 SQL
SELECT CODIGOALUNO, NOME
FROM ALUNO
WHERE NOT EXISTS (
    SELECT CODIGOALUNO
    FROM FONEALUNO
    WHERE FONEALUNO.CODIGOALUNO = ALUNO.CODIGOALUNO
);


2. Objetivo Principal de Subconsultas:
Pergunta (Resumo): Qual o objetivo principal de uma consulta que utiliza subconsultas?


Resposta: Realizar uma pesquisa usando resultados de outras consultas.


Explicação: Subconsultas permitem que uma consulta interna produza um resultado que é usado como critério ou dado de entrada para a consulta externa, tornando as consultas mais dinâmicas e dependentes de dados.

 SQL
-- Exemplo: Encontrar clientes com o mesmo estado de algum aluno
SELECT *
FROM CLIENTE
WHERE ESTADO IN (SELECT ESTADO FROM ALUNO);


3. JOIN para Todas as Linhas da Tabela B:
Pergunta (Resumo): Qual tipo de JOIN deve ser usado para obter todas as linhas da tabela B, juntamente com as correspondentes da tabela A?


Resposta: RIGHT OUTER JOIN.


Explicação: O RIGHT OUTER JOIN retorna todos os registros da tabela da direita (B) e os registros correspondentes da tabela da esquerda (A). Se não houver correspondência em A, os campos de A serão NULL.

 SQL
SELECT *
FROM TABELA_A A
RIGHT OUTER JOIN TABELA_B B ON A.ID = B.ID_A;


4. Consulta Equivalente com OR:
Pergunta (Resumo): Qual consulta é equivalente a selecionar nome, CPF e sexo de empregados onde o sexo é 'F' OU o salário é maior que 5000?


Resposta: Uma consulta utilizando UNION para combinar os resultados de duas consultas separadas (uma para sexo 'F' e outra para salário > 5000).


Explicação: O OR lógico inclui registros que satisfazem qualquer uma das condições. O UNION combina os resultados de duas consultas, efetivamente implementando o OR em conjuntos de resultados.

 SQL
-- Consulta original com OR
SELECT NOME, CPF, SEXO
FROM EMPREGADO
WHERE SEXO = 'F' OR SALARIO > 5000;

-- Consulta equivalente com UNION
SELECT NOME, CPF, SEXO
FROM EMPREGADO
WHERE SEXO = 'F'
UNION
SELECT NOME, CPF, SEXO
FROM EMPREGADO
WHERE SALARIO > 5000;


5. Diferença entre INTERSECT e EXCEPT:
Pergunta (Resumo): Qual a diferença entre os operadores INTERSECT e EXCEPT em SQL?


Resposta: INTERSECT retorna apenas as linhas presentes em ambos os conjuntos de resultados, enquanto EXCEPT retorna as linhas presentes no primeiro conjunto, mas não no segundo.


Explicação:


INTERSECT: Encontra a interseção de dois conjuntos.
EXCEPT (ou MINUS): Realiza a diferença entre dois conjuntos.
SQL
-- Exemplo de INTERSECT: Clientes que também são alunos
SELECT NOME, CPF FROM CLIENTE
INTERSECT
SELECT NOME, CPF FROM ALUNO;

-- Exemplo de EXCEPT: Clientes que não são alunos
SELECT NOME, CPF FROM CLIENTE
EXCEPT
SELECT NOME, CPF FROM ALUNO;


6. Consulta com WHERE IN e Subconsulta:
Pergunta (Resumo): O que a consulta que seleciona código e descrição de níveis onde o código do nível está presente nos códigos de nível dos cursos faz?


Resposta: Exibe os níveis para os quais há pelo menos um curso associado.


Explicação: A subconsulta SELECT DISTINCT CODNIVEL FROM CURSO retorna todos os códigos de nível que aparecem na tabela CURSO. O WHERE CODNIVEL IN (...) então seleciona apenas os níveis da tabela NIVEL cujo código está nessa lista.

 SQL
SELECT CODNIVEL, DESCRICAO
FROM NIVEL
WHERE CODNIVEL IN (SELECT DISTINCT CODNIVEL FROM CURSO);


7. Clientes e Alunos (Conjuntos):
Pergunta (Resumo): Qual consulta retorna o nome e o CPF dos cidadãos que são clientes E alunos?


Resposta: Uma consulta utilizando o operador INTERSECT entre a seleção de nome e CPF das tabelas CLIENTE e ALUNO.


Explicação: Para encontrar os registros que existem em ambas as tabelas, usamos INTERSECT.

 SQL
SELECT NOME, CPF FROM CLIENTE
INTERSECT
SELECT NOME, CPF FROM ALUNO;
 Observação: Na interação anterior, a resposta marcada como correta com UNION sugeria uma pergunta ligeiramente diferente ("clientes OU alunos").


8. Resultado de LEFT JOIN:
Pergunta (Resumo): Qual o resultado de uma junção à esquerda (LEFT JOIN)?


Resposta: Retorna todas as linhas da tabela à esquerda e as linhas correspondentes da tabela à direita. Se não houver correspondência na 1 direita, os campos da direita serão NULL.  
1. www.datacamp.com
 www.datacamp.com


Explicação: O LEFT JOIN prioriza todos os registros da tabela da esquerda, garantindo que eles apareçam no resultado, independentemente de haver ou não correspondência na tabela da direita.

 SQL
SELECT *
FROM TABELA_ESQUERDA LE
LEFT JOIN TABELA_DIREITA DI ON LE.ID = DI.ID_ESQUERDA;


9. Consulta com LEFT JOIN entre Departamento e Empregado:
Pergunta (Resumo): O que retorna a consulta que faz um LEFT JOIN entre DEPARTAMENTO e EMPREGADO baseado no código do departamento, selecionando o nome do departamento e o nome do empregado?


Resposta: O nome do departamento e o nome do empregado alocado. Os departamentos sem funcionário aparecem no resultado com o nome do empregado como NULL.


Explicação: O LEFT JOIN garante que todos os departamentos serão listados. Se um departamento tiver empregados, seus nomes serão exibidos. Se um departamento não tiver empregados, o nome do departamento ainda aparecerá, mas a coluna do nome do empregado terá um valor nulo.

 SQL
SELECT D.NOME AS NomeDepartamento, E.NOME AS NomeEmpregado
FROM DEPARTAMENTO D
LEFT JOIN EMPREGADO E ON D.CODIGO = E.CODIGO_DEPARTAMENTO
ORDER BY D.NOME;

	

Exercicios Simulado 1


Exercicios Simulado 2
Pergunta: Qual ação o SGBD realizará se você tentar excluir uma linha de uma tabela que possui uma chave estrangeira referenciando-a? Resposta: B) O SGBD gerará um erro e não permitirá a exclusão.  
Pergunta: Dentre as opções a seguir, assinale a que contém a expressão em SQL que inclui uma coluna Email do tipo VARCHAR(80) na tabela PROFESSOR. Resposta: C) ALTER TABLE PROFESSOR ADD COLUMN Email VARCHAR(80).  
Pergunta: Utilizando SQL, responda o que se pede. Uma tabela chamada Area possui dois campos: arecod e aredes. Como podemos inserir um novo registro na tabela "Area"? Resposta: Embora nenhuma das opções seja sintaticamente perfeita para inserir um único registro, a opção que mais se aproxima da estrutura básica do comando INSERT INTO é a A) INSERT INTO Area (arecod, aredes) VALUES (100, "Técnico"), (200, "TI"). (Nota: A sintaxe correta para um único registro seria INSERT INTO Area (arecod, aredes) VALUES (valor_para_arecod, 'valor_para_aredes');)  
Pergunta: Em um sistema de gerenciamento de banco de dados relacional (SGBD), as tabelas são estruturas fundamentais para armazenar dados de forma organizada e eficiente... Qual comando é usado para adicionar uma nova coluna a uma tabela existente no PostgreSQL? Resposta: B) ALTER TABLE  
Pergunta: Seja uma tabela assim estruturada: MEDICAMENTO (CODIGO, DESCRICAO, QUANTIDADE, PRECOUNITARIO). Qual código a seguir retorna o código e a descrição dos medicamentos, além de uma coluna representativa do produto entre a quantidade e o preço unitário? Resposta: B) SELECT CODIGO, DESCRICAO, QUANTIDADE * PRECOUNITARIO FROM MEDICAMENTO;  
Pergunta: As funções de agregação são importantes porque muitas vezes nós precisamos realizar cálculos em grupos de registros com algum parâmetro similar... Se você deseja contar o número de funcionários por sexo, qual seria a função de agregação apropriada? Resposta: E) COUNT.  
Pergunta: O comando SELECT é um dos mais fundamentais e frequentemente usados em SQL... O que o comando SELECT * FROM TABELA; faz? Resposta: C) Seleciona todas as colunas especificadas em uma consulta. (Entendendo que o asterisco * especifica todas as colunas).


Pergunta: As operações de junção (ou JOIN em SQL) em bancos de dados são utilizadas para combinar dados de duas ou mais tabelas com base em uma coluna comum... Qual é o resultado de uma junção à esquerda (LEFT JOIN)? Resposta: C) Retorna todas as linhas da tabela à esquerda e as linhas correspondentes da tabela à direita.  
Pergunta: Para obter todas as linhas da tabela B, o comando SELECT deverá utilizar na sequência um JOIN entre as tabelas A e B do tipo: Resposta: D) RIGHT OUTER JOIN.  
Pergunta: Operadores de conjuntos em banco de dados são usados para combinar, comparar e realizar operações em conjuntos de resultados de consultas... Qual é a diferença entre o operador INTERSECT e o operador EXCEPT em SQL? Resposta: C) O operador INTERSECT retorna apenas as linhas que aparecem em ambas as consultas, enquanto o operador EXCEPT retorna apenas as linhas que não estão presentes em ambas as consultas. (Formulação mais precisa para EXCEPT: "presentes na primeira consulta, mas não na segunda").  



Revisão Av(s)


1) a)  
2)b) para que serve um indice na tabela? 
3)b)cardinalidade modelo relacional
mer -> modelo abstrato que represet
um modelo de dados é

1️⃣ Qual das alternativas NÃO é uma propriedade desejada das transações em um banco de dados? ✅ Resposta: Isolamento
2️⃣ Qual afirmação é verdadeira sobre os módulos de um SGBD? ✅ Resposta: Somente a afirmação I está correta
3️⃣ O Modelo Relacional usa: ✅ Resposta: Uma coleção de tabelas para representar dados e relações
4️⃣ Quando a desnormalização é recomendada? ✅ Resposta: Para reduzir o número de tabelas envolvidas em consultas frequentes
5️⃣ Qual instrução SQL aumenta 10% do salário das funcionárias? ✅ Resposta: UPDATE FUNCIONARIO SET SALARIO = SALARIO * 1.1 WHERE SEXO = 'F';



Exercicios Av


Pergunta: O Redmine é, primeiramente, o quê?
 Resposta: Uma ferramenta de gerenciamento de projetos.
 Explicação:
 Redmine é um software livre que centraliza o gerenciamento de tarefas, controle de versões, bugs e colaboração em equipe, podendo se integrar com bancos de dados e ferramentas de controle de versão.

Pergunta: Em sistemas de banco de dados, qual é a instrução SQL usada para reverter uma transação corrente, desfazendo todas as alterações realizadas?
 Resposta: B) ROLLBACK
 Explicação: A instrução ROLLBACK desfaz todas as mudanças feitas por uma transação corrente, retornando o banco de dados ao estado anterior ao início da transação.

🔸 Pergunta 2:
Pergunta: No modelo relacional, qual é o nome dado à chave primária quando ela é utilizada como referência em outra tabela?
 Resposta: C) chave estrangeira
 Explicação: Uma chave estrangeira (foreign key) é um campo em uma tabela que referencia a chave primária de outra tabela, sendo usada para manter a integridade referencial entre os dados.

🔸 Pergunta 3:
Pergunta: Sobre tipos de entidade fraca, quais das afirmações a seguir estão corretas?
 I. São também conhecidas como entidades abstratas.
 II. São entidades que não têm seus próprios atributos-chave.
 III. Não têm seus próprios relacionamentos.
 IV. São identificadas por estarem relacionadas a entidades de outro tipo.
Resposta: C) Apenas II e IV
 Explicação:
II e IV estão corretas: entidades fracas não possuem chave primária própria e precisam se relacionar com entidades fortes para serem identificadas.


I está errada: entidades abstratas são outro conceito.


III está errada: entidades fracas podem ter relacionamentos.



🔸 Pergunta 4:
Pergunta: Dada a consulta SQL abaixo, o que ela retorna?
sql
CopyEdit
SELECT NOME, CPF, SEXO FROM FUNCIONARIO  
UNION  
SELECT NOME, CPF, SEXO FROM ALUNO  
UNION  
SELECT NOME, CPF, SEXO FROM CLIENTE

Sabendo que cada tabela possui 20 registros.
Resposta: D) A consulta retorna informações sobre funcionários, alunos e clientes. O resultado pode conter menos de sessenta linhas.
 Explicação: O UNION elimina linhas duplicadas automaticamente. Como as tabelas podem ter registros repetidos com mesmo nome, CPF e sexo, o resultado pode ter menos de 60 registros.

Pergunta 1:
Qual funcionalidade dos sistemas de banco de dados permite prevenir a possibilidade de inconsistência dos dados, a duplicação de esforço para manter os dados atualizados e o desperdício de espaço de armazenamento?
Resposta:
 Controle da redundância de dados.
Explicação:
 O controle da redundância evita armazenar dados duplicados, reduzindo o risco de inconsistência, esforço desnecessário em atualizações e o uso excessivo de armazenamento.

Pergunta 2:
A independência lógica de dados consiste na capacidade dos sistemas de banco de dados de:
Resposta:
 Separar logicamente os dados dos programas de aplicação que os manipulam.
Explicação:
 A independência lógica permite modificar a estrutura lógica dos dados (esquema conceitual) sem precisar alterar os programas de aplicação, desde que as visões externas permaneçam as mesmas.

Pergunta 3:
(Pergunta baseada no código Q1795449 — VUNESP 2020)
 Com base em um DER (Diagrama Entidade-Relacionamento), se uma entidade possui um atributo chamado Cor, com símbolo de chave, o que é correto afirmar?
Resposta (suposta com base na alternativa correta):
 Cor é um atributo chave.
Explicação:
 A chave primária em um DER é geralmente representada por um atributo sublinhado ou destacado com uma elipse com linha contínua e nome sublinhado. Isso indica que o atributo identifica unicamente cada instância da entidade. Assim, "Cor" é a chave primária da entidade.

Pergunta: No modelo de negócios B2B, qual é o foco principal das transações?
Resposta: A interação e transação entre empresas, diferindo do B2C.
Explicação: O modelo B2B (Business-to-Business) envolve transações comerciais entre empresas e é essencial no comércio eletrônico moderno.


