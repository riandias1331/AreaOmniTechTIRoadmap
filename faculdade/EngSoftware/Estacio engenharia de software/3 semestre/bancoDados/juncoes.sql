--  JUNÇAO INTERIOR: INNER JOIN
--  A junção interna é um tipo de junção que retorna apenas os registros que possuem correspondência em ambas as tabelas.

            -- SELECT * 

            -- FROM TABELA1 [INNER] JOIN TABELA2 ON (CONDIÇÃOJUNÇÃO) [USING (COLUNA_DE_JUNÇÃO)]

            -- SELECT * 

            -- FROM TABELA1 [INNER] JOIN TABELA2 ON (CONDIÇÃOJUNÇÃO) [USING (COLUNA_DE_JUNÇÃO)]

        -- Se desejarmos exibir o código e o nome do curso, além do código e o nome do nível,
        -- podemos, então, executar o código a seguir:
            -- SELECT * 

            -- FROM TABELA1 [INNER] JOIN TABELA2 ON (CONDIÇÃOJUNÇÃO) [USING (COLUNA_DE_JUNÇÃO)]


--  JUNÇAO EXTERior: OUTER JOIN
--  A junção externa é um tipo de junção que retorna todos os registros de uma tabela e os registros correspondentes da outra tabela.
-- Se não houver correspondência, os resultados serão NULL.
        --  Junçao esquerda: LEFT JOIN
        --  A junção externa esquerda retorna todos os registros da tabela à esquerda e os registros correspondentes da tabela à direita.
        --     1 SELECT C.CODIGOCURSO, C.NOME,
        --     2 N.CODIGONIVEL, N.DESCRICAO
        --     3 FROM CURSO C LEFT JOIN NIVEL N ON (N.CODIGONIVEL=C.CODIGONIVEL) ;
        
        -- A junçao direita: RIGHT JOIN
        --     1 SELECT C.CODIGOCURSO, C.NOME,
        --     2 N.CODIGONIVEL, N.DESCRICAO
        --     3 FROM CURSO C RIGHT JOIN NIVEL N ON
        --     4 (N.CODIGONIVEL=C.CODIGONIVEL);