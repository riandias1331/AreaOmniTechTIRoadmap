-- 16. Database Schema - Esquemas (Schemas)

-- Criar um schema personalizado (organização lógica)
CREATE SCHEMA Vendas;
CREATE SCHEMA RH;
CREATE SCHEMA Estoque;

-- Criar tabela dentro de um schema específico
CREATE TABLE Vendas.Clientes (
    ClienteId INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(100) NOT NULL
);

CREATE TABLE RH.Funcionarios (
    FuncionarioId INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(100) NOT NULL
);

-- Usando schema completo nas consultas
SELECT * FROM Vendas.Clientes;
SELECT * FROM RH.Funcionarios;

-- Schema padrão é 'dbo' (database owner)
CREATE TABLE dbo.Produtos (
    ProdutoId INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(80)
);