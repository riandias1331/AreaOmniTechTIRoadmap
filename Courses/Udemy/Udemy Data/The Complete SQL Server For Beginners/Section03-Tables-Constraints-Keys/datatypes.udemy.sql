Here are the most commonly used data types in SQL Server (as of 2025 – SQL Server 2022/2025/Azure SQL), grouped by category with practical notes:

CategoryData TypeStorage sizeDescription / Range / NotesWhen to useIntegertinyint1 byte0 .. 255Status flags, small counterssmallint2 bytes-32,768 .. 32,767Small ranges, often IDs in small tablesint4 bytes-2,147,483,648 .. 2,147,483,647Most common integer choicebigint8 bytes±9 quintillionBig counters, identity in very large tablesDecimal / Numericdecimal(p,s) / numeric(p,s)5–17 bytesExact decimal, precision 1–38, scale 0–38Money, measurements that must be exactMoneymoney8 bytes-922,337,203,685,477.5808 .. 922,337,203,685,477.5807Legacy – avoid in new projectssmallmoney4 bytes±214,748.3647Rarely usedFloating pointfloat(n)4 or 8 bytesApproximate, 15 digits precision (real ≈ float(24))Scientific calculationsreal4 bytes≈ 7 digits precisionRarely used todayDate & Timedate3 bytes0001-01-01 .. 9999-12-31Just date – very populardatetime2(n)6–8 bytes0001-01-01 .. 9999-12-31, nanoseconds precision (n=0..7)Best modern choice for most casesdatetimeoffset(n)8–10 bytesdatetime2 + timezone offsetWhen you need to store time zonedatetime8 bytes1753-01-01 .. 9999-12-31, ~3.33 ms precisionLegacy – avoid in new projectssmalldatetime4 bytes1900-01-01 .. 2079-06-06, 1 minute precisionVery rarely nowtime(n)3–5 bytes00:00:00 .. 23:59:59.9999999Time onlyStringchar(n)n bytesFixed length, padded with spacesFixed codes (ISO country, gender, etc.)varchar(n)n+2 bytesVariable length, max 8,000Normal text up to 8k charactersvarchar(max)up to 2 GB"Text", "Memo" fieldLong text, documents, JSON, etc.nchar(n)2n bytesFixed length UnicodeFixed length multilingualnvarchar(n)2n+2 bytesVariable length Unicode, max 4,000Most common choice for modern appsnvarchar(max)up to 2 GBUnicode text, documents, HTML, JSON, etc.Long multilingual textBinarybinary(n)n bytesFixed length binaryHashes (fixed size), GUID in binary formvarbinary(n)n+2 bytesVariable binary, max 8,000Variable length binary datavarbinary(max)up to 2 GBImages, files, encrypted data, large blobsFiles, photos, documentsOther popularbit1 byte (8 bits share)0, 1, NULLBoolean flagsuniqueidentifier16 bytesGUID / UUIDDistributed systems, replicationxmlup to 2 GBTyped XML dataStructured documents (when you need querying)jsonstored as nvarchar(max)SQL Server 2016+ has JSON functionsModern APIs – very populargeography / geometryvariesSpatial data typesGIS applications


What do you want to store?          → Best modern choice
────────────────────────────────────────────────────────────
Normal integer                      → int or bigint
Primary Key / Identity              → bigint (especially > 2 billion rows)
Exact decimal numbers (money, qty)  → decimal(18,4) or decimal(19,6)
Dates without time                  → date
Date + time (most cases)            → datetime2(2) or datetime2(0)
Date + time + timezone              → datetimeoffset(2)
Normal text (English only)          → varchar(100..4000)
Multilingual / future-proof text    → nvarchar(100..4000)
Very long text / JSON / HTML        → nvarchar(max)
Files, images, documents            → varbinary(max)
True/False                          → bit
GUID                                → uniqueidentifier



## Most new projects in 2025 use this "default set" quite often:

id          bigint              IDENTITY(1,1)   PRIMARY KEY
Code        varchar(50)         NULL
Name        nvarchar(150)       NOT NULL
Description nvarchar(2000)      NULL
Price       decimal(18,4)       NOT NULL
IsActive    bit                 NOT NULL DEFAULT 1
CreatedAt   datetime2(2)        NOT NULL DEFAULT SYSUTCDATETIME()
UpdatedAt   datetime2(2)        NULL
DeletedAt   datetime2(2)        NULL

/*
    22. Data Types - Principais tipos de dados do SQL Server
*/

-- Numéricos
DECLARE @i INT = 42;
DECLARE @bi BIGINT = 9223372036854775807;
DECLARE @d DECIMAL(18,4) = 123456.7890;
DECLARE @m MONEY = 1549.99;

-- Data/Hora
DECLARE @dt DATE = '2025-12-23';
DECLARE @dt2 DATETIME2(2) = '2025-12-23 14:35:22.50';
DECLARE @tod TIME = '14:35:22.501';
DECLARE @dto DATETIMEOFFSET = '2025-12-23 14:35:22.50 -03:00';

-- Strings
DECLARE @vc VARCHAR(50) = 'Texto normal ASCII';
DECLARE @nvc NVARCHAR(100) = N'Texto com çãõẽ unicode 😊';
DECLARE @vcm VARCHAR(MAX) = REPLICATE('A', 8000) + REPLICATE('B', 8000);

-- Outros
DECLARE @bit BIT = 1;
DECLARE @guid UNIQUEIDENTIFIER = NEWID();
DECLARE @bin VARBINARY(MAX) = 0xDEADBEEF;

SELECT 
    @i AS IntExample,
    @bi AS BigIntExample,
    @d AS DecimalExample,
    @dt2 AS DateTime2Example,
    @nvc AS UnicodeExample;