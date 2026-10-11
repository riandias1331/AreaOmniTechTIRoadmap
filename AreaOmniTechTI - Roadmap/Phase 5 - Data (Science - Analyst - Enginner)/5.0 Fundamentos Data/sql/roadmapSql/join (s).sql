-- inner join -> conectar, juntar... tabelas,  

-- businessEntityId, nome, sobrenome e email

SELECT p.businessEntityID, p.FirstName, p.LastName, pe.EmailAddress
FROM Person.Person as P
Inner Join Person.EmailAddress pe on p.BusinessEntityId = pe.BusinessEntityID

  -- quero descobrir quais pessoas tem um cartao de credito registrado

SELECT *
FROM Person.person PP
LEFT JOIN Sales.PersonCreditCard PC 
--INNER JOIN Sales.PersonCreditCard PC 
ON PP.BusinessEntityID = PC.BusinessEntityID
--INNER JOIN : 19118 linhas // risco = excluir linhas
--Left join : 19972 linhas // llll





-- self join -. compare dentro d mesma tabela
-- quero todos os clientes que moram na mesma regiao

