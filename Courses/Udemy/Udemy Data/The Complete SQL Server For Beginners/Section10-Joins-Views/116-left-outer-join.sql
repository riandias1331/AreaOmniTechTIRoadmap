-- 116. LEFT OUTER JOIN - Todos da esquerda + correspondentes da direita

-- Todos os departamentos + funcionários (incluindo departamentos sem funcionários)
SELECT 
    d.DepartmentID,
    d.Name AS Departamento,
    e.BusinessEntityID,
    p.FirstName,
    p.LastName
FROM HumanResources.Department d
LEFT OUTER JOIN HumanResources.EmployeeDepartmentHistory edh 
    ON d.DepartmentID = edh.DepartmentID
LEFT JOIN HumanResources.Employee e ON edh.BusinessEntityID = e.BusinessEntityID
LEFT JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
ORDER BY d.Name;