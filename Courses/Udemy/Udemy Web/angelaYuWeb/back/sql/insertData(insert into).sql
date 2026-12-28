-- // This file contains SQL commands to insert data into various tables.
-- inserto into <table> (column1, collumn2, column3 )
-- VALUES (value1, value2, value3);

        -- Example: Insert data into a 'users' table

        INSERT INTO users (id, name, email)
        VALUES
            (1, 'ana Smith', 'alice@example.com'),
            (2, 'Bob Johnson', 'bob@example.com'),
            (3, 'Charlie Lee', 'charlie@example.com');


        -- exampla insert into
        INSERT INTO capitals (id, country, capitals)
        VALUES
            (1, 'USA', 'Washington D.C.'),
            (2, 'Canada', 'Ottawa'),
            (3, 'Mexico', 'Mexico City');


        -- Example: Insert data into a 'products' table
        INSERT INTO products (id, name, description, price)
        VALUES
            (1, 'Laptop', 'High performance laptop', 999.99),
            (2, 'Smartphone', 'Latest model smartphone', 699.99),
            (3, 'Tablet', 'Portable tablet with stylus', 499.99);

        -- Example: Insert data into a 'users' table: id, name, email,password, created_at
        INSERT INTO users (id, name, email, password, created_at)
        VALUES
            (1, 'Rian', 'Rian@gmiail.com', 'password123', '2023-10-01 12:00:00')