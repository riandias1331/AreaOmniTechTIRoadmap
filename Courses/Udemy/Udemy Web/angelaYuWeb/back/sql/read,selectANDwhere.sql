-- Seleciona todas as colunas da tabela 'clientes'
SELECT * FROM clientes;  --nome da tabela

-- Seleciona apenas o nome e o email dos clientes

SELECT nome, email FROM clientes;

-- Seleciona todos os clientes que moram na cidade de 'São Paulo'
SELECT * FROM clientes
WHERE cidade = 'São Paulo';

-- Seleciona nome e idade dos clientes com idade maior que 30 anos
SELECT nome, idade FROM clientes
WHERE idade > 30;