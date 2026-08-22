--subquery / subselect

---Uma Subquery (SUBCONSULTA ou SUBSELECT) é uma instrução do tipo SELECT dentro de outra instrução SQL, 
--que efetua consultas que, de outra forma, seriam extremamente complicadas ou 
--impossíveis de serem feitas.



-- monte um relatorio de todos os produtos cadastrados que tem preço venda acima da media


-- 1) opçao sem subquery
--SELECT AVG(ListPrice)
--FROM Production.Product

-- SELECT *
-- FROM Production.Product
-- WHERE listPrice > 438.66


--2)
SELECT *
FROM Production.Product
WHERE ListPrice > (SELECT avg(listPrice) from Production.Product)



-- nome dos meus funcionarios que tem o cargo de design engiiner

SELECT *
FROM Person.Person

SELECT *
FROM HumanResources.Employee
WHERE JobTitle = 'design engiiner'