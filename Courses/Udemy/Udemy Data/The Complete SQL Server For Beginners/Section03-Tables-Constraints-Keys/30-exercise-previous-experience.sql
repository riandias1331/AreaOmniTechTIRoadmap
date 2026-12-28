-- 30. Exercício - Criar tabela PreviousExperience

CREATE TABLE PreviousExperience (
    ExperienceId    INT             IDENTITY(1,1) PRIMARY KEY,
    EmployeeId      INT             NOT NULL,
    CompanyName     NVARCHAR(100)   NOT NULL,
    JobTitle        NVARCHAR(80)    NOT NULL,
    StartDate       DATE            NOT NULL,
    EndDate         DATE            NULL,
    Salary          DECIMAL(12,2)   NULL,
    
    CONSTRAINT FK_PreviousExp_Employees 
        FOREIGN KEY (EmployeeId) REFERENCES Employees(EmployeeId)
        ON DELETE CASCADE
);

-- Exemplo de inserção
INSERT INTO PreviousExperience (EmployeeId, CompanyName, JobTitle, StartDate, EndDate)
VALUES (100, N'Tech Solutions', N'Analista Júnior', '2018-03-01', '2021-12-31');