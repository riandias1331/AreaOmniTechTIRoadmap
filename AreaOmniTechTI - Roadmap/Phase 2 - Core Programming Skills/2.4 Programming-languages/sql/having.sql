-- having e usado junto com group by para filtrar resultados de agrupamento

--basicamente é um where para dados agrupados
--diferença entre having e where = having e depois dos dados forem agrupados e where e antes


SELECT coluna1, funcaoAgregacao(coluna2)
FROM nomeTabela
group by coluna1
having condiçao

-- quais nomes do sistema tem um ocorrencia maior q 10