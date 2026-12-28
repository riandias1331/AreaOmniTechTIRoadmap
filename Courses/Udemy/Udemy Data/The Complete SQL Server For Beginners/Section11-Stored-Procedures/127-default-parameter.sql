-- 127. Stored Procedure com parâmetro DEFAULT

CREATE PROCEDURE sp_ListarPedidosRecentes
    @DiasAtras INT = 30   -- valor padrão: últimos 30 dias
AS
BEGIN
    SELECT 
        SalesOrderID,
        OrderDate,
        TotalDue
    FROM Sales.SalesOrderHeader
    WHERE OrderDate >= DATEADD(DAY, -@DiasAtras, GETDATE())
    ORDER BY OrderDate DESC;
END;
GO

-- Execuções
EXEC sp_ListarPedidosRecentes;              -- usa 30 dias (default)
EXEC sp_ListarPedidosRecentes @DiasAtras = 7; -- últimos 7 dias