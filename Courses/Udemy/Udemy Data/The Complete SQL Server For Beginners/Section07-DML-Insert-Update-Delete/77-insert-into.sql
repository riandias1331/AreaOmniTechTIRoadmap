-- 77. INSERT INTO Statement - Adicionando registros

USE AdventureWorks2022;
GO

-- INSERT básico
INSERT INTO Person.PersonType (TypeID, Name)
VALUES ('XX', 'Test Type');

-- INSERT com colunas específicas
INSERT INTO Production.ProductCategory (Name, rowguid)
VALUES ('Nova Categoria', NEWID());

-- INSERT múltiplos registros
INSERT INTO Sales.SalesReason (Name, ReasonType, rowguid)
VALUES 
    ('Promoção Black Friday', 'Promotion', NEWID()),
    ('Cliente Fiel', 'Customer', NEWID());