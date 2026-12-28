-- 101. GETDATE, SYSDATETIME e DATEADD

-- Data e hora atuais
SELECT 
    GETDATE()          AS DataHoraAtual,
    SYSDATETIME()      AS DataHoraAltaPrecisao,
    GETUTCDATE()       AS DataHoraUTC;

-- DATEADD: adicionar/subtrair períodos
SELECT 
    DATEADD(DAY, 30, GETDATE())          AS Daqui30Dias,
    DATEADD(MONTH, -3, GETDATE())        AS TresMesesAtras,
    DATEADD(YEAR, 2, '2025-01-01')       AS DaquiDoisAnos,
    DATEADD(HOUR, 8, GETDATE())          AS DaquiOitoHoras;