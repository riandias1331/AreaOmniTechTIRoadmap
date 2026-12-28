-- 23. Constraints - Restrições

-- Tabela com várias constraints
CREATE TABLE Produtos (
    ProdutoId     INT           IDENTITY(1,1) PRIMARY KEY,
    Codigo        VARCHAR(20)   NOT NULL UNIQUE,
    Nome          NVARCHAR(100) NOT NULL,
    Preco         DECIMAL(12,2) NOT NULL,
    Estoque       INT           NOT NULL DEFAULT 0,
    Ativo         BIT           NOT NULL DEFAULT 1,
    DataCadastro  DATETIME2     NOT NULL DEFAULT SYSUTCDATETIME(),
    
    -- Constraint CHECK
    CONSTRAINT CK_Preco_Positivo CHECK (Preco > 0),
    CONSTRAINT CK_Estoque_Nao_Negativo CHECK (Estoque >= 0)
);

-- Tentativas que falham (descomente uma de cada vez para testar)
-- INSERT INTO Produtos (Codigo, Nome, Preco, Estoque) VALUES ('P001', 'Mouse', -10, 50);     -- Erro CHECK
-- INSERT INTO Produtos (Codigo, Nome, Preco, Estoque) VALUES ('P001', 'Mouse', 89, 50);     -- Erro UNIQUE (se já existir)
-- INSERT INTO Produtos (Codigo, Nome, Preco) VALUES ('P002', 'Teclado', 150);               -- Erro NOT NULL (Estoque)

-- Adicionando constraint depois da criação
ALTER TABLE Produtos
ADD CONSTRAINT CK_Nome_Nao_Vazio CHECK (LEN(Nome) > 0);