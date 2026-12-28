-- 72. HAVING - Filtrando grupos (depois do GROUP BY)

-- Territórios com mais de 5.000 pedidos
SELECT 
    t.Name AS Territorio,
    COUNT(*) AS TotalPedidos
FROM Sales.SalesOrderHeader soh
JOIN Sales.SalesTerritory t ON soh.TerritoryID = t.TerritoryID
GROUP BY t.Name
HAVING COUNT(*) > 5000
ORDER BY TotalPedidos DESC;

-- Categorias com valor médio de produto acima de $500
SELECT 
    pc.Name AS Categoria,
    AVG(p.ListPrice) AS PrecoMedio
FROM Production.Product p
JOIN Production.ProductSubcategory psc ON p.ProductSubcategoryID = psc.ProductSubcategoryID
JOIN Production.ProductCategory pc ON psc.ProductCategoryID = pc.ProductCategoryID
GROUP BY pc.Name
HAVING AVG(p.ListPrice) > 500;