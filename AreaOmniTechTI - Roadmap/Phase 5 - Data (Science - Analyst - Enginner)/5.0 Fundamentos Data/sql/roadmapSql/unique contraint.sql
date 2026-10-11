-- unique constraint -> ter colunas unicas, porem diferentes dae uma primary key


create table carteiraMotorista(
    id int not null,
    nome varchar(255) not null,
    idade int check (Idade >= 18),
    codigoCNH int not null unique

)

insert into carteiraMotorista (id, nome, idade, codigoCNH) values (1, 'rian', 19, 123456)
insert into carteiraMotorista (id, nome, idade, codigoCNH) values (1, 'rian', 19, 123456)

SELECT * FROM carteiraMotorista