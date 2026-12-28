-- 46. LIKE e Wildcards

-- %   → qualquer sequência de caracteres (0 ou mais)
-- _   → exatamente um caractere
-- []  → qualquer caractere dentro dos colchetes
-- [^] → nenhum caractere dentro dos colchetes

SELECT FirstName, LastName
FROM Person.Person
WHERE LastName LIKE 'S%';               -- começa com S

WHERE FirstName LIKE '_a%';             -- segundo letra é 'a'

WHERE LastName LIKE '[A-C]%';           -- começa com A, B ou C

WHERE EmailPromotion = 0
  AND FirstName LIKE '[^J]%';           -- não começa com J