-- 24. DROP TABLE e TRUNCATE TABLE

-- Criando tabela de teste
CREATE TABLE Teste (
    Id    INT         IDENTITY(1,1),
    Valor VARCHAR(50)
);

INSERT INTO Teste (Valor)
VALUES ('Linha 1'), ('Linha 2'), ('Linha 3');

SELECT * FROM Teste;

-- TRUNCATE: apaga apenas os dados (muito rápido)
TRUNCATE TABLE Teste;

-- Após TRUNCATE: tabela existe, mas vazia e IDENTITY resetada
SELECT * FROM Teste;

-- DROP: apaga completamente a tabela (estrutura + dados)
DROP TABLE Teste;

-- Após DROP: tentar usar dá erro
-- SELECT * FROM Teste;  -- Invalid object name 'Teste'