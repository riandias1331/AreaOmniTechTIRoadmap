-- desafio 1 = 10 produtos mais caros  em ordem decrescente

SELECT TOP 10 ProductID
FROM Production.Product
Order By ListPrice desc


----desafio 2 = nome e numero do produto dos produtos que tem productId entre 1~4

SELECT TOP 4 name, Productnumber
FROM production.product
Order BY ProductID asc
