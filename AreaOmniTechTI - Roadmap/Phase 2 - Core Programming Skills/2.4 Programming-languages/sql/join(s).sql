-- Joins


--- inner join = retorna apenas resultados que existem tanto na tabela 'a' como na tabela 'b'
-- inner join -> conectar, juntar... colunas,  

SELECT c.clienteId, c.nome, e.rua, e.cidade
FROM cliente c
inner join endereço e on e,endereço = c.endereço




-- outer join = retorna todos os registros da tabela a, e alem disso os registros
--disponiveis da tabela b quando houver correspondencia, caso contrario retorna null
-- left outer join = retorna todos os registros da tabela a, e alem disso os registros
--disponiveis da tabela b quando houver correspondencia, caso contrario retorna null

SELECT c.clienteId, c.nome, e.rua, e.cidade
FROM cliente c  
LEFT OUTER JOIN endereço e ON e.endereço = c.endereço;


-- right outer join = retorna todos os registros da tabela b, e alem disso os registros
--disponiveis da tabela a quando houver correspondencia, caso contrario retorna null
SELECT c.clienteId, c.nome, e.rua, e.cidade
FROM cliente c  
RIGHT OUTER JOIN endereço e ON e.endereço = c.endereço;


--full outer join = retorna conjunto de todos os registros da tabela a, e alem disso os registros
--disponiveis da tabela b quando 

-- - todos os JOIN s = retorna todos os registros da tabela a, e alem disso os registros
--disponiveis da tabela b quando houver correspondencia, caso contrario retorna null
-- nao houver correspondencia, caso contrario retorna null
SELECT c.clienteId, c.nome, e.rua, e.cidade
FROM cliente c  
FULL OUTER JOIN endereço e ON e.endereço = c.endereço;


-- all joins = retorna todos os registros da tabela a, e alem disso os registros
--disponiveis da tabela b quando houver correspondencia, caso contrario retorna null        

