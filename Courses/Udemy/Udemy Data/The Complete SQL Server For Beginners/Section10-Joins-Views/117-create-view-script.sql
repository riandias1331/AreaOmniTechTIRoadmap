-- 117. Create View usando script T-SQL

-- View simples: Informações básicas de funcionários
CREATE VIEW vw_FuncionariosBasicos
AS
SELECT 
    e.BusinessEntityID,
    p.FirstName,
    p.LastName,
    e.JobTitle,
    d.Name AS Departamento
FROM HumanResources.Employee e
INNER JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
INNER JOIN HumanResources.EmployeeDepartmentHistory edh ON e.BusinessEntityID = edh.BusinessEntityID
INNER JOIN HumanResources.Department d ON edh.DepartmentID = d.DepartmentID
WHERE edh.EndDate IS NULL;  -- Apenas departamento atual

-- Como usar a view
SELECT * FROM vw_FuncionariosBasicos
ORDER BY LastName;