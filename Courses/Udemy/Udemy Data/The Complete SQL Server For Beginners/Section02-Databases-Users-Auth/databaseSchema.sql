# Database Schema

A **database schema** defines the structure of a database, including its tables, columns, data types, relationships, and constraints.

## Example Schema

```sql
-- Users table
CREATE TABLE Users (
    UserID INT PRIMARY KEY,
    UserName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(255) UNIQUE NOT NULL
);

-- Orders table
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    UserID INT,
    OrderDate DATETIME,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);
```

## Key Components

- **Tables:** Store data in rows and columns.
- **Columns:** Define the data type and constraints for each field.
- **Primary Keys:** Uniquely identify each row in a table.
- **Foreign Keys:** Establish relationships between tables.
- **Constraints:** Rules to ensure data integrity (e.g., NOT NULL, UNIQUE).

## Diagram Example

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS {
        int UserID PK
        string UserName
        string Email
    }
    ORDERS {
        int OrderID PK
        int UserID FK
        datetime OrderDate
    }
```