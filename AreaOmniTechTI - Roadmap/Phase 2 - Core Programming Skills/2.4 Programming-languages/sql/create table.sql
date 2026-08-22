-- create Table

---CREATE TABLE nomeTabela(
	--coluna1 tipo restricaodacoluna,
	--coluna1 tipo ,
	--coluna1 tipo ,
--	....
--);

--principais tipos de restriçoes
    --not null - nao permite nulos
    --unique - força que todos os valores em uma coluna sejam diferentes
    --primary key - junçao de not null e unique
    --foreing key - indentifica unicamente uma linha em outra tabela
    --check - força uma condiçao especifica em uma coluna
    --default - força um valor padrao quando nenhum valor é passado
    --auto_increment - incrementa automaticamente o valor de uma coluna numerica
    -- default current_timestamp - força a data e hora atual quando nenhum valor é passado
    -- default 

-- users
CREATE TABLE Users (
    UserID INT PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Password VARCHAR(50) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
select * from Users;

-- exemplo de uso
create table Canal (
	CanalId int Primary Key,
	Nome VarChar (150) NOT NULL,
	ContagemInscritos int default 0,
	datacriaçao DATETIME NOT NULL
);

SELECT * FROM Canal 

CREATE TABLE Posts (
    PostID INT PRIMARY KEY,
    UserID INT,
    Title VARCHAR(100) NOT NULL,
    Content TEXT NOT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

