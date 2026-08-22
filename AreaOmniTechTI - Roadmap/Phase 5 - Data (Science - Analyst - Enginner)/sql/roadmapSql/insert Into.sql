-- INSERT INTO Users: Especifica que você deseja inserir dados na tabela "Users".
-- FirstName, LastName, Email, PasswordHash: Indica as colunas que você deseja preencher.
-- VALUES ('Lucas', 'Silva', 'lucas@email.com', 'hash_da_senha'): Fornece os valores a serem inseridos em cada coluna, na mesma ordem em que as colunas foram listadas.


CREATE TABLE Users (
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    FirstName VARCHAR(255) NOT NULL,
    LastName VARCHAR(255) NOT NULL,
    Email VARCHAR(255) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL, 
    DateCreated DATETIME2 DEFAULT GETDATE(),
    DateModified DATETIME2 
);

-- INSERT INTO Users (FirstName, LastName, Email, PasswordHash)
-- VALUES ('Rian', 'Dias', 'rian@email.com', 'galoucura');

-- Hash de senha

INSERT INTO Users (FirstName, LastName, Email, PasswordHash)
VALUES ('Rian', 'Dias', 'rian@email.com', HASHBYTES('SHA2_512', 'senha123'));
-- INSERT INTO Users (FirstName, LastName, Email, PasswordHash)
-- VALUES ('Rei', 'dias', 'r@email.com', HASHBYTES('SHA2_512', 'senha123'));


SELECT * FROM Users


-- //
DELETE FROM Users WHERE LastName = 'dias';