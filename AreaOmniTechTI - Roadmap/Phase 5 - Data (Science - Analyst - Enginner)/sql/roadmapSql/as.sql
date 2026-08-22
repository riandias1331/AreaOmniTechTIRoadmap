
-- as -> renomear colunas, select..

--SELECT TOP ListPrice as "Preço do produto"
--FRom Production.Product


SELECT TOP 10 AVG(ListPrice) as "Preço medio"
FROM Production.Product


-- encontrar nome e sobrenome