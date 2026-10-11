-- not null contraint ->

--inserir dados em uma tabela sem preencher a coluna marcada como not null




create table carteiraMotorista(
    id int not null,
    nome varchar(255) not null,
     idade int check (Idade >= 18)

)

SELECT * FROM carteiraMotorista

insert into carteiraMotorista (id, nome, idade) values (1,'rian',19)