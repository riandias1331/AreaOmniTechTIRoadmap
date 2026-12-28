-- 81. UPDATE Statement - Atualizando registros

-- Atualização simples
UPDATE Production.Product
SET ListPrice = ListPrice * 1.10
WHERE ProductID = 680;

-- Atualização com condição mais complexa
UPDATE HumanResources.Employee
SET VacationHours = VacationHours + 5
WHERE JobTitle LIKE '%Manager%'
  AND VacationHours < 20;

-- Atualização usando JOIN (muito útil!)
UPDATE p
SET p.ListPrice = p.ListPrice * 1.05
FROM Production.Product p
JOIN Production.ProductSubcategory ps ON p.ProductSubcategoryID = ps.ProductSubcategoryID
WHERE ps.Name = 'Mountain Bikes';