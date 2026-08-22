-- 1. BOOLEANOS
-- No SQL Server, booleanos são representados como 0 (falso) e 1 (verdadeiro).
-- Podem ser iniciados como NULL (valor nulo).

CREATE TABLE ExemploBooleano (
    ID INT PRIMARY KEY IDENTITY(1,1),
    Ativo BIT DEFAULT 0 -- BIT é usado para booleanos (0 = falso, 1 = verdadeiro)
);
GO

-- Inserindo valores booleanos
INSERT INTO ExemploBooleano (Ativo) VALUES (1); -- Verdadeiro
INSERT INTO ExemploBooleano (Ativo) VALUES (0); -- Falso
INSERT INTO ExemploBooleano (Ativo) VALUES (NULL); -- Nulo
GO

-- 2. CARACTERES
-- Use CHAR ou NCHAR para dados de tamanho fixo.
-- Use VARCHAR ou NVARCHAR para dados de tamanho variável.
-- Prefira NVARCHAR se precisar suportar múltiplos idiomas ou caracteres especiais.
-- Para textos muito longos, use VARCHAR(MAX) ou NVARCHAR(MAX).

-- Tamanho Fixo: Permite inserir uma quantidade fixa de caracteres.
-- CHAR e NCHAR sempre ocupam todo o espaço reservado (ex: CHAR(10) sempre usa 10 caracteres).

-- Tamanho Variável: Permite inserir até uma quantidade definida.
-- VARCHAR e NVARCHAR usam apenas o espaço preenchido (ex: VARCHAR(50) pode usar de 0 a 50 caracteres).

CREATE TABLE Usuarios (
    UsuarioID INT PRIMARY KEY IDENTITY(1,1), -- ID único
    Nome NVARCHAR(100) NOT NULL,             -- Nome do usuário (Unicode, tamanho variável)
    Email VARCHAR(100) UNIQUE,               -- Email (não Unicode, tamanho variável)
    Senha CHAR(60) NOT NULL,                 -- Senha hash (tamanho fixo, ex: bcrypt)
    Pais CHAR(2) DEFAULT 'BR',               -- Código do país (tamanho fixo)
    Biografia NVARCHAR(MAX)                  -- Biografia longa (Unicode, tamanho variável)
);
GO

-- Inserindo dados na tabela Usuarios
INSERT INTO Usuarios (Nome, Email, Senha, Biografia)
VALUES ('João Silva', 'joao.silva@example.com', 'hash123', 'Biografia de João Silva.');
GO

-- 3. NÚMEROS
-- Números exatos: TINYINT, SMALLINT, INT, BIGINT, NUMERIC, DECIMAL.
-- Números aproximados: REAL, FLOAT.

CREATE TABLE ExemploNumeros (
    ID INT PRIMARY KEY IDENTITY(1,1),
    Idade TINYINT,                           -- Números pequenos (0 a 255)
    Quantidade SMALLINT,                     -- Números maiores que TINYINT (-32,768 a 32,767)
    Valor INT,                               -- Números inteiros comuns (-2,147,483,648 a 2,147,483,647)
    ValorGrande BIGINT,                      -- Números muito grandes (-9,223,372,036,854,775,808 a 9,223,372,036,854,775,807)
    Preco NUMERIC(10, 2),                    -- Números decimais com precisão (10 dígitos no total, 2 casas decimais)
    ValorAproximado REAL,                    -- Números aproximados (precisão de até 7 dígitos)
    ValorAproximadoGrande FLOAT              -- Números aproximados (precisão de até 15 dígitos)
);
GO

-- Inserindo dados na tabela ExemploNumeros
INSERT INTO ExemploNumeros (Idade, Quantidade, Valor, ValorGrande, Preco, ValorAproximado, ValorAproximadoGrande)
VALUES (25, 1000, 123456, 9223372036854775807, 1234.56, 123.456, 123456.789);
GO

-- 4. TEMPORAIS
-- DATE: Armazena data no formato AAAA-MM-DD.
-- DATETIME: Armazena data e hora no formato AAAA-MM-DD HH:MM:SS.
-- DATETIME2: Armazena data e hora com milissegundos no formato AAAA-MM-DD HH:MM:SS.SSSSSSS.
-- SMALLDATETIME: Armazena data e hora com precisão de minutos.
-- TIME: Armazena hora, minutos, segundos e milissegundos.
-- DATETIMEOFFSET: Armazena data e hora com fuso horário.

CREATE TABLE ExemploDatas (
    ID INT PRIMARY KEY IDENTITY(1,1),
    DataNascimento DATE,                     -- Armazena apenas a data (AAAA-MM-DD)
    DataHora DATETIME,                       -- Armazena data e hora (AAAA-MM-DD HH:MM:SS)
    DataHoraPrecisa DATETIME2,               -- Armazena data e hora com milissegundos (AAAA-MM-DD HH:MM:SS.SSSSSSS)
    DataHoraCurta SMALLDATETIME,             -- Armazena data e hora com precisão de minutos (AAAA-MM-DD HH:MM:00)
    Hora TIME,                               -- Armazena hora, minutos, segundos e milissegundos (HH:MM:SS.SSSSSSS)
    DataHoraFuso DATETIMEOFFSET              -- Armazena data e hora com fuso horário (AAAA-MM-DD HH:MM:SS ±HH:MM)
);
GO

-- Inserindo dados na tabela ExemploDatas
INSERT INTO ExemploDatas (DataNascimento, DataHora, DataHoraPrecisa, DataHoraCurta, Hora, DataHoraFuso)
VALUES ('1990-01-01', '2023-10-01 12:34:56', '2023-10-01 12:34:56.1234567', '2023-10-01 12:34:00', '12:34:56.1234567', '2023-10-01 12:34:56 -03:00');
GO

-- Consultando os dados inseridos
SELECT * FROM ExemploBooleano;
SELECT * FROM Usuarios;
SELECT * FROM ExemploNumeros;
SELECT * FROM ExemploDatas;
GO


/*

Nome	Aliases	Descrição
INTEGER	INT, INT4	Tipo de dado numérico inteiro de 4 bytes.
BIGINT	INT8	Tipo de dado numérico inteiro de 8 bytes.
SMALLINT	INT2	Tipo de dado numérico inteiro de 2 bytes.
DECIMAL	NUMERIC	Armazena valores numéricos de precisão arbitrária.
REAL	FLOAT4	Tipo de dado de ponto flutuante de precisão simples.
DOUBLE PRECISION	FLOAT8	Tipo de dado de ponto flutuante de precisão dupla.
BOOLEAN	BOOL	Armazena valores booleanos (TRUE ou FALSE).
CHARACTER	CHAR	Tipo de dado de caracteres com comprimento fixo.
CHARACTER VARYING	VARCHAR	Tipo de dado de caracteres com comprimento variável.
TEXT	-	Tipo de dado de texto de comprimento variável.
DATE	-	Armazena datas (ano, mês, dia).
TIMESTAMP	-	Armazena data e hora sem fuso horário.
TIMESTAMPTZ	-	Armazena data e hora com fuso horário.
TIME	-	Armazena apenas a hora do dia.
INTERVAL	-	Armazena períodos de tempo.
BYTEA	-	Armazena dados binários em formato de byte.
UUID	-	Tipo de identificador único universal.
JSON	-	Tipo de dado para armazenar JSON estruturado.
JSONB	-	Variante binária do JSON, otimizada para pesquisa e indexação.
ARRAY	-	Tipo que permite armazenar arrays de elementos.
ENUM	-	Tipo que permite definir conjuntos de valores enumerados.
*/