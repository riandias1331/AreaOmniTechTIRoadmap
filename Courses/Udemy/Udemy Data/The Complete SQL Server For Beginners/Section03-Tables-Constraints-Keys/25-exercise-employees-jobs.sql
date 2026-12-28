-- 25. Exercício - Criar tabelas Employees e Jobs

-- Tabela de Cargos
CREATE TABLE Jobs (
    JobId      VARCHAR(10)    NOT NULL PRIMARY KEY,
    JobTitle   NVARCHAR(50)   NOT NULL,
    MinSalary  DECIMAL(12,2)  NULL,
    MaxSalary  DECIMAL(12,2)  NULL,
    
    CONSTRAINT CK_Jobs_Salarios CHECK (MinSalary <= MaxSalary OR MaxSalary IS NULL)
);

-- Tabela de Funcionários
CREATE TABLE Employees (
    EmployeeId     INT             IDENTITY(1,1) PRIMARY KEY,
    FirstName      NVARCHAR(50)    NOT NULL,
    LastName       NVARCHAR(50)    NOT NULL,
    Email          VARCHAR(100)    NOT NULL UNIQUE,
    HireDate       DATE            NOT NULL,
    JobId          VARCHAR(10)     NOT NULL,
    Salary         DECIMAL(12,2)   NOT NULL,
    CommissionPct  DECIMAL(4,2)    NULL,         -- ex: 0.15 = 15%
    ManagerId      INT             NULL,         -- auto-referência
    
    CONSTRAINT FK_Employees_Jobs 
        FOREIGN KEY (JobId) REFERENCES Jobs(JobId),
    
    CONSTRAINT FK_Employees_Manager 
        FOREIGN KEY (ManagerId) REFERENCES Employees(EmployeeId)
);

-- Dados iniciais de exemplo
INSERT INTO Jobs (JobId, JobTitle, MinSalary, MaxSalary)
VALUES 
    ('IT_PROG',  'Programador',         6000.00, 12000.00),
    ('SA_REP',   'Vendedor',            4000.00,  9000.00),
    ('AD_VP',    'Vice-Presidente',    18000.00, 30000.00);