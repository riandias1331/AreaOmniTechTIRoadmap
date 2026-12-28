-- 27. Primary Keys - Chaves Primárias

-- 1. PK com IDENTITY (mais comum)
CREATE TABLE Departamentos (
    DeptId   INT          IDENTITY(1,1) PRIMARY KEY,
    Nome     NVARCHAR(60) NOT NULL
);

-- 2. PK definida separadamente
CREATE TABLE Categorias (
    CategoriaId  INT          NOT NULL,
    Nome         NVARCHAR(80) NOT NULL,
    
    CONSTRAINT PK_Categorias PRIMARY KEY (CategoriaId)
);

-- 3. Chave primária composta (típica em tabelas N:N)
CREATE TABLE PedidoItens (
    PedidoId    INT   NOT NULL,
    ProdutoId   INT   NOT NULL,
    Quantidade  INT   NOT NULL,
    
    CONSTRAINT PK_PedidoItens PRIMARY KEY (PedidoId, ProdutoId)
);

-- Adicionar PK em tabela existente
-- ALTER TABLE MinhaTabela ADD CONSTRAINT PK_MinhaTabela PRIMARY KEY (Id);