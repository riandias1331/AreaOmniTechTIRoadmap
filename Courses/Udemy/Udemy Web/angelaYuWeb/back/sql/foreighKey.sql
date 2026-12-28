-- Example of creating a table with a foreign key
-- Foreign Key (chave estrangeira) é uma restrição utilizada em bancos de dados relacionais para criar um vínculo entre duas tabelas.
-- Ela garante que o valor de uma coluna (ou conjunto de colunas) em uma tabela corresponda a valores existentes em uma coluna de outra tabela,
-- promovendo a integridade referencial dos dados. Por exemplo, ao relacionar uma tabela de pedidos com uma tabela de clientes,
-- a coluna de identificação do cliente nos pedidos seria uma foreign key referenciando a tabela de clientes.

CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE employees (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES departments(id)
);
-- Inserindo dados de exemplo nas tabelas

INSERT INTO departments (id, name) VALUES
(1, 'Recursos Humanos'),
(2, 'TI'),
(3, 'Financeiro');

INSERT INTO employees (id, name, department_id) VALUES
(1, 'João Silva', 1),
(2, 'Maria Souza', 2),
(3, 'Carlos Lima', 3),
(4, 'Ana Paula', 2);
