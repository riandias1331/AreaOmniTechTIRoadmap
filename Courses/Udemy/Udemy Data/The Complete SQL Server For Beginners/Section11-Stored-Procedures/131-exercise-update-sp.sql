-- 131. Exercício - Stored Procedure para UPDATE

CREATE PROCEDURE sp_AtualizarSalarioFuncionario
    @BusinessEntityID INT,
    @NovoSalario DECIMAL(12,2)
AS
BEGIN
    UPDATE HumanResources.EmployeePayHistory
    SET Rate = @NovoSalario,
        RateChangeDate = GETDATE()
    WHERE BusinessEntityID = @BusinessEntityID
      AND PayRateChangeDate = (
          SELECT MAX(PayRateChangeDate) 
          FROM HumanResources.EmployeePayHistory 
          WHERE BusinessEntityID = @BusinessEntityID
      );
END;
GO