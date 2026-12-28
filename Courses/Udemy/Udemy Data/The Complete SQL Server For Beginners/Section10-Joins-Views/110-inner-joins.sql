-- 110. INNER JOIN - Junção básica (apenas registros que existem em ambas as tabelas)

USE AdventureWorks2022;
GO

-- Exemplo básico: Funcionários + Pessoa
SELECT 
    e.BusinessEntityID,
    p.FirstName,
    p.LastName,
    e.JobTitle
FROM HumanResources.Employee e
INNER JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
WHERE e.JobTitle LIKE '%Sales%'
ORDER BY p.LastName;