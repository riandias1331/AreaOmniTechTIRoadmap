-- 26. Column Properties - Propriedades de colunas

CREATE TABLE ExemploPropriedades (
    Id               INT             IDENTITY(1000, 10) NOT NULL PRIMARY KEY,
    Codigo           VARCHAR(15)     NOT NULL UNIQUE,
    Nome             NVARCHAR(120)   NOT NULL,
    Ativo            BIT             NOT NULL DEFAULT 1,
    DataCriacao      DATETIME2(0)    NOT NULL DEFAULT SYSUTCDATETIME(),
    SalarioBase      DECIMAL(12,2)   NULL,
    SalarioComBonus  AS (SalarioBase * 1.12) PERSISTED,   -- Coluna calculada
    Versao           ROWVERSION      NOT NULL             -- Controle de concorrência
);

-- Inserindo
INSERT INTO ExemploPropriedades (Codigo, Nome, SalarioBase)
VALUES ('EMP001', N'Ana Costa', 8500.00);

-- Resultado: IDENTITY, DEFAULT, computed column e ROWVERSION são gerados automaticamente
SELECT * FROM ExemploPropriedades;