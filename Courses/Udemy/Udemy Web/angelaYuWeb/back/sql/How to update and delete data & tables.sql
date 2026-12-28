-- UPDATE: Modify existing data in a table
UPDATE table_name
SET column1 = value1, column2 = value2
WHERE condition;

-- Example:
UPDATE users
SET email = 'newemail@example.com'
WHERE id = 1;

-- DELETE: Remove rows from a table
DELETE FROM table_name
WHERE condition;

-- Example:
DELETE FROM users
WHERE id = 2;

-- ALTER TABLE: Modify the structure of a table
-- Add a new column
ALTER TABLE table_name
ADD column_name datatype;

-- Example:
ALTER TABLE users
ADD age INT;

-- DROP: Remove a table or column completely
-- Drop a column
ALTER TABLE table_name
DROP COLUMN column_name;

-- Example:
ALTER TABLE users
DROP COLUMN age;

-- Drop a table
DROP TABLE table_name;

-- Example:
DROP TABLE users;