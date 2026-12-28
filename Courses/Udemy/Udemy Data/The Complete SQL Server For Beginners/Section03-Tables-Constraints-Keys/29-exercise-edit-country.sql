-- 29. Exercício - Editar coluna Country na tabela Employees

-- Supondo que a tabela Employees já existe

-- 1. Adicionar nova coluna (se não existir)
ALTER TABLE Employees
ADD CountryCode CHAR(3) NULL;  -- BR, USA, etc

-- 2. Ou alterar tipo existente
ALTER TABLE Employees
ALTER COLUMN CountryCode NVARCHAR(60) NULL;

-- 3. Popular a coluna (exemplo)
UPDATE Employees
SET CountryCode = 'BR'
WHERE EmployeeId IN (100, 101, 102);

-- 4. (Opcional) Remover coluna antiga se houver
-- ALTER TABLE Employees DROP COLUMN OldCountryColumn;