-- 93. Exercício - Extrair username do email (antes do @)

SELECT 
    EmailAddress,
    LEFT(EmailAddress, CHARINDEX('@', EmailAddress) - 1) AS Username,
    SUBSTRING(EmailAddress, 1, CHARINDEX('@', EmailAddress) - 1) AS UsernameAlternativo
FROM Person.EmailAddress
WHERE CHARINDEX('@', EmailAddress) > 0;