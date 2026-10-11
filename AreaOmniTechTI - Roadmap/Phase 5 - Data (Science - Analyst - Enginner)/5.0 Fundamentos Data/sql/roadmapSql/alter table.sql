-- ALter Table  -> alterar a estrutura de uma tabela

    --add, remover, ou alterar colunas
    -- set valores padroes para colunas
    --add ou remover restri�oes para uma coluna
    --renomear uma tabela



--ALTER TABLE nomeDaTabela
--acao


-- Exemplo: Renomeando uma tabela de 'students' para 'users'
    CREATE TABLE users (
        id INT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        email VARCHAR(150) NOT NULL UNIQUE,
        created_at DATETIME NOT NULL DEFAULT GETDATE()
    );

    ALTER TABLE users
    ADD is_active BIT DEFAULT 1;

    ALTER TABLE users
    ALTER COLUMN username VARCHAR(150) NOT NULL;


-- Exemplo: Adicionando uma nova coluna 'last_login' para armazenar a data do último login do usuário
    ALTER TABLE users
    ADD last_login DATETIME NULL; -- permite valores nulos

    -- Exemplo: Removendo a coluna 'email' da tabela users
    ALTER TABLE users
    DROP COLUMN email;

    -- Exemplo: Adicionando uma restrição de chave estrangeira (foreign key)
    -- Supondo que exista uma tabela 'departments' com coluna 'department_id'
    -- ALTER TABLE users
    -- ADD department_id INT,
    -- ADD CONSTRAINT fk_department FOREIGN KEY (department_id) REFERENCES departments(department_id);

    -- Exemplo: Renomeando a tabela 'users' para 'app_users'
    -- EXEC sp_rename 'users', 'app_users';

    -- Exemplo: Alterando o nome de uma coluna (SQL Server)
    -- EXEC sp_rename 'users.username', 'user_name', 'COLUMN';








