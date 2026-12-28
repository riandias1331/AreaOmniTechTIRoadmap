-- 14. Create Your First Database

-- Criando um banco de dados novo
CREATE DATABASE MeuPrimeiroBanco;

-- Alternativa com opções mais completas
CREATE DATABASE CursoSQL
    CONTAINMENT = NONE
    ON PRIMARY 
    ( NAME = CursoSQL_Data, 
      FILENAME = 'C:\SQLData\CursoSQL.mdf', 
      SIZE = 100MB, 
      MAXSIZE = UNLIMITED, 
      FILEGROWTH = 10MB )
    LOG ON 
    ( NAME = CursoSQL_Log, 
      FILENAME = 'C:\SQLData\CursoSQL.ldf', 
      SIZE = 50MB, 
      MAXSIZE = UNLIMITED, 
      FILEGROWTH = 10MB );

-- Usando o banco criado
USE MeuPrimeiroBanco;
GO

-- Verificando bancos existentes
SELECT name, create_date 
FROM sys.databases 
ORDER BY create_date DESC;