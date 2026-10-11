-- Server: Server1
-- host/name; 127.0.0.1
-- databse: Database1
-- Rian
-- galoucura
-- port: 5432
-- role:
-- Service:

-- postgresql://<username>:<password>@<host>:<port>/<database>



-- -- Template de Conexão PostgreSQL

    -- -- Parâmetros da Conexão
    -- SET my_app.username = '<seu_usuario>';
    -- SET my_app.password = '<sua_senha>';
    -- SET my_app.host = '<endereco_do_servidor>';        -- Exemplo: localhost ou IP
    -- SET my_app.port = '<porta>';                       -- Padrão: 5432
    -- SET my_app.database = '<nome_do_banco>';

    -- -- Connection String Montada (exemplo ilustrativo, aplicações reais montam isso na aplicação backend)
    -- -- postgresql://<username>:<password>@<host>:<port>/<database>


-- -- Exemplo de Conexão com Variáveis
    -- Exemplo de Conexão Local
    -- SET my_app.username = 'postgres';
    -- SET my_app.password = 'minhaSenhaSegura';
    -- SET my_app.host = 'localhost';
    -- SET my_app.port = '5432';
    -- SET my_app.database = 'meu_banco_teste';

    -- -- Connection String de exemplo:
    -- -- postgresql://postgres:minhaSenhaSegura@localhost:5432/meu_banco_teste


----.env
-- Exemplo de Variáveis de AmbientePGUSER=postgres
    -- PGPASSWORD=minhaSenhaSegura
    -- PGHOST=localhost
    -- PGPORT=5432
    -- PGDATABASE=meu_banco_teste
