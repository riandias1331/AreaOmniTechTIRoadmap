-- Arquivo: aprendizado_sql.sql
-- Descrição: Script SQL para aprendizado dos conceitos básicos de SQL
-- Este arquivo contém comandos para criar tabelas, inserir dados, consultar,
-- atualizar, deletar e usar joins, com explicações detalhadas.
-- Execute este arquivo no PostgreSQL (ex.: via psql ou pgAdmin).

-- Configuração inicial: Certifique-se de estar no banco 'aprendizado_sql'


-- Limpar qualquer tabela existente para evitar conflitos
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS users;

-- Passo 1: Criar a tabela 'users'
-- Tabela para armazenar informações de usuários
CREATE TABLE users (
    id SERIAL PRIMARY KEY, -- ID único, auto-incrementado
    name VARCHAR(100) NOT NULL, -- Nome do usuário (máx. 100 caracteres)
    email VARCHAR(100) UNIQUE NOT NULL, -- Email único, não nulo
    age INT -- Idade do usuário
);

-- Passo 2: Inserir dados na tabela 'users'
-- Inserindo um usuário
INSERT INTO users (name, email, age) VALUES ('João Silva', 'joao@email.com', 25);

-- Inserindo múltiplos usuários
INSERT INTO users (name, email, age) VALUES 
    ('Maria Oliveira', 'maria@email.com', 30),
    ('Pedro Santos', 'pedro@email.com', 22);

-- Passo 3: Consultar dados com SELECT
-- Selecionar todas as colunas
SELECT * FROM users;

-- Selecionar colunas específicas
SELECT name, email FROM users;

-- Selecionar com condição (WHERE)
SELECT * FROM users WHERE age > 23;

-- Selecionar com LIKE (busca por padrão no texto)
SELECT * FROM users WHERE name LIKE '%Silva%'; -- Nomes que contêm 'Silva'

-- Selecionar com IN (valores específicos)
SELECT * FROM users WHERE age IN (22, 30);

-- Ordenar resultados com ORDER BY
SELECT * FROM users ORDER BY age ASC; -- Ordem crescente por idade
SELECT * FROM users ORDER BY name DESC; -- Ordem decrescente por nome

-- Passo 4: Funções de agregação (MIN, MAX, SUM)
-- Encontrar a menor idade
SELECT MIN(age) AS menor_idade FROM users;

-- Encontrar a maior idade
SELECT MAX(age) AS maior_idade FROM users;

-- Calcular a soma das idades
SELECT SUM(age) AS soma_idades FROM users;

-- Passo 5: Atualizar dados com UPDATE
-- Atualizar a idade de um usuário
UPDATE users SET age = 26 WHERE email = 'joao@email.com';

-- Atualizar múltiplas colunas
UPDATE users SET name = 'João S.', age = 27 WHERE id = 1;

-- Verificar as alterações
SELECT * FROM users;

-- Passo 6: Deletar dados com DELETE
-- Deletar um usuário específico
DELETE FROM users WHERE email = 'pedro@email.com';

-- Deletar todos os dados (cuidado ao usar!)
-- DELETE FROM users;

-- Verificar após deletar
SELECT * FROM users;

-- Passo 7: Criar tabela para praticar JOINs
-- Tabela 'orders' para armazenar pedidos
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY, -- ID único do pedido
    user_id INT REFERENCES users(id), -- Chave estrangeira para 'users'
    product VARCHAR(100), -- Nome do produto
    price DECIMAL(10, 2) -- Preço com 2 casas decimais
);

-- Inserir dados na tabela 'orders'
INSERT INTO orders (user_id, product, price) VALUES
    (1, 'Notebook', 1500.00),
    (2, 'Smartphone', 800.00),
    (1, 'Mouse', 50.00);

-- Tipos de JOINs
-- INNER JOIN: Apenas linhas com correspondência nas duas tabelas
SELECT u.name, o.product, o.price
FROM users u
INNER JOIN orders o ON u.id = o.user_id;

-- LEFT JOIN: Todas as linhas de 'users', mesmo sem correspondência em 'orders'
SELECT u.name, o.product, o.price
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;

-- RIGHT JOIN: Todas as linhas de 'orders', mesmo sem correspondência em 'users'
SELECT u.name, o.product, o.price
FROM users u
RIGHT JOIN orders o ON u.id = o.user_id;

-- FULL JOIN: Todas as linhas de ambas as tabelas, com NULL onde não há correspondência
SELECT u.name, o.product, o.price
FROM users u
FULL JOIN orders o ON u.id = o.user_id;

-- Passo 8: Modificar tabelas com ALTER TABLE
-- Adicionar uma nova coluna
ALTER TABLE users ADD created_at DATE DEFAULT CURRENT_DATE;

-- Remover uma coluna
ALTER TABLE users DROP COLUMN age;

-- Alterar o tipo de uma coluna
ALTER TABLE users ALTER COLUMN name TYPE VARCHAR(200);

-- Verificar a estrutura da tabela após alterações
-- No psql, use: \d users

-- Passo 9: Consulta avançada
-- Combinação de JOIN, WHERE, GROUP BY, ORDER BY e agregação
SELECT u.name, COUNT(o.order_id) AS total_orders, SUM(o.price) AS total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.name LIKE 'J%'
GROUP BY u.name
ORDER BY total_spent DESC;

-- Fim do script
-- Para praticar, repita os comandos, modifique valores e crie novas consultas.