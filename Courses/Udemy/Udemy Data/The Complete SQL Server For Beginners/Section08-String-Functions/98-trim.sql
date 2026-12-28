-- 98. TRIM, LTRIM, RTRIM - Remover espaços

SELECT 
    '   Texto com espaços   ' AS Original,
    TRIM('   Texto com espaços   ') AS Trim,
    LTRIM('   Texto com espaços   ') AS LTrim,
    RTRIM('   Texto com espaços   ') AS RTrim;