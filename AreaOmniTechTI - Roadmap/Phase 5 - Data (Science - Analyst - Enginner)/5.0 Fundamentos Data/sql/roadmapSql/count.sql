SELECT count (title) -- todas as colunas  ou   SELECT count (coluna1)
FROM person.Person


SELECT count (DISTINCT title) -- todas as colunas  ou   SELECT count (coluna1)
FROM person.Person


-- quantos produtos tem na tabela produtos?

SELECT count (*)
FROM production.Product


-- quantos tamanhos?

SELECT COUNT (size)
FROM Production.Product