--GRoup By -> divide o resultado da sua pesquisa em grupos


SELECT * 
FROM sales.SalesOrderDetail

SELECT specialOfferID, sum(unitPrice) as 'soma'
FROM sales.SalesOrderDetail
Group By SpecialOfferID


SELECt SpecialOfferID, UnitPrice
FROM sales.salesOrderDetail
Group By SpecialOfferID


--quantos cada produto vendeu ate hoje

SELECT * FROM sales.SalesOrderDetail

