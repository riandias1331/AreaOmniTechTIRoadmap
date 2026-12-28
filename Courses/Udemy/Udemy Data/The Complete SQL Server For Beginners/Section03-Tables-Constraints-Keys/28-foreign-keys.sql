-- 28. Foreign Keys - Chaves Estrangeiras

-- Tabela pai
CREATE TABLE Paises (
    PaisId   CHAR(3)       PRIMARY KEY,       -- BR, USA, ARG, etc
    Nome     NVARCHAR(60)  NOT NULL
);

-- Tabela filha com FK
CREATE TABLE Cidades (
    CidadeId   INT          IDENTITY(1,1) PRIMARY KEY,
    Nome       NVARCHAR(80)  NOT NULL,
    PaisId     CHAR(3)       NOT NULL,
    
    CONSTRAINT FK_Cidades_Paises 
        FOREIGN KEY (PaisId) REFERENCES Paises(PaisId)
);

-- Opções avançadas de comportamento
ALTER TABLE Cidades
ADD CONSTRAINT FK_Cidades_Paises_Cascade
    FOREIGN KEY (PaisId) REFERENCES Paises(PaisId)
    ON DELETE CASCADE           -- Deletar país → deleta cidades
    ON UPDATE CASCADE;          -- Alterar código do país → atualiza cidades

-- Outras opções comuns:
-- ON DELETE SET NULL
-- ON DELETE NO ACTION (padrão - impede exclusão se houver filhos)