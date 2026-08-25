-- Criação de um banco de dados
CREATE DATABASE MeuBancoDeDados;
GO

-- Usar o banco de dados criado
USE MeuBancoDeDados;
GO

-- Criação de uma tabela
CREATE TABLE Clientes (
    ClienteID INT PRIMARY KEY IDENTITY(1,1), -- Coluna de ID auto-incrementada
    Nome NVARCHAR(100) NOT NULL,            -- Coluna para o nome do cliente
    Email NVARCHAR(100) UNIQUE,             -- Coluna para o email, com valor único
    DataCadastro DATETIME DEFAULT GETDATE() -- Coluna para a data de cadastro, com valor padrão
);
GO

--
CREATE TABLE Usuarios (
    UsuarioID INT PRIMARY KEY IDENTITY(1,1), -- ID único
    Nome NVARCHAR(100) NOT NULL,             -- Nome do usuário (Unicode, tamanho variável)
    Email VARCHAR(100) UNIQUE,               -- Email (não Unicode, tamanho variável)
    Senha CHAR(60) NOT NULL,                 -- Senha hash (tamanho fixo, ex: bcrypt)
    Pais CHAR(2) DEFAULT 'BR',               -- Código do país (tamanho fixo)
    Biografia NVARCHAR(MAX)                  -- Biografia longa (Unicode, tamanho variável)
);

-- Inserção de dados na tabela (CREATE)
INSERT INTO Clientes (Nome, Email)
VALUES ('João Silva', 'joao.silva@example.com');

INSERT INTO Clientes (Nome, Email)
VALUES ('Maria Oliveira', 'maria.oliveira@example.com');
GO

-- Seleção de dados (READ)
SELECT * FROM Clientes; -- Seleciona todos os dados da tabela Clientes

SELECT ClienteID, Nome FROM Clientes WHERE ClienteID = 1; -- Seleciona apenas o cliente com ID 1
GO

-- Atualização de dados (UPDATE)
UPDATE Clientes
SET Email = 'joao.novoemail@example.com'
WHERE ClienteID = 1; -- Atualiza o email do cliente com ID 1
GO

-- Exclusão de dados (DELETE)
DELETE FROM Clientes
WHERE ClienteID = 2; -- Exclui o cliente com ID 2
GO

-- Exemplo de uma consulta mais complexa com JOIN
-- Suponha que temos outra tabela chamada Pedidos
CREATE TABLE Pedidos (
    PedidoID INT PRIMARY KEY IDENTITY(1,1),
    ClienteID INT FOREIGN KEY REFERENCES Clientes(ClienteID), -- Chave estrangeira para a tabela Clientes
    DataPedido DATETIME DEFAULT GETDATE(),
    Valor DECIMAL(10, 2) NOT NULL
);
GO

-- Inserindo alguns pedidos
INSERT INTO Pedidos (ClienteID, Valor)
VALUES (1, 100.00);

INSERT INTO Pedidos (ClienteID, Valor)
VALUES (1, 200.00);

-- Consulta com JOIN para obter os pedidos de um cliente específico
SELECT c.Nome, p.PedidoID, p.DataPedido, p.Valor
FROM Clientes c
JOIN Pedidos p ON c.ClienteID = p.ClienteID
WHERE c.ClienteID = 1;
GO

-- Exemplo de exclusão de uma tabela
DROP TABLE Pedidos;
GO

-- Exemplo de exclusão de um banco de dados
-- CUIDADO: Este comando remove o banco de dados e todos os seus dados permanentemente
DROP DATABASE MeuBancoDeDados;
GO