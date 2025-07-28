-- 1. Criação, exclusão de um banco de dados
-- 2. Tipos de Dados
-- 3. Criação de uma tabela
-- 4. Manipulação de colunas
-- 5. Inserção de dados
-- 6. Busca de dados
-- 7. Buscas condicionais (where)
-- 8. Operadores lógicos
-- 9. Operadores de comparação
-- 10. Operadores matemáticos
-- 11. Atualização de dados
-- 12. Deleção de dados
-- 13. Constraints
-- 14. Relacionamento entre tabelas

-- //////////////////////////////////////////////////////////////////////////

-- f5 = abrir executar // 'console'


-- SELECT = Indica quais colunas ou campos serão selecionados na consulta.
-- SELECT * = Seleciona todas as colunas da tabela.
-- SELECT DISTINCT = Retorna apenas os valores distintos, eliminando duplicatas.

-- FROM = Especifica a tabela da qual os dados serão selecionados.

-- WHERE = Define critérios que os registros precisam atender para serem incluídos nos resultados.
-- BETWEEN = Filtra registros dentro de um intervalo (por exemplo, WHERE idade BETWEEN 18 AND 30).
-- IN = Filtra registros que estão em uma lista de valores especificados (ex.: WHERE nome IN ('João', 'Maria')).
-- LIKE = Usa padrões para buscar registros com correspondência parcial (ex.: WHERE nome LIKE 'J%').

-- GROUP BY = Agrupa resultados com base em uma ou mais colunas.
-- HAVING = Filtra registros agrupados (usado com GROUP BY).

-- ORDER BY = Define a ordem de classificação dos resultados (ascendente ou descendente).
-- TOP = Limita o número de registros retornados (ex.: SELECT TOP 10 * FROM tabela).

-- COUNT = Conta o número de registros em uma coluna (ex.: COUNT(id)).
-- SUM = Calcula a soma de valores de uma coluna numérica.
-- AVG = Calcula a média de valores de uma coluna numérica.

-- INNER JOIN = Junta registros de duas tabelas quando há uma correspondência entre as colunas.
-- LEFT JOIN = Retorna todos os registros da tabela à esquerda e os correspondentes da tabela à direita.
-- RIGHT JOIN = Retorna todos os registros da tabela à direita e os correspondentes da tabela à esquerda.
-- FULL JOIN = Retorna todos os registros quando há uma correspondência em uma das tabelas.

-- QUERY = Termo geral para consultas SQL que envolvem a seleção e manipulação de dados.
