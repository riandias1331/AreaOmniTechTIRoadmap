SELECT * 
FROM production.Product
--WHERE color = 'blue' or color = 'black'
--WHERE ListPrice > 1500 and ListPrice < 5000
--WHERE color <> 'red'




SELECT Name
FROM Production.Product
--Where Weight > 500 and Weight <= 700


-- todos os empregados --casados e solteiros e que sao asalariados
SELECT *
FROM HumanResources.Employee
--WHERE MaritalStatus = 'm' and SalariedFlag = 1


-- achar o nome e o email
SELECT *
FROM Person.Person
WHERE FirstName = 'peter' and LastName = 'krebs'

SELECT * 
FROM person.EmailAddress
WHERE BusinessEntityID = 26