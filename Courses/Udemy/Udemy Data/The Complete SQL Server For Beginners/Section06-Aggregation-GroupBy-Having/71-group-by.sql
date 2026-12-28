-- 71. GROUP BY - Agrupando resultados

-- Total de vendas por território
SELECT 
    t.Name AS Territorio,
    COUNT(*) AS TotalPedidos,
    SUM(TotalDue) AS ValorTotalVendas
FROM Sales.SalesOrderHeader soh
JOIN Sales.SalesTerritory t ON soh.TerritoryID = t.TerritoryID
GROUP BY t.Name
ORDER BY ValorTotalVendas DESC;

-- Quantidade de produtos por categoria
SELECT 
    pc.Name AS Categoria,
    COUNT(p.ProductID) AS QuantidadeProdutos
FROM Production.Product p
JOIN Production.ProductCategory pc ON p.ProductSubcategoryID = pc.ProductCategoryID
GROUP BY pc.Name;