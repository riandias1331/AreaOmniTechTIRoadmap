-- CREATE TABLE

---CREATE TABLE nomeTabela(
	--coluna1 tipo restricaodacoluna,
	--coluna1 tipo ,
	--coluna1 tipo ,
--	....
--);

	--principais tipos de restri�oes

	   --not null - nao permite nulos
		--unique - for�a que todos os valores em uma coluna sejam diferentes
		--primary key - jun�ao de not null e unique
		--foreing key - indentifica unicamente uma linha em outra tabela
		--check - for�a uma condi�ao especifica em uma coluna
		--default - for�a um valor padrao quando nenhum valor � passado

	----------------------------------------------------------------------------------------
		
CREATE TABLE Users (
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    FirstName VARCHAR(255) NOT NULL,
    LastName VARCHAR(255) NOT NULL,
    Email VARCHAR(255) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL, 
    DateCreated DATETIME2 DEFAULT GETDATE(),
    DateModified DATETIME2 
);

INSERT INTO Users (FirstName, LastName, Email, PasswordHash)
VALUES ('Rian', 'Dias', 'rian@email.com', 'galoucura');


SELECT * FROM Users


--
-- 
-- CREATE TABLE clientes (
--     id INT PRIMARY KEY AUTO_INCREMENT, -- id único para cada cliente, aumenta sozinho
--     nome VARCHAR(100),                 -- nome com até 100 caracteres
--     email VARCHAR(100)                 -- email com até 100 caracteres
-- );
-- CREATE TABLE pedidos (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     cliente_id INT,                       -- id do cliente que fez o pedido
--     produto VARCHAR(100),
--     valor DECIMAL(10,2),                  -- número com até 10 dígitos, 2 decimais
--     FOREIGN KEY (cliente_id) REFERENCES clientes(id) -- cria relação entre tabelas
-- );

-- INSERT INTO clientes (nome, email) VALUES ('Rian', 'rian@email.com');
-- INSERT INTO pedidos (cliente_id, produto, valor) VALUES (1, 'Notebook', 3500.00);
-- -- O cliente_id = 1 é o Rian. Isso cria uma ligação lógica entre quem comprou e o que foi comprado.



-- tabela do YOUTUBE in Databases

		create table Canal (
			CanalId int Primary Key,
			Nome VarChar (150) NOT NULL,  -- nao pode ser null = not null
			ContagemInscritos int default 0,
			datacriacao DATETIME NOT NULL
		);

		SELECT * FROM Canal 



		create table Video (
			VideoId INT Primary Key,
			Nome VarChar (150) NOT NULL,
			Vizualizacoes INT DEFAULT 0,
			likes int default 0,
			dislikes int default 0,
			duracao int not null,
			CanalId int foreign key references Canal(CanalId)
		);

		SELECT * FROM Video



