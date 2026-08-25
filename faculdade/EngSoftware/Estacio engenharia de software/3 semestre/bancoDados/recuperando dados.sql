-- Recuperando os dados com SELECT/FROM/WHERE/ORDER BY

    -- Observe a seguinte estrutura de tabela chamada produtos.


    -- id	nome	preço	quantidade
    -- 1	Camiseta	25.99	100
    -- 2	Calça	39.99	75
    -- 3	Sapato	49.99	50

    select nome from produtos where quantidade >= 50



    -- Recuperando dados com o uso do operador in


            -- O operador [NOT] IN pode ser utilizado em consultas que envolvam comparações usando uma lista de valores.


            -- Consulta 03 + resultado

            -- Para listar o nome dos alunos que que fazem aniversário no segundo semestre, observe o código:
            SELECT NOME, DTNASCIMENTO
    FROM ALUNO
    WHERE EXTRACT (MONTH FROM DTNASCIMENTO) IN (7,8,9,10,11,12);

    -- Para listar o nome dos alunos nascidos entre 1985 e 2005, observe o exemplo:
    SELECT NOME
    FROM ALUNO
    WHERE EXTRACT (YEAR FROM DTNASCIMENTO) BETWEEN 1985 AND 2005;



-- Recuperando dados com o uso dos operadores IN 
SELECT NOME
FROM ALUNO
WHERE EXTRACT (YEAR FROM DTNASCIMENTO) BETWEEN 1985 AND 2005;


-- Recuperando dados com o uso dos operadores BETWEEN
SELECT NOME
FROM ALUNO
WHERE EXTRACT (YEAR FROM DTNASCIMENTO) BETWEEN 1985 AND 2005;


-- Recuperando dados com o uso dos operadores like Para listar o 
-- nome dos alunos que possuem a string COSTA em qualquer parte do nome, veja o código:
SELECT NOME
FROM ALUNO
WHERE NOME LIKE '%COSTA%';