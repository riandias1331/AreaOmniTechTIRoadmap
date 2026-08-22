-- Union -< combina dois ou mais resultados de um select em apenas 1 resultado

SELECT coluna1, cluna2
from tabela
UNION = --remove duplicados
Union all = --junta ate duplicados 
SELECT coluna1, cluna2
from tabela2



----------------


SELECT [ProductID], [Name], [ProductNumber] 
FROM Production.Product WHERE Name like'%chain%'
UNION
SELECT [ProductID], [Name], [ProductNumber] FROM
Production.Product WHERE Name like '%decal%'
order by name desc
