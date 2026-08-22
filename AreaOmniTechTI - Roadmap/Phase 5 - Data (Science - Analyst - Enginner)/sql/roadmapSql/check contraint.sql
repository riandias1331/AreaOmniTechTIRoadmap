-- check contraint -> 
--criar restriçoes de valores que podem ser inseridos em uma coluna de uma coluna de uma tabela...
--quando voce esta criando uma tabela nova 


create table carteiraMotorista(
    id int not null,
    nome varchar(255) not null,
     idade int check (Idade >= 18)

)

SELECT * FROM carteiraMotorista

insert into carteiraMotorista (id, nome, idade) values (1, 'rafael', 21)