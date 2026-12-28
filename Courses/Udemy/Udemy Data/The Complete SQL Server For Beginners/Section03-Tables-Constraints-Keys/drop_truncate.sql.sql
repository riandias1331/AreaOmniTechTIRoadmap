/*
    24. DROP TABLE e TRUNCATE TABLE
    
    DROP TABLE    → Apaga completamente a tabela (estrutura + dados)
    TRUNCATE TABLE → Apaga apenas os dados (mantém a estrutura)
                     Muito mais rápido que DELETE
                     Não pode ser usado se houver FK referenciando
*/

-- Criação para teste
CREATE TABLE TesteDrop (
    Id    INT         IDENTITY(1,1),
    Nome  VARCHAR(50)
);

INSERT INTO TesteDrop (Nome) VALUES ('Ana'), ('Bruno'), ('Carla');

-- 1. TRUNCATE (apaga só os dados)
TRUNCATE TABLE TesteDrop;

-- Após truncate: tabela continua existindo, mas vazia
SELECT * FROM TesteDrop;   -- 0 linhas

-- 2. DROP (apaga a tabela inteira)
DROP TABLE TesteDrop;

-- Após DROP: tentar SELECT dá erro
-- SELECT * FROM TesteDrop;   -- Invalid object name 'TesteDrop'

-- Dicas importantes:
-- TRUNCATE não ativa triggers DELETE
-- TRUNCATE não pode ser usado em tabela referenciada por FK
-- TRUNCATE reseta IDENTITY (se existir)
-- DROP precisa de permissão e cuidado (não tem "tem certeza?")