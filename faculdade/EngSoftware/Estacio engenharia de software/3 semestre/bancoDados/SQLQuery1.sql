-- Criar tabela

CREATE TABLE DEPARTAMENTO (
    ID NUMERIC(7) PRIMARY KEY,
    NOME VARCHAR(40) NOT NULL
);

--inserir
INSERT INTO DEPARTAMENTO (ID, NOME) VALUES (1, 'Vendas');

-- Ver
SELECT * FROM DEPARTAMENTO

-- alterar dados

UPDATE DEPARTAMENTO SET ID + 100

-- deletar dados
DELETE DEPARTAMENTO

-- voltar delete sem where 


-- alterar tabela: ALTER TABLE <NOMETABELA> ADD <COLUNA><TIPODEDADOS> ;
