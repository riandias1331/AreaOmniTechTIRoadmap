CREATE TABLE usersapi(
    id int primary key,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(100)
)