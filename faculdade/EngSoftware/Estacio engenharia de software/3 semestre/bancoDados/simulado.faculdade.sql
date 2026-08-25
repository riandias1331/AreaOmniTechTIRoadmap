-- Qual ação o SGBD realizará se você tentar excluir uma linha de uma tabela que possui uma chave estrangeira referenciando-a?
-- Resposta: O SGBD gerará um erro e não permitirá a exclusão.

-- Qual expressão SQL adiciona uma coluna Email do tipo VARCHAR(80) na tabela PROFESSOR?
ALTER TABLE PROFESSOR ADD COLUMN Email VARCHAR(80);

-- Como inserir um novo registro na tabela "Area"?
INSERT INTO Area (arecod, aredes) VALUES (100, 'Técnico'), (200, 'TI');

-- Qual comando é usado para adicionar uma nova coluna a uma tabela existente no PostgreSQL?
ALTER TABLE tabela ADD COLUMN nova_coluna tipo_de_dado;

-- Qual código retorna o código e a descrição dos medicamentos, além de uma coluna representativa do produto entre a quantidade e o preço unitário?
SELECT CODIGO, DESCRICAO, QUANTIDADE * PRECOUNITARIO AS TOTAL FROM MEDICAMENTO;

-- Qual função de agregação é apropriada para contar o número de funcionários por sexo?
SELECT SEXO, COUNT(*) FROM FUNCIONARIO GROUP BY SEXO;

-- O que o comando SELECT * FROM TABELA faz?
SELECT * FROM TABELA;

-- Qual é o resultado de uma junção à esquerda (LEFT JOIN)?
SELECT * FROM TABELA_ESQUERDA LEFT JOIN TABELA_DIREITA ON TABELA_ESQUERDA.chave = TABELA_DIREITA.chave;

-- Para obter todas as linhas da tabela B, qual tipo de JOIN deve ser utilizado?
SELECT * FROM TABELA_A RIGHT JOIN TABELA_B ON TABELA_A.chave = TABELA_B.chave;

-- Qual a diferença entre os operadores INTERSECT e EXCEPT?
SELECT coluna FROM tabela1 INTERSECT SELECT coluna FROM tabela2;
SELECT coluna FROM tabela1 EXCEPT SELECT coluna FROM tabela2;
-- INTERSECT retorna apenas as linhas presentes em ambas as consultas.
-- EXCEPT retorna as linhas presentes na primeira consulta, mas não na segunda.

-- Qual é a função do comando GROUP BY?
-- O comando GROUP BY é usado para agrupar linhas que têm os mesmos valores em colunas especificadas em uma única linha de resumo.
-- Ele é frequentemente usado com funções de agregação como COUNT, SUM, AVG, etc.
-- Exemplo:
SELECT coluna1, COUNT(*) FROM tabela GROUP BY coluna1;