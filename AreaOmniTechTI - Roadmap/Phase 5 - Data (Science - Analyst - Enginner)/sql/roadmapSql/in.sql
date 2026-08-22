--in -> para verificar se um valor corresponde com quualquer valor passado na lista de valore
	--usa juntamente com where

--sem o IN
SELECT *
FROM Person.Person
WHERE BusinessEntityID = 2
OR BusinessEntityID = 7
OR BusinessEntityID = 13



SELECT *
FROM Person.Person
WHERE BusinessEntityID in (2, 7, 13)

---

SELECT *
FROM Person.Person

WHERE BusinessEntityID not in (2, 7, 13)





