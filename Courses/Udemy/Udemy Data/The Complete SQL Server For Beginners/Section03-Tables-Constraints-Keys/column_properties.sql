/*
    26. Propriedades de Colunas (Column Properties)
    
    Principais propriedades que você define nas colunas:
    - NULL / NOT NULL
    - DEFAULT
    - IDENTITY(seed, increment)
    - COMPUTED (coluna calculada)
    - ROWVERSION / TIMESTAMP (controle de versão)
*/

CREATE TABLE ExemploPropriedades
(
    Id              INT             IDENTITY(1000,5) NOT NULL PRIMARY KEY,  -- começa em 1000, incremento 5
    
    Codigo          VARCHAR(20)     NOT NULL UNIQUE,
    
    Nome            NVARCHAR(120)   NOT NULL,
    
    Ativo           BIT             NOT NULL 
                                    DEFAULT 1,                -- padrão = ativo
    
    DataCriacao     DATETIME2(2)    NOT NULL 
                                    DEFAULT SYSUTCDATETIME(),
    
    SalarioBase     DECIMAL(12,2)   NULL,
    
    SalarioFinal    AS (SalarioBase * 1.15) PERSISTED,       -- coluna calculada (persisted = salva fisicamente)
    
    VersaoControle  ROWVERSION      NOT NULL                  -- útil para controle de concorrência
);

-- Exemplos de uso
INSERT INTO ExemploPropriedades (Codigo, Nome, SalarioBase)
VALUES ('EMP001', 'Mariana Costa', 8500.00);

-- Após insert:
-- Id → 1000 (primeiro)
-- DataCriacao → data/hora atual automática
-- SalarioFinal → 9775.00 (calculado)
-- VersaoControle → valor binário gerado automaticamente