CREATE TABLE NodeJsMSSQL (
    id INT PRIMARY KEY IDENTITY(1,1),
    title NVARCHAR(255),
    description NVARCHAR(MAX),
    image_url NVARCHAR(255),
    trailer_url NVARCHAR(255)
);

