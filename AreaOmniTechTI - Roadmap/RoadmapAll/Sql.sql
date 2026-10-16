-- 1. Criação, exclusão de um banco de dados
-- 2. Tipos de Dados
-- 3. Criação de uma tabela
-- 4. Manipulação de colunas
-- 5. Inserção de dados
-- 6. Busca de dados
-- 7. Buscas condicionais (where)
-- 8. Operadores lógicos
-- 9. Operadores de comparação
-- 10. Operadores matemáticos
-- 11. Atualização de dados
-- 12. Deleção de dados
-- 13. Constraints
-- 14. Relacionamento entre tabelas

-- //////////////////////////////////////////////////////////////////////////

-- f5 = abrir executar // 'console'


-- SELECT = Indica quais colunas ou campos serão selecionados na consulta.
-- SELECT * = Seleciona todas as colunas da tabela.
-- SELECT DISTINCT = Retorna apenas os valores distintos, eliminando duplicatas.

-- FROM = Especifica a tabela da qual os dados serão selecionados.

-- WHERE = Define critérios que os registros precisam atender para serem incluídos nos resultados.
-- BETWEEN = Filtra registros dentro de um intervalo (por exemplo, WHERE idade BETWEEN 18 AND 30).
-- IN = Filtra registros que estão em uma lista de valores especificados (ex.: WHERE nome IN ('João', 'Maria')).
-- LIKE = Usa padrões para buscar registros com correspondência parcial (ex.: WHERE nome LIKE 'J%').

-- GROUP BY = Agrupa resultados com base em uma ou mais colunas.
-- HAVING = Filtra registros agrupados (usado com GROUP BY).

-- ORDER BY = Define a ordem de classificação dos resultados (ascendente ou descendente).
-- TOP = Limita o número de registros retornados (ex.: SELECT TOP 10 * FROM tabela).

-- COUNT = Conta o número de registros em uma coluna (ex.: COUNT(id)).
-- SUM = Calcula a soma de valores de uma coluna numérica.
-- AVG = Calcula a média de valores de uma coluna numérica.

-- INNER JOIN = Junta registros de duas tabelas quando há uma correspondência entre as colunas.
-- LEFT JOIN = Retorna todos os registros da tabela à esquerda e os correspondentes da tabela à direita.
-- RIGHT JOIN = Retorna todos os registros da tabela à direita e os correspondentes da tabela à esquerda.
-- FULL JOIN = Retorna todos os registros quando há uma correspondência em uma das tabelas.

-- QUERY = Termo geral para consultas SQL que envolvem a seleção e manipulação de dados.



#######################################


/*
=====================================================
        GUIA DE SQL - DO BÁSICO AO AVANÇADO
=====================================================
*/

/* -----------------------------------------------
 1. CRIAÇÃO E EXCLUSÃO DE UM BANCO DE DADOS
----------------------------------------------- */
CREATE DATABASE myapp;
DROP DATABASE myapp;

/* -----------------------------------------------
 2. TIPOS DE DADOS (mais usados no SQL)
----------------------------------------------- 
INT        -> números inteiros
DECIMAL    -> números decimais (ex.: DECIMAL(10,2))
VARCHAR(n) -> texto variável (ex.: VARCHAR(100))
CHAR(n)    -> texto fixo
TEXT       -> textos longos
DATE       -> data (AAAA-MM-DD)
TIMESTAMP  -> data + hora
BOOLEAN    -> true ou false
*/

/* -----------------------------------------------
 3. CRIAÇÃO DE UMA TABELA
----------------------------------------------- */
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* -----------------------------------------------
 4. MANIPULAÇÃO DE COLUNAS
----------------------------------------------- */
ALTER TABLE users ADD phone VARCHAR(20);       -- adiciona coluna
ALTER TABLE users MODIFY COLUMN phone VARCHAR(15); -- modifica coluna  -- altera tipo/constraint
ALTER TABLE users DROP COLUMN phone;           -- remove coluna

