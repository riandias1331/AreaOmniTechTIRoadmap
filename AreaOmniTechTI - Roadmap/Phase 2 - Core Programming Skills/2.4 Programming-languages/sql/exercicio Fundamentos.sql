--Exercicio fundamentos


--1) quantos produtos temos cadastrados no sistema que custam mais de 1500 dolares 

  -- Dicas ->
		--usar tabela production.product
		-- tera que usar Count e Where e mais algum operador que comparaçao	(Count e where)
SELECT count(ListPrice)
FROM Production.Product
WHERE ListPrice > 1500




--2) quantas pessoas temos com o sobrenome que inicia com a letra p?
	--dicas -> 
		--tabela person.person
		-- count, where e like
SELECT Count (lastname)
FROM person.person
WHERE LastName like 'p%'


--3) em quantas cidades unicas estao cadastradas nossos clientes
	--person.address
	--count e distinct
SELECT count(distinct(city))
FROM person.Address


--4) quais sao as cidades unicas cadatradas no sistema
	--dicas ->
		-- tabela person.address
SELECT distinct(city)
FROM person.Address


--5) produtos vermelhos com o preço entre 500 a 1000 dolares

SELECT COUNT(*)
FROM Production.Product
WHERE color = 'red'
AND ListPrice Between 500 and 1000


--6) quantos produtos tem o nome 'road'
SELECT Count(*)
FROM Production.Product
WHERE name like '%road%'

