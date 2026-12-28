-- 21. Database Tables - Conceitos Básicos

-- Criando uma tabela simples
CREATE TABLE Clientes (
    ClienteId    INT           IDENTITY(1,1) PRIMARY KEY,
    Nome         NVARCHAR(100) NOT NULL,
    Email        VARCHAR(100)  UNIQUE,
    DataCadastro DATE          DEFAULT CAST(GETDATE() AS DATE),
    Ativo        BIT           DEFAULT 1
);

-- Ver estrutura da tabela
EXEC sp_help 'Clientes';

-- Inserindo alguns dados
INSERT INTO Clientes (Nome, Email)
VALUES 
    (N'João Silva', 'joao.silva@email.com'),
    (N'Maria Oliveira', 'maria.o@email.com');

-- Consultando
SELECT * FROM Clientes;