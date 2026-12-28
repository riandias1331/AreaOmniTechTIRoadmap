-- Query data using SELECT, WHERE, and LIKE in PostgreSQL

-- Example table: users (id, name, email)

-- Select all columns from users where the name starts with 'A'
SELECT *
FROM users
WHERE name LIKE 'A%';

-- Select id and email from users where the email contains 'gmail'
SELECT id, email
FROM users
WHERE email LIKE '%gmail%';

-- Select all users where the name ends with 'son'
SELECT *
FROM users
WHERE name LIKE '%son';

-- Select all users where the name has 'an' anywhere
SELECT *
FROM users
WHERE name LIKE '%an%';