-- 22. Data Types - Principais tipos de dados no SQL Server

-- Exemplos declarativos
DECLARE @inteiro      INT              = 42;
DECLARE @grande       BIGINT           = 9223372036854775807;
DECLARE @decimal      DECIMAL(18,4)    = 123456.7890;
DECLARE @data         DATE             = '2025-12-23';
DECLARE @datahora     DATETIME2(2)     = '2025-12-23 14:35:22.50';
DECLARE @texto_curto  VARCHAR(50)      = 'Texto normal';
DECLARE @texto_unicode NVARCHAR(100)   = N'Texto com çãõẽ í á unicode 😊';
DECLARE @longo_texto  NVARCHAR(MAX)    = REPLICATE(N'A', 5000);
DECLARE @binario      VARBINARY(100)    = 0x0123456789ABCDEF;
DECLARE @booleano     BIT              = 1;
DECLARE @guid         UNIQUEIDENTIFIER = NEWID();

-- Visualização prática
SELECT 
    @inteiro        AS Inteiro,
    @decimal        AS Decimal,
    @datahora       AS DataHora,
    @texto_unicode  AS TextoUnicode,
    @guid           AS GUID;