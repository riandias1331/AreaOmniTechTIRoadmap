-- 129. Stored Procedure com INSERT

CREATE PROCEDURE sp_AdicionarNovoProduto
    @Name NVARCHAR(50),
    @ProductNumber NVARCHAR(25),
    @ListPrice DECIMAL(12,2) = 0.00
AS
BEGIN
    INSERT INTO Production.Product
        (Name, ProductNumber, ListPrice, SellStartDate)
    VALUES 
        (@Name, @ProductNumber, @ListPrice, GETDATE());
    
    -- Retornar o ID inserido
    SELECT SCOPE_IDENTITY() AS NovoProductID;
END;
GO

-- Exemplo
EXEC sp_AdicionarNovoProduto 
    @Name = 'Produto Teste SP',
    @ProductNumber = 'TEST-SP-001',
    @ListPrice = 199.99;