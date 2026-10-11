-- having -> e usado junto com group by para filtrar resultados de agrupamento

--basicamente é um where para dados agrupados
--diferença entre having e where = having e depois dos dados forem agrupados e where e antes


-- quais nomes do sistema tem um ocorrencia maior q 10
SELECT FirstName, count(FirstName) as "quantidade"
from person.Person
group by FirstName
having count(firstname) > 10


-- quais produtos no total, esta entre 162k a 500k

SELECT TOP 10 *
FROM sales.SalesOrderDetail

SELECT TOP 10 *
FROM sales.SalesOrderDetail

SELECT productid, SUM(linetotal) as "total"
FROM sales.SalesOrderDetail
GROUP BY ProductID
Having SUM(linetotal)  between 162000 and 500000