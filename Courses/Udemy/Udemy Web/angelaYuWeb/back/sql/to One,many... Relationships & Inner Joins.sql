-- Example: One to One Relationship
        -- Each user has one profile, and each profile belongs to one user

        CREATE TABLE users (
            id INT PRIMARY KEY,
            username VARCHAR(50) NOT NULL
        );

        CREATE TABLE profiles (
            id INT PRIMARY KEY,
            user_id INT UNIQUE,
            bio TEXT,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        -- Example: One to Many Relationship
        -- One author can write many books, but each book has one author

        CREATE TABLE authors (
            id INT PRIMARY KEY,
            name VARCHAR(100) NOT NULL
        );

        CREATE TABLE books (
            id INT PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            author_id INT,
            FOREIGN KEY (author_id) REFERENCES authors(id)
        );

        -- Example: Many to One Relationship
        -- (Same as above, from the perspective of books to authors)

        -- Example: Many to Many Relationship
        -- Students can enroll in many courses, and each course can have many students

        CREATE TABLE students (
            id INT PRIMARY KEY,
            name VARCHAR(100) NOT NULL
        );

        CREATE TABLE courses (
            id INT PRIMARY KEY,
            title VARCHAR(100) NOT NULL
        );

        CREATE TABLE enrollments (
            student_id INT,
            course_id INT,
            PRIMARY KEY (student_id, course_id),
            FOREIGN KEY (student_id) REFERENCES students(id),
            FOREIGN KEY (course_id) REFERENCES courses(id)
        );




--Cardinalidade dos Relacionamentos
        -- One to One (Um para Um)
        -- Cada registro em uma tabela está ligado a um e apenas um registro em outra.

        -- Exemplo: Uma tabela Pessoas e uma tabela Passaportes. Cada pessoa tem um único passaporte, e cada passaporte pertence a uma só pessoa.

        -- sql
        CREATE TABLE Pessoas (
            id INT PRIMARY KEY,
            nome VARCHAR(50)
        );

        CREATE TABLE Passaportes (
            id INT PRIMARY KEY,
            pessoa_id INT UNIQUE,
            FOREIGN KEY (pessoa_id) REFERENCES Pessoas(id)
        );
        -- 🌐 Many to One (Muitos para Um)
        -- Muitos registros de uma tabela estão ligados a um só registro da outra.

        -- Exemplo: Tabela Funcionarios e tabela Departamentos. Vários funcionários podem pertencer ao mesmo departamento.

        -- sql
        CREATE TABLE Departamentos (
            id INT PRIMARY KEY,
            nome VARCHAR(50)
        );

        CREATE TABLE Funcionarios (
            id INT PRIMARY KEY,
            nome VARCHAR(50),
            departamento_id INT,
            FOREIGN KEY (departamento_id) REFERENCES Departamentos(id)
        );
        -- 🔄 Many to Many (Muitos para Muitos)
        -- Vários registros de uma tabela estão ligados a vários registros da outra.

        -- Exemplo: Alunos e Cursos. Um aluno pode se matricular em vários cursos, e um curso pode ter vários alunos.

        -- Esse tipo de relação exige uma tabela intermediária (também chamada de tabela de junção).

        -- sql
        CREATE TABLE Alunos (
            id INT PRIMARY KEY,
            nome VARCHAR(50)
        );

        CREATE TABLE Cursos (
            id INT PRIMARY KEY,
            nome VARCHAR(50)
        );

        CREATE TABLE Alunos_Cursos (
            aluno_id INT,
            curso_id INT,
            PRIMARY KEY (aluno_id, curso_id),
            FOREIGN KEY (aluno_id) REFERENCES Alunos(id),
            FOREIGN KEY (curso_id) REFERENCES Cursos(id)
        );