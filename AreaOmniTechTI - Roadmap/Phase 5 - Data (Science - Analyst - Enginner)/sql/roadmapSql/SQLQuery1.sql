-- Funçoes de agragaçao = agregam dados de uma tabela em 1 resultado so

--Funçoes de agragaçao = agregam dados de uma tabela em 1 resultado so


SELECT TOP 10  sum(linetotal) as "soma"
FROM sales.SalesOrderDetail


SELECT TOP 10  min(linetotal) as "min"
FROM sales.SalesOrderDetail


SELECT TOP 10  max(linetotal) as "max"
FROM sales.SalesOrderDetail




SELECT TOP 10  avg(linetotal) as "avg"
FROM sales.SalesOrderDetail
