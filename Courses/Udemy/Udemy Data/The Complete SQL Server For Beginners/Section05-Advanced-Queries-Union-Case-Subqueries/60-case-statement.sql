-- 60. CASE Statement - Condicionais

SELECT 
    ProductID,
    Name,
    ListPrice,
    CASE 
        WHEN ListPrice = 0 THEN 'Gratuito'
        WHEN ListPrice < 50 THEN 'Barato'
        WHEN ListPrice BETWEEN 50 AND 200 THEN 'Médio'
        ELSE 'Caro'
    END AS CategoriaPreco
FROM Production.Product
ORDER BY ListPrice DESC;