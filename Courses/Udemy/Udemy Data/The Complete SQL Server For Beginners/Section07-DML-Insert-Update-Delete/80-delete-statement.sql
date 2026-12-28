-- 80. DELETE Statement - Removendo registros

-- Delete simples
DELETE FROM Person.PersonType
WHERE TypeID = 'XX';

-- Delete com condição
DELETE FROM Sales.SalesReason
WHERE Name = 'Promoção Black Friday';

-- Cuidado: DELETE sem WHERE apaga tudo!
-- DELETE FROM MinhaTabela;  -- → apaga todos os registros!