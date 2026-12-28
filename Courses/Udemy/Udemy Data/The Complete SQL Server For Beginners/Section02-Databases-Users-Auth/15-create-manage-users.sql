-- 15. Create and Manage Users

-- 1. Criar um login no nível do servidor
CREATE LOGIN UsuarioCurso 
    WITH PASSWORD = 'SenhaForte123!', 
         DEFAULT_DATABASE = MeuPrimeiroBanco,
         CHECK_EXPIRATION = OFF, 
         CHECK_POLICY = OFF;

-- 2. Criar usuário no banco de dados específico
USE MeuPrimeiroBanco;
GO

CREATE USER UsuarioCurso FOR LOGIN UsuarioCurso;

-- 3. Dar permissões básicas
ALTER ROLE db_datareader ADD MEMBER UsuarioCurso;   -- leitura
ALTER ROLE db_datawriter ADD MEMBER UsuarioCurso;   -- escrita

-- Ou permissão total (cuidado!)
-- ALTER ROLE db_owner ADD MEMBER UsuarioCurso;

-- 4. Remover permissões / usuário / login (se necessário)
-- DROP USER UsuarioCurso;
-- DROP LOGIN UsuarioCurso;