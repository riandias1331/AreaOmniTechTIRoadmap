-- 41. Order By - Ordenação

SELECT TOP 10
    FirstName, LastName
FROM Person.Person
ORDER BY LastName ASC;                  -- A → Z

-- Vários critérios
SELECT TOP 20
    SalesOrderID, OrderDate, TotalDue
FROM Sales.SalesOrderHeader
ORDER BY TotalDue DESC, OrderDate ASC;  -- mais caro primeiro, depois por data

-- Por número da coluna (menos recomendado)
SELECT FirstName, LastName
FROM Person.Person
ORDER BY 2 DESC;                        -- ordena por LastName descendente