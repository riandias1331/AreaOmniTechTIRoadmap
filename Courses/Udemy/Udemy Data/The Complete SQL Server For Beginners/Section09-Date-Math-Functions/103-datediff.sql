-- 103. DATEDIFF - Diferença entre datas

USE AdventureWorks2022;
GO

-- Idade aproximada dos funcionários (em anos)
SELECT 
    BusinessEntityID,
    BirthDate,
    DATEDIFF(YEAR, BirthDate, GETDATE()) AS IdadeAproximada,
    DATEDIFF(DAY, BirthDate, GETDATE()) / 365.25 AS IdadeMaisPrecisa
FROM HumanResources.Employee;

-- Dias entre pedido e envio
SELECT 
    SalesOrderID,
    OrderDate,
    ShipDate,
    DATEDIFF(DAY, OrderDate, ShipDate) AS DiasParaEnvio
FROM Sales.SalesOrderHeader
WHERE ShipDate IS NOT NULL;