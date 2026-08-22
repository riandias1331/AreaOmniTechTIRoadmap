--usado para encontrar valor entre minimo e maximo

valor between minimo and maximo


igual a valor >= minimo and valor <= maximo




--listar produtos entre 1000 e 1500
SELECT *
FROM Production.Product
WHERE ListPrice between 1000 and 1500;


-- 
SELECT * 
FROM HumanResources.Employee
WHERE HireDate between '2009/01/01' and '2010/01/01'
order by H