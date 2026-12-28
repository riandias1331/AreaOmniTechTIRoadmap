-- 17. Exercício - Criar Usuário

-- Passo a passo do exercício

-- 1. Criar Login
CREATE LOGIN AlunoTeste 
    WITH PASSWORD = 'Aluno@2025', 
         DEFAULT_DATABASE = MeuPrimeiroBanco;

-- 2. Criar Usuário no banco
USE MeuPrimeiroBanco;
GO

CREATE USER AlunoTeste FOR LOGIN AlunoTeste;

-- 3. Dar permissão apenas de leitura
ALTER ROLE db_datareader ADD MEMBER AlunoTeste;

-- 4. (Opcional) Testar conexão com o novo usuário
-- No SSMS: Connect → Authentication: SQL Server Authentication
-- Login: AlunoTeste
-- Password: Aluno@2025

-- 5. Revogar permissão (se precisar)
-- ALTER ROLE db_datareader DROP MEMBER AlunoTeste;