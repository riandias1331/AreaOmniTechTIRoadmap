-- 39. Where Clause - Filtrando dados

-- Operadores: =, >, <, >=, <=, <>, LIKE, IN, BETWEEN, IS NULL

SELECT 
    FirstName, LastName, EmailPromotion
FROM Person.Person
WHERE EmailPromotion = 1;               -- recebe newsletter

SELECT * 
FROM Sales.SalesOrderHeader
WHERE OrderDate >= '2013-01-01'
  AND OrderDate < '2014-01-01';         -- pedidos de 2013

-- Exemplos avançados
SELECT * FROM Person.Person
WHERE FirstName LIKE 'J%'               -- começa com J
  AND LastName IN ('Smith', 'Johnson')
  AND MiddleName IS NOT NULL;