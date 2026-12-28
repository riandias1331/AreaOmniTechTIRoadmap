-- 112. Multiple Inner Joins - Vários joins na mesma consulta

SELECT 
    soh.SalesOrderID,
    soh.OrderDate,
    c.FirstName + ' ' + c.LastName AS Cliente,
    p.Name AS Produto,
    sod.OrderQty,
    sod.UnitPrice
FROM Sales.SalesOrderHeader soh
INNER JOIN Sales.Customer c ON soh.CustomerID = c.CustomerID
INNER JOIN Sales.SalesOrderDetail sod ON soh.SalesOrderID = sod.SalesOrderID
INNER JOIN Production.Product p ON sod.ProductID = p.ProductID
WHERE YEAR(soh.OrderDate) = 2013
ORDER BY soh.OrderDate;