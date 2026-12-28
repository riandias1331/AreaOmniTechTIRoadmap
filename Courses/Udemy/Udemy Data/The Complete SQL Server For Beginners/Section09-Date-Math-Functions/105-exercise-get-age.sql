-- 105. Exercício - Calcular idade exata de cada funcionário

SELECT 
    BusinessEntityID,
    BirthDate,
    DATEDIFF(YEAR, BirthDate, GETDATE()) AS IdadeAproximada,
    
    -- Idade mais precisa (considera se já fez aniversário este ano)
    CASE 
        WHEN DATEADD(YEAR, DATEDIFF(YEAR, BirthDate, GETDATE()), BirthDate) > GETDATE()
        THEN DATEDIFF(YEAR, BirthDate, GETDATE()) - 1
        ELSE DATEDIFF(YEAR, BirthDate, GETDATE())
    END AS IdadeExata
FROM HumanResources.Employee
ORDER BY IdadeExata DESC;