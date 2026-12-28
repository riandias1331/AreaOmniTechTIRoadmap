-- 57. UNION Operator - Combinando resultados

USE AdventureWorks2022;
GO

-- Exemplo básico: funcionários + contatos que começam com 'A'
SELECT FirstName, LastName, 'Employee' AS Tipo
FROM HumanResources.Employee e
JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
WHERE FirstName LIKE 'A%'

UNION

SELECT FirstName, LastName, 'Contact' AS Tipo
FROM Person.Person
WHERE FirstName LIKE 'A%'

ORDER BY LastName;