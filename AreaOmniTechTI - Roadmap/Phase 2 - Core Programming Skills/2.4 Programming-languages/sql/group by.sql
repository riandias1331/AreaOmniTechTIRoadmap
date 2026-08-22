-- GRoup By -> divide o resultado da sua pesquisa em grupos

	--calcular a soma de itens
	--contar o numero de itens do grupo


	SELECT coluna1, funcaoAgregaçao(coluna2)
	FROM nometabela
	GROUP BY coluna1

	-- exemplo de uso
	SELECT nome, COUNT(id)
	FROM pessoas
	GROUP BY nome;  -- agrupa os resultados por nome e conta quantos ids existem para cada nome