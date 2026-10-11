--

SELECT UnitPrice + LineTotal
FROM Sales.SalesOrderDetail

SELECT UnitPrice - LineTotal
FROM Sales.SalesOrderDetail

SELECT UnitPrice / LineTotal
FROM Sales.SalesOrderDetail

SELECT UnitPrice * LineTotal
FROM Sales.SalesOrderDetail


SELECT SUM(LineTotal) -- soma
FROM Sales.SalesOrderDetail

SELECT AVG(LineTotal) -- media
FROM Sales.SalesOrderDetail

SELECT MAX(LineTotal) -- MAXIMO 
FROM Sales.SalesOrderDetail

SELECT MIN(LineTotal) -- MIN
FROM Sales.SalesOrderDetail

SELECT ROUND(LineTotal, 2) linetotal -- arredendar o linetotal
FROM Sales.SalesOrderDetail

SELECT SQRT(LineTotal) -- Raiz quadrada 
FROM Sales.SalesOrderDetail


 