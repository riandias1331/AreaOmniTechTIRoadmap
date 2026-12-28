-- 18. AdventureWorks Database - Instalação e Notas

/*
    AdventureWorks é o banco de exemplo oficial da Microsoft
    Recomendado para aprendizado de consultas reais

    Como instalar (SQL Server 2016+):
    1. Baixe o backup do AdventureWorks:
       https://github.com/Microsoft/sql-server-samples/releases
       (escolha AdventureWorks2022.bak ou versão mais recente)

    2. Restore via SSMS:
       - Right-click Databases → Restore Database...
       - Device → Add → selecione o .bak
       - OK

    3. Ou via script T-SQL:
*/

RESTORE DATABASE AdventureWorks2022
    FROM DISK = 'C:\Backups\AdventureWorks2022.bak'
    WITH MOVE 'AdventureWorks2022_Data' TO 'C:\SQLData\AdventureWorks2022.mdf',
         MOVE 'AdventureWorks2022_Log'  TO 'C:\SQLData\AdventureWorks2022.ldf',
         REPLACE;
GO

-- Verificar após restore
USE AdventureWorks2022;
SELECT TOP 10 * FROM Sales.Customer;