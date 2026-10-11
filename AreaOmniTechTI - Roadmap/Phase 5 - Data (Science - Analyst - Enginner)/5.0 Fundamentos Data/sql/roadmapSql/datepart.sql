--dateParty

SELECT SalesOrderID, DATEPART(month, OrderDate) as mês
FROM Sales.SalasOrderHeader



SELECT SalesOrderID, DATEPART(YEAR, OrderDate) as ano
FROM Sales.SalasOrderHeader