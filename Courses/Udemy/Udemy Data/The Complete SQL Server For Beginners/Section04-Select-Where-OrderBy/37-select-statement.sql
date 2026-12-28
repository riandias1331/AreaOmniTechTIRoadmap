-- 37. Select Statement - Básico

USE AdventureWorks2022;
GO

-- Selecionar tudo
SELECT * FROM Person.Person;

-- Selecionar colunas específicas
SELECT 
    BusinessEntityID,
    FirstName,
    LastName,
    MiddleName
FROM Person.Person;

-- Alias (apelidos)
SELECT 
    FirstName AS Nome,
    LastName  AS Sobrenome
FROM Person.Person;

-- TOP N registros
SELECT TOP 5 
    FirstName, LastName
FROM Person.Person
ORDER BY LastName;