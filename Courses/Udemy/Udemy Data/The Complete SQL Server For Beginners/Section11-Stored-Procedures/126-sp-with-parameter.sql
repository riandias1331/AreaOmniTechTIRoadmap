-- 126. Stored Procedure com um parâmetro

CREATE PROCEDURE sp_BuscarFuncionariosPorCargo
    @JobTitle NVARCHAR(50)
AS
BEGIN
    SELECT 
        e.BusinessEntityID,
        p.FirstName,
        p.LastName,
        e.JobTitle
    FROM HumanResources.Employee e
    INNER JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
    WHERE e.JobTitle = @JobTitle
    ORDER BY p.LastName;
END;
GO

-- Exemplos de execução
EXEC sp_BuscarFuncionariosPorCargo @JobTitle = 'Sales Representative';
EXEC sp_BuscarFuncionariosPorCargo 'Production Technician - WC10';