/* -----------------------------------------------
 5. INSERÇÃO DE DADOS
----------------------------------------------- */
INSERT INTO users (name, email, age) 
VALUES ('Ana', 'ana@email.com', 25);

INSERT INTO users (name, email, age) 
VALUES ('Carlos', 'carlos@email.com', 30);

/* -----------------------------------------------
 6. BUSCA DE DADOS
----------------------------------------------- */
SELECT * FROM users;                  -- busca tudo
SELECT name, email FROM users;        -- colunas específicas
SELECT DISTINCT age FROM users;       -- sem valores repetidos

/* -----------------------------------------------
 7. BUSCAS CONDICIONAIS (WHERE)
----------------------------------------------- */
SELECT * FROM users WHERE age > 20;
SELECT * FROM users WHERE name LIKE 'A%';        -- começa com A
SELECT * FROM users WHERE age BETWEEN 20 AND 30;
SELECT * FROM users WHERE name IN ('Ana', 'Carlos');

/* -----------------------------------------------
 8. OPERADORES LÓGICOS
----------------------------------------------- */
SELECT * FROM users WHERE age > 20 AND age < 30;
SELECT * FROM users WHERE age < 18 OR age > 60;
SELECT * FROM users WHERE NOT age = 25;

/* -----------------------------------------------
 9. OPERADORES DE COMPARAÇÃO
----------------------------------------------- 
=   igual
<>  diferente
>   maior
<   menor
>=  maior ou igual
<=  menor ou igual
*/

/* -----------------------------------------------
 10. OPERADORES MATEMÁTICOS
----------------------------------------------- 
+ soma
- subtração
* multiplicação
/ divisão
% resto
*/

/* -----------------------------------------------
 11. ATUALIZAÇÃO DE DADOS
----------------------------------------------- */
UPDATE users
SET age = 26
WHERE id = 1;

/* -----------------------------------------------
 12. DELEÇÃO DE DADOS
----------------------------------------------- */
DELETE FROM users WHERE id = 2;

/* -----------------------------------------------
 13. CONSTRAINTS
----------------------------------------------- 
PRIMARY KEY -> identificador único
FOREIGN KEY -> chave estrangeira
NOT NULL    -> não pode ser vazio
UNIQUE      -> não pode repetir valor
CHECK       -> condição (ex.: CHECK (age >= 0))
DEFAULT     -> valor padrão
*/

ALTER TABLE users ADD CONSTRAINT chk_age CHECK (age >= 0);

/* -----------------------------------------------
 14. RELACIONAMENTO ENTRE TABELAS
----------------------------------------------- */
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    product VARCHAR(100),
    amount DECIMAL(10,2),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- INNER JOIN
SELECT u.name, o.product, o.amount
FROM users u
INNER JOIN orders o ON u.id = o.user_id;

-- LEFT JOIN
SELECT u.name, o.product
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;

/* -----------------------------------------------
  FUNÇÕES ÚTEIS
----------------------------------------------- */
SELECT COUNT(*) FROM users;              -- total de registros
SELECT AVG(age) FROM users;              -- média
SELECT MAX(age), MIN(age) FROM users;    -- maior e menor idade
SELECT age, COUNT(*) FROM users GROUP BY age;  -- agrupamento

/* -----------------------------------------------
  VIEWS
----------------------------------------------- */
CREATE VIEW user_emails AS
SELECT name, email FROM users;

SELECT * FROM user_emails;

/* -----------------------------------------------
  STORED PROCEDURE
----------------------------------------------- */
DELIMITER //
CREATE PROCEDURE GetUserById(IN userId INT)
BEGIN
    SELECT * FROM users WHERE id = userId;
END //
DELIMITER ;

CALL GetUserById(1);

/* -----------------------------------------------
  TRIGGER
----------------------------------------------- */
DELIMITER //
CREATE TRIGGER before_user_insert
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    SET NEW.name = UPPER(NEW.name);  -- transforma nome em maiúsculo
END //
DELIMITER ;
