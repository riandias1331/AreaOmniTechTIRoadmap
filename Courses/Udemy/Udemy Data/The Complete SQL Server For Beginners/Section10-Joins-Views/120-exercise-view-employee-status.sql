-- 120. Exercício - Criar View com status dos funcionários

CREATE VIEW vw_EmployeeStatus
AS
SELECT 
    e.BusinessEntityID,
    p.FirstName + ' ' + p.LastName AS NomeCompleto,
    e.JobTitle,
    d.Name AS Departamento,
    CASE 
        WHEN e.VacationHours > 40 THEN 'Muitas férias restantes'
        WHEN e.VacationHours BETWEEN 10 AND 40 THEN 'Férias moderadas'
        ELSE 'Poucas férias restantes'
    END AS StatusFerias,
    CASE 
        WHEN e.SickLeaveHours > 20 THEN 'Muitas licenças médicas'
        ELSE 'Boa saúde'
    END AS StatusSaude
FROM HumanResources.Employee e
INNER JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
INNER JOIN HumanResources.EmployeeDepartmentHistory edh ON e.BusinessEntityID = edh.BusinessEntityID
INNER JOIN HumanResources.Department d ON edh.DepartmentID = d.DepartmentID
WHERE edh.EndDate IS NULL;