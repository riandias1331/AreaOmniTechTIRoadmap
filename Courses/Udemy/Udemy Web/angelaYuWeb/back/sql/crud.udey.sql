-- Create table
-- Criação da tabela de usuários / Create users table
-- Define a estrutura da tabela onde os dados dos usuários serão armazenados.
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT, -- Identificador único para cada usuário / Unique identifier for each user
    
    name VARCHAR(100) NOT NULL,        -- Nome do usuário, obrigatório / User's name, required
    email VARCHAR(100) UNIQUE NOT NULL,-- Email do usuário, obrigatório e único / User's email, required and unique
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Data de criação automática / Creation date, set automatically
);

-- Inserção de um novo usuário / Insert a new user
-- Adiciona um novo registro na tabela de usuários.
INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com');

-- Seleção de todos os usuários / Select all users
-- Recupera todos os registros da tabela de usuários.
SELECT * FROM users;

-- Atualização de dados do usuário / Update user data
-- Modifica o nome do usuário com id igual a 1.
UPDATE users SET name = 'Alice Smith' WHERE id = 1;

-- Exclusão de usuário / Delete user
-- Remove o usuário com id igual a 1 da tabela.
DELETE FROM users WHERE id = 1;


