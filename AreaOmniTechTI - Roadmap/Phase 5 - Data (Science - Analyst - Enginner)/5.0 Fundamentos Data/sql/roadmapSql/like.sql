-- exemplo = encontraruma pessoa no banco de dados que vc sabe o começo do nome, ou o fim

SELECT * 
FROM person.person
--WHERE FirstName like 'gab%'  -- gabriel
WHERE FirstName like '%to'  -- Humberto/ roberto
--WHERE FirstName like '%andra%'  -- elizandra
