# Create and Manage Users in SQL Server

Managing users in SQL Server is essential for controlling access and maintaining security. This guide covers the basics of creating, altering, and deleting users.

## 1. Creating a Login

A login allows a user to connect to the SQL Server instance.

```sql
-- Create a SQL Server login
CREATE LOGIN username WITH PASSWORD = 'StrongPassword123!';
```

## 2. Creating a Database User

After creating a login, map it to a database user.

```sql
-- Switch to your database
USE YourDatabase;

-- Create a user for the login
CREATE USER username FOR LOGIN username;
```

## 3. Granting Permissions

Assign roles or permissions to the user as needed.

```sql
-- Add user to a database role (e.g., db_datareader)
ALTER ROLE db_datareader ADD MEMBER username;
```

## 4. Altering Users

Modify user properties as required.

```sql
-- Change user's default schema
ALTER USER username WITH DEFAULT_SCHEMA = dbo;
```

## 5. Deleting Users and Logins

Remove users and logins when no longer needed.

```sql
-- Drop the user from the database
DROP USER username;

-- Drop the login from the server
DROP LOGIN username;
```

## Best Practices

- Use strong passwords for logins.
- Grant only necessary permissions.
- Regularly review and audit user access.

For more details, refer to the [official Microsoft documentation](https://docs.microsoft.com/sql/relational-databases/security/authentication-access/create-a-database-user).