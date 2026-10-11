SELECT *
FROM person.Person
--ORDER BY FirstName asc -- A a Z 
--Order By desc -- Z a A
Order By FirstName asc , LastName desc  -- 1 nome(A,z)  2nome(Z,a)



----

SELECT *
FROM Person.Person
WHERE BusinessEntityID = 2
OR BusinessEntityID = 7
OR BusinessEntityID = 13


---



-- desafio 1 = 10 produtos mais caros  em ordem decrescente

SELECT TOP 10 ProductID
FROM Production.Product
Order By ListPrice desc


--desafio 2 = nome e numero do produto dos produtos que tem productId entre 1~4

SELECT TOP 4 name, Productnumber
FROM production.product
Order BY ProductID asc
