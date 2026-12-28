-- postgresql://<username>:<password>@<host>:<port>/<database>


-- -- Template de Conexão PostgreSQL
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT),




    -- -- Connection String Montada (exemplo ilustrativo, aplicações reais montam isso na aplicação backend)
    -- -- postgresql://<username>:<password>@<host>:<port>/<database>


    -- -- Connection String de exemplo:
    -- -- postgresql://postgres:minhaSenhaSegura@localhost:5432/meu_banco_teste


----.env

        DB_USER=postgres
        DB_PASSWORD=galoucura
        DB_HOST=localhost
        DB_PORT=5432
        DB_NAME=Dipresh-express-crud
        PORT=3333

