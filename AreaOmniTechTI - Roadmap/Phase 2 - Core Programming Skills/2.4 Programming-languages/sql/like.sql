-- exemplo = encontraruma pessoa no banco de dados que vc sabe o começo do nome, ou o fim

SELECT * 
FROM person.person
WHERE FirstName like 'gabri%'   -- gabriel
WHERE FirstName like '%an'  -- rian, jean, ian
WHERE FirstName like '%andra%'  -- elizandra
WHERE FirstName like 'g%ri%'  -- gabriela, gabriel, gabriela