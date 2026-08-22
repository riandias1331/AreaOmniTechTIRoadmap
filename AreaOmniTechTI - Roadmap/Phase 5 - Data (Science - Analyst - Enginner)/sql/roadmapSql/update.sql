-- UPDATE   (nao esque�a do where)
	-- Insert into

--Update NomeTabela
--SET coluna1 = valor1
--	coluna2 = valor2
--Where condicao -- //SEMPRE PASSAR UM WHERE, se nao vai alterar todos os dados do BancoDados


UPDATE aula
SET nome = 'teste'
WHERE id = 3

SELECT * FROM AULA



UPDATE clientes
SET nome = 'Novo Nome', email = 'novoemail@exemplo.com'
WHERE id = 1;

SELECT * FROM clientes;


-- Exemplo de UPDATE com múltiplas condições

UPDATE produtos
SET preco = preco * 1.10
WHERE categoria = 'Eletrônicos' AND estoque > 0;

SELECT * FROM produtos;
