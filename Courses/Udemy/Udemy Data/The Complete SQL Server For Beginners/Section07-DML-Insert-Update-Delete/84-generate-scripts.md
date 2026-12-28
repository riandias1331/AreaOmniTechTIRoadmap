-- 84. Generate Scripts - Gerando scripts do banco (via T-SQL ou SSMS)

-- Exemplo básico de script gerado manualmente
-- (No SSMS: Right-click database → Tasks → Generate Scripts...)

-- Script de exemplo para uma tabela
SELECT 'CREATE TABLE ' + OBJECT_NAME(object_id) + ' ...' AS Script
FROM sys.tables
WHERE name = 'Employees';