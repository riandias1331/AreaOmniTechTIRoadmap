--datePart

SELECT SalesOrderID, DATEPART(month, OrderDate) as mês // function(tipo, coluna)
FROM Sales.SalasOrderHeader




--DATEPART(year, OrderDate)
--DATEPART(day, OrderDate)
--DATEPART(week, OrderDate)
--DATEPART(quarter, OrderDate)
--.....
