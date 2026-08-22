-- -- Rotina diária para prática de SQL - Programador Júnior
-- -- Objetivo: Praticar comandos essenciais como criação de banco de dados, tabelas e operações CRUD

-- -- 1. Criando um banco de dados
-- CREATE DATABASE IF NOT EXISTS empresa;
-- USE empresa;

-- -- 2. Criando uma tabela (exemplo: tabela de funcionários)
-- CREATE TABLE IF NOT EXISTS funcionarios (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     nome VARCHAR(100) NOT NULL,
--     cargo VARCHAR(50) NOT NULL,
--     salario DECIMAL(10, 2) NOT NULL,
--     data_admissao DATE NOT NULL
-- );

-- -- 3. Operações CRUD
-- -- CREATE: Inserindo novos registros
-- INSERT INTO funcionarios (nome, cargo, salario, data_admissao) 
-- VALUES ('João Silva', 'Desenvolvedor Júnior', 3500.00, '2025-01-15'),
--        ('Maria Oliveira', 'Analista de Sistemas', 4500.00, '2025-03-22');

-- -- READ: Consultando dados
-- -- Selecionar todos os funcionários
-- SELECT * FROM funcionarios;

-- -- Selecionar funcionários com salário acima de 4000
-- SELECT nome, cargo, salario 
-- FROM funcionarios 
-- WHERE salario > 4000.00;

-- -- UPDATE: Atualizando registros
-- UPDATE funcionarios 
-- SET salario = 3800.00 
-- WHERE nome = 'João Silva';

-- -- -- DELETE: Excluindo registros
-- DELETE FROM funcionarios 
-- WHERE nome = 'Maria Oliveira';

-- -- -- DELETE COLUMN: Removendo uma coluna da tabela funcionarios (exemplo: remover a coluna cargo)
-- ALTER TABLE funcionarios DROP COLUMN cargo;

-- -- -- DELETE TABLE: Removendo a tabela funcionarios
-- -- DROP TABLE funcionarios;

-- -- -- DELETE DATABASE: Removendo o banco de dados empresa
-- -- DROP DATABASE empresa;

-- -- 4. Consultas adicionais para prática
-- -- Contar número de funcionários
-- SELECT COUNT(*) AS total_funcionarios 
-- FROM funcionarios;

-- -- Ordenar funcionários por salário (decrescente)
-- SELECT nome, salario 
-- FROM funcionarios 
-- ORDER BY salario DESC;

-- -- 5. Exemplo de relacionamento: Criando tabela de departamentos
-- CREATE TABLE IF NOT EXISTS departamentos (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     nome_departamento VARCHAR(50) NOT NULL
-- );

-- -- Adicionando chave estrangeira à tabela funcionarios
-- ALTER TABLE funcionarios 
-- ADD COLUMN departamento_id INT,
-- ADD CONSTRAINT fk_departamento 
-- FOREIGN KEY (departamento_id) 
-- REFERENCES departamentos(id);

-- -- Inserindo dados na tabela departamentos
-- INSERT INTO departamentos (nome_departamento) 
-- VALUES ('TI'), ('Recursos Humanos');

-- -- 6. Exemplo de JOIN para combinar tabelas
-- SELECT f.nome, f.cargo, d.nome_departamento
-- FROM funcionarios f
-- LEFT JOIN departamentos d ON f.departamento_id = d.id;

-- -- 7. Limpando dados para prática diária
-- -- (Opcional: remover dados para reiniciar a prática)
-- DELETE FROM funcionarios;
-- DELETE FROM departamentos;

-- -- 8. Removendo tabelas e banco (para prática de recriação)
-- -- DROP TABLE funcionarios;
-- -- DROP TABLE departamentos;
-- -- DROP DATABASE empresa;