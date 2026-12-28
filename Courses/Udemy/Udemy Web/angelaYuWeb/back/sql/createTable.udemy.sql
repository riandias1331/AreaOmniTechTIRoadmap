CREATE TABLE country (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    population INT,
    area FLOAT
);

CREATE TABLE capitals (
    id SERIAL PRIMARY KEY,
    country VARCHAR(100),
    capitals VARCHAR(100),

)

CREATE TABLE products {
    id,
    name,
    description,
    price,
}


CREATE TABLE <name of table> (
    <fild1> <datatype>,
    <fild2> <datatype>,
    <fild3> <datatype>,
);

CREATE TABLE usersBAsic(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    age INT,
)

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
