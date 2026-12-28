-- 106. ROUND, CEILING, FLOOR

SELECT 
    123.4567 AS ValorOriginal,
    ROUND(123.4567, 2)    AS Arredondado2Casas,
    ROUND(123.4567, 0)    AS ArredondadoInteiro,
    CEILING(123.4567)     AS Teto,
    FLOOR(123.4567)       AS Piso,
    ROUND(123.5678, 0)    AS Arredondado5678;