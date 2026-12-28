/*
    23. CONSTRAINTS (Restrições) no SQL Server
    
    Tipos principais de constraints:
    - NOT NULL     → Campo obrigatório
    - UNIQUE       → Valores únicos (pode ter NULLs)
    - PRIMARY KEY  → Combinação de NOT NULL + UNIQUE
    - FOREIGN KEY  → Relacionamento com outra tabela
    - CHECK        → Condição personalizada
    - DEFAULT      → Valor padrão quando não informado
*/

-- Exemplos práticos

-- 1. NOT NULL + DEFAULT
CREATE TABLE Produtos (
    ProdutoId    INT           IDENTITY(1,1),
    Nome         VARCHAR(100)  NOT NULL,
    Preco        DECIMAL(12,2) NOT NULL,
    Ativo        BIT           NOT NULL DEFAULT 1,         -- valor padrão = true/ativo
    DataCadastro DATETIME2     NOT NULL DEFAULT SYSDATETIME()
);

-- 2. UNIQUE
CREATE TABLE EmailsMarketing (
    EmailId      INT          IDENTITY(1,1),
    Email        VARCHAR(150) NOT NULL UNIQUE,
    Nome         VARCHAR(100) NULL
);

-- 3. CHECK
CREATE TABLE Funcionarios (
    FuncionarioId INT          IDENTITY(1,1),
    Nome          VARCHAR(80)  NOT NULL,
    Salario       DECIMAL(12,2) NOT NULL,
    Idade         INT          NULL,
    
    CONSTRAINT CK_Idade_18_anos CHECK (Idade IS NULL OR Idade >= 18),
    CONSTRAINT CK_Salario_positivo CHECK (Salario > 0)
);

-- 4. Tentativa de violação (para teste)
-- INSERT INTO Funcionarios (Nome, Salario, Idade) VALUES ('João', 2500, 16);  -- Erro!

-- 5. Nomeando constraints (boa prática)
CREATE TABLE Pedidos (
    PedidoId     INT           IDENTITY(1,1) PRIMARY KEY,
    ClienteId    INT           NOT NULL,
    ValorTotal   DECIMAL(12,2) NOT NULL,
    
    CONSTRAINT DF_Pedidos_DataPedido DEFAULT SYSDATETIME() FOR DataPedido,
    CONSTRAINT CK_Pedidos_ValorMinimo CHECK (ValorTotal >= 10.00)
);

-- Dica: constraints podem ser criadas na criação da tabela ou depois com ALTER TABLE   ALTER TABLE Produtos