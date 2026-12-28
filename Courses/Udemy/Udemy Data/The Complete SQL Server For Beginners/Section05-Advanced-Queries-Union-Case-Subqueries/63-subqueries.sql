-- 63. Subqueries - Consultas aninhadas

-- Exemplo: Produtos mais caros que a média
SELECT Name, ListPrice
FROM Production.Product
WHERE ListPrice > (SELECT AVG(ListPrice) FROM Production.Product)
ORDER BY ListPrice DESC;

-- Subquery na cláusula FROM
SELECT SalesPersonID, TotalSales
FROM (
    SELECT SalesPersonID, SUM(TotalDue) AS TotalSales
    FROM Sales.SalesOrderHeader
    WHERE YEAR(OrderDate) = 2013
    GROUP BY SalesPersonID
) AS Sub
WHERE TotalSales > 1000000;