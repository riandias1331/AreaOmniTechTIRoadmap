-- 1-- booleanos = 0, 1 / inicido como nulo

-- 2-- caacteres
--     --tamanho fixo = permite inserir uma quantidade fixa de caracteres
--     (char)-- sempre ocupa todo espaço reservado 10/50

--     --tamanho variado = permite inserir ate uma quantidade que for definida
--     (varchar, nvarchar) --  porem so usa espaço que for preenchido 10/50
     

-- 3-- numeros
--      --numeros exatos ( similar ao int )
--     TINYINT -- nao tem parte valor fracionada // 1,123123,  (nao tem float, apenas int)
--     SMALLINT -- mesma coisa, porem com limite maior
--     INT --mesma coisa, porem com limite maior
--     BIGINT--mesma coisa, porem com limite maior
--     NUMERIC--mesma coisa, porem com limite maior
--     -- DECIMAL

--     --numeros aproximados (float)
--     REAL -- tem precisao aproximada de ate 15 digitos
--     FlOAT -- mesmo conceito do real

-- 4-- temporais

--   DATE -- armazena data no formato ano, mes, dia // aaaa/mm/dd
--   DATETIME -- armazena data e horas no formato aaaa/mm/dd:hh:mm:ss
--   DATETIME2 -- data e horas com adiçao de milisegundos no formato aaaa/mm/dd:hh:mm:sssssss
--   SMALLDATETIME-- data e hora nos respeitando o limite entre '1900-01-01:00:00:00.0000000' to '23:59:59.9999999'
--   TIME-- horas,minutos,segundos e milissegundos respeitando o limite entre '1900-01-01:00:00:00.0000000' to '23:59:59.9999999'
--   Datetimeoffset--permite armazenar info de data e horas incluindo o fuso horario








