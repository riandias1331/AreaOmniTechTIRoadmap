Create TABLE Usuarios (
		Id INT IDENTITY(1,1) PRIMARY KEY,
		Nome VARCHAR(100) NOT NULL,
		Email VARCHAR(100) UNIQUE NOT NULL,
		PasswordHash VARCHAR(255) NOT NULL, 
	);
	-- Inserir um registro:
	-- SQL

	INSERT INTO Usuarios (Nome, Email)
	VALUES ('João da Silva', 'joao@email.com');


-- READ 
	-- Selecionar todos os registros:
	-- SQL

	SELECT * FROM Usuarios;
	-- Selecionar registros específicos:
	-- SQL

	SELECT * FROM Usuarios WHERE Id = 1;
	-- Ordenar resultados:
	-- SQL

	SELECT * FROM Usuarios ORDER BY Nome ASC;
	-- Atualizar (Update)
	-- Atualizar um registro:
	-- SQL

UPDATE Usuarios
	SET Nome = 'João Silva'
	WHERE Id = 1;


Delete Deletar 
	-- Deletar um registro:
	-- SQL

	DELETE FROM Usuarios WHERE Id = 1;
	
	
	
-- Exemplo Completo de um CRUD Simples:

			-- Criar a tabela
			CREATE TABLE Produtos (
				Id INT IDENTITY(1,1) PRIMARY KEY,
				Nome VARCHAR(100) NOT NULL,
				Preco DECIMAL(10,2)
			);

			-- Inserir um produto
			INSERT INTO Produtos (Nome, Preco)
			VALUES ('Caderno', 10.99);

			-- Listar todos os produtos
			SELECT * FROM Produtos;

			-- Atualizar o preço de um produto
			UPDATE Produtos
			SET Preco = 15.99
			WHERE Id = 1;

			-- Deletar um produto
			DELETE FROM Produtos WHERE Id = 1;