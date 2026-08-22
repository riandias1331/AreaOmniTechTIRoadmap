-- ALter Table  -> alterar a estrutura de uma tabela

    --add, remover, ou alterar colunas
    -- set valores padroes para colunas
    --add ou remover restriçoes para uma coluna
    --renomear uma tabela



--ALTER TABLE nomeDaTabela
--acao


create table youtube(
id int primary key,
nome varchar (150) not null unique,
categoria varchar (200) not null,
dataCriaçao datetime not null

)
-- trocar valor
	ALTER TABLE youtube
	ALTER COLUMN categoria varchar (300) not null
--SELECT * FROM youtube






ALTER TABLE youtube
add ativo bit

ALTER Table youtube
drop column ativo

ALTER TABLE youtube
ALTER COLUMN nome varchar (200) not null

ALTER TABLE youtube
ADD CONSTRAINT chk_categoria CHECK (categoria IN ('Musica', 'Esporte', 'Not
icias', 'Entretenimento', 'Educacional'));

ALTER TABLE youtube
DROP CONSTRAINT chk_categoria;

-- renomear coluna
--ALTER TABLE nomeDaTabela  
--RENAME COLUMN nomeColunaAtual TO nomeColunaNovo
--ALTER TABLE nomeDaTabela

---------------------------------------


--exec sp_name 'nometabela.colunaatual', 'nomecoluna', 'coluna'
exec sp_RENAME 'youtube.nome', 'nomeCanal', 'COLUMN'
SELECT * FROM youtube


-- alterar nome tabela
--exec sp_name 'nometabelaatual', 'nomeNovatabela'
exec sp_RENAME 'youtube', 'youtube2'
select * from youtube2