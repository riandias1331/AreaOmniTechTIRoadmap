-- chave primaria e estrangeira

--chave primaria = coluna ou grupo de colunas, usada unicamente para indentificar uma linha na tabela


    --constrainsts 



CREATE Table nome_tabela(
    nomecoluna tipodedados primary key
    nomecoluna tipodedados ...
)



-- chave estrange = coluna ou grupo de colunasque indentifica unificamente uma linha em outra tabela
--
CREATE TABLE Pedidos (
    PedidoID INT PRIMARY KEY,
    UsuarioID INT,
    FOREIGN KEY (UsuarioID) REFERENCES Usuarios(ID)
);



--Chave Primária (Primary Key): 
--      É um campo (ou conjunto de campos) que identifica unicamente cada registro em uma tabela.
--      Não pode conter valores nulos e deve ser única para cada registro


--Chave Estrangeira (Foreign Key): 
--      É um campo(ou conjunto de campos )em uma tabela que cria um link entre os dados em 2 tabelas. 
--      Ela aponta para a chave primária de outra tabela, garantindo a integridade referencial entre os dados.