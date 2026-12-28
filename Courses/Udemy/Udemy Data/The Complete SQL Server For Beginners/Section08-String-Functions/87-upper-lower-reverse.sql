-- 87. UPPER, LOWER e REVERSE

USE AdventureWorks2022;
GO

SELECT 
    FirstName,
    UPPER(FirstName)    AS NomeMaiusculo,
    LOWER(FirstName)    AS NomeMinusculo,
    REVERSE(FirstName)  AS NomeInvertido
FROM Person.Person
WHERE BusinessEntityID BETWEEN 1 AND 10;