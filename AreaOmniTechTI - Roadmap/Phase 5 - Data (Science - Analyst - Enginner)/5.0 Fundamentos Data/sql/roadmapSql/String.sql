-- manipulaçao string (concat, len, lower, upper, substring, replace)


SELECT CONCAT (Firstname, ' ', Lastname)  -- concatenaçao
FrOM Person.Person



SELECT UPPER (FirstName), LOWER(FirstName) -- maiusculo e minusculo
FrOM Person.Person

SELECT firstname, LEN(FirstName) -- tamanho string
FROM Person.Person


SELECT firstname, SUBSTRING(firstname,1,3)--extrair pedaço dentro de uma string (syed, sye) // 1,3 = 3 letras
FROM Person.Person

--           antes           depois
--SELECT ProductNumber, REPLACE (ProductNumber, '-', '#')  -- replace = substituir // (substituir - por #)
SELECT ProductNumber, REPLACE (ProductNumber, '-', 'xxxxxx') 
FROM Production.Product