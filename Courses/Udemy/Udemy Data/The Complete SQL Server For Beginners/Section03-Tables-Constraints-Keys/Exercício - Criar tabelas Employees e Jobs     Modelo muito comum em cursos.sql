/*
    25. Exercício - Criar tabelas Employees e Jobs
    Modelo muito comum em cursos
*/

CREATE TABLE Jobs
(
    JobId       VARCHAR(10)     NOT NULL PRIMARY KEY,
    JobTitle    NVARCHAR(50)    NOT NULL,
    MinSalary   INT             NULL,
    MaxSalary   INT             NULL
);

CREATE TABLE Employees
(
    EmployeeId      INT             IDENTITY(1,1) PRIMARY KEY,
    FirstName       NVARCHAR(50)    NOT NULL,
    LastName        NVARCHAR(50)    NOT NULL,
    Email           VARCHAR(100)    NOT NULL UNIQUE,
    PhoneNumber     VARCHAR(20)     NULL,
    HireDate        DATE            NOT NULL,
    JobId           VARCHAR(10)     NOT NULL,
    Salary          DECIMAL(12,2)   NOT NULL,
    CommissionPct   DECIMAL(3,2)    NULL,          -- 0.15 = 15%
    ManagerId       INT             NULL,          -- auto-relacionamento
    DepartmentId    INT             NULL,

    CONSTRAINT FK_Employees_Jobs 
        FOREIGN KEY (JobId) REFERENCES Jobs(JobId),
    
    CONSTRAINT FK_Employees_Manager 
        FOREIGN KEY (ManagerId) REFERENCES Employees(EmployeeId)
);

-- Dados de exemplo
INSERT INTO Jobs (JobId, JobTitle, MinSalary, MaxSalary)
VALUES 
    ('IT_PROG',   'Programador',          6000,  12000),
    ('SA_MAN',    'Gerente de Vendas',    11000, 18000),
    ('AD_VP',     'Vice-Presidente',      17000, 25000);

-- Você pode adicionar mais inserts aqui...