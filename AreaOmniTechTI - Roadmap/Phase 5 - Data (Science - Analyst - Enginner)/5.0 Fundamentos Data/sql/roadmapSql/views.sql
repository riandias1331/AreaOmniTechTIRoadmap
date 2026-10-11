-- views -> 
    --tabelas criadas para consulta onde voce usa outras tabelas como base
    -- para criar uma nova tabela de pesquisa com apenas dados especificos que voce precisa criar 
    -- de uma tabela



create view [Pessoas, Simplificado] as
SELECT FirstName, middlename, lastname
FROM Person.Person
WHERE Title = 'ms.'



SELECT * FROM [Pessoas Simplificado]