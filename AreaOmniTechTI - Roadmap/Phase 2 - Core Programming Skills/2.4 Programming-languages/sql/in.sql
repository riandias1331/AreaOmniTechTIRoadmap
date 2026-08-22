--usamos IN junto com where,

--In -> para verificar se um valor corresponde com quualquer valor passado na lista de valores



valor IN (Valor1, valor2)
valor IN (SELECT valor FROM nomeTabela) --'subselect' / 

-- exeemplo de uso
-- retorna todas as linhas onde BusinessEntityID é 1, 2 ou 3  

SELECT *
FROM Person.Person
WHERE BusinessEntityID IN (1, 2, 3);
-- retorna todas as linhas onde BusinessEntityID é 1, 2 ou 3
 
SELECT *
FROM Person.Person
WHERE BusinessEntityID IN (SELECT BusinessEntityID FROM Person.BusinessEntityAddress WHERE AddressTypeID = 1);
-- retorna todas as linhas onde BusinessEntityID é 1, 2 ou 3



-- exemplo sem o in
SELECT *
FROM Person.Person
WHERE BusinessEntityID = 1 OR BusinessEntityID = 2 OR BusinessEntityID = 3;


