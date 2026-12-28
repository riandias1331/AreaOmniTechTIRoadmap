-- 67. Aggregate Functions - MIN e MAX

USE AdventureWorks2022;
GO

-- Preço mais baixo e mais alto dos produtos
SELECT 
    MIN(ListPrice) AS PrecoMinimo,
    MAX(ListPrice) AS PrecoMaximo,
    COUNT(*) AS TotalProdutos
FROM Production.Product;

-- Data do primeiro e último pedido
SELECT 
    MIN(OrderDate) AS PrimeiroPedido,
    MAX(OrderDate) AS UltimoPedido
FROM Sales.SalesOrderHeader;