-- Operador	Significado
-- <	menor
-- <=	menor ou igual a
-- >	maior
-- >=	maior ou igual a
-- =	igual
-- <> ou !=	diferente
-- Operador	Significado
-- AND	conjunção
-- OR	disjunção
-- NOT	negação



-- Arithmetic Operators
SELECT 10 + 5 AS Addition;
SELECT 10 - 5 AS Subtraction;
SELECT 10 * 5 AS Multiplication;
SELECT 10 / 5 AS Division;
SELECT 10 % 3 AS Modulus;

-- Comparison Operators
SELECT 10 = 5 AS Equal;
SELECT 10 != 5 AS NotEqual;
SELECT 10 > 5 AS GreaterThan;
SELECT 10 < 5 AS LessThan;
SELECT 10 >= 5 AS GreaterThanOrEqual;
SELECT 10 <= 5 AS LessThanOrEqual;

-- Logical Operators
SELECT TRUE AND FALSE AS AndOperator;
SELECT TRUE OR FALSE AS OrOperator;
SELECT NOT TRUE AS NotOperator;

-- Bitwise Operators
SELECT 5 & 3 AS BitwiseAnd;
SELECT 5 | 3 AS BitwiseOr;
SELECT 5 ^ 3 AS BitwiseXor;
SELECT ~5 AS BitwiseNot;
SELECT 5 << 1 AS BitwiseLeftShift;
SELECT 5 >> 1 AS BitwiseRightShift;