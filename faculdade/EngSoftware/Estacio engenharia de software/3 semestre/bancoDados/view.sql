-- Imagine que você é um administrador de banco de dados responsável por gerenciar uma loja 
-- on-line e precisa otimizar a consulta frequente que mostra o total de vendas de cada produto 
-- por mês para facilitar o relatório mensal de vendas. Qual comando SQL você usaria para criar uma 
-- visualização capaz de simplificar essa consulta?


CREATE TABLE TTESTE AS
SELECT NOME,
    EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) AS "Idade do Aluno",
    CASE WHEN EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) <=20 THEN '1. até 20 anos'
        WHEN EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) BETWEEN 21 AND 30 THEN '2. 21 a 30 anos'
        WHEN EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) BETWEEN 31 AND 40 THEN '3. 31 a 40 anos'
        WHEN EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) BETWEEN 41 AND 50 THEN '4. 41 a 50 anos'
        WHEN EXTRACT(YEAR FROM AGE(DTNASCIMENTO)) BETWEEN 51 AND 60 THEN '5. 51 a 60 anos'