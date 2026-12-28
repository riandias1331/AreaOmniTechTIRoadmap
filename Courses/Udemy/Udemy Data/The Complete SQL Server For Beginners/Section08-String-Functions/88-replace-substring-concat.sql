-- 88. REPLACE, SUBSTRING e CONCAT

-- REPLACE
SELECT 
    EmailAddress,
    REPLACE(EmailAddress, 'adventure-works.com', 'empresa.com') AS EmailAlterado
FROM Person.EmailAddress
WHERE EmailAddress LIKE '%adventure-works.com';

-- SUBSTRING (extrair partes)
SELECT 
    PhoneNumber,
    SUBSTRING(PhoneNumber, 1, 3) AS DDD,
    SUBSTRING(PhoneNumber, 5, 8) AS Numero
FROM Person.PersonPhone;

-- CONCAT (juntar strings)
SELECT 
    CONCAT(FirstName, ' ', LastName) AS NomeCompleto,
    CONCAT_WS(' - ', FirstName, MiddleName, LastName) AS NomeCompletoComSeparador
FROM Person.Person;