-- 124. Stored Procedures - Conceitos Básicos

USE AdventureWorks2022;
GO

-- Stored Procedure simples (sem parâmetros)
CREATE PROCEDURE sp_ListarTop10Produtos
AS
BEGIN
    SELECT TOP 10
        ProductID,
        Name,
        ListPrice
    FROM Production.Product
    ORDER BY ListPrice DESC;
END;
GO

-- Executando a procedure
EXEC sp_ListarTop10Produtos;
-- ou apenas:
sp_ListarTop10Produtos;