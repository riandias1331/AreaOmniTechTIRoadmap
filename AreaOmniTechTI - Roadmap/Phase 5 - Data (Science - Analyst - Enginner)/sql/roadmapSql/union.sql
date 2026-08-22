--Union -> combina dois ou mais resultados de um select em apenas 1 resultado

SELECT [ProductID], [Name], [ProductNumber] 
FROM Production.Product WHERE Name like'%chain%'
UNION
SELECT [ProductID], [Name], [ProductNumber] FROM
Production.Product WHERE Name like '%decal%'
order by name desc


SELECT FirstName, Title
From person.Person
WHERE Title = 'mr.'
Union 
SELECt FirstName,Title
FROM person.Person
WHERE MiddleName = 'A'
