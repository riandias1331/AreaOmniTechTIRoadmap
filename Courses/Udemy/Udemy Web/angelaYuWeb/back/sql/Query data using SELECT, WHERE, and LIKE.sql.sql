CREATE TABLE world_food(
id SERIAL PRIMARY KEY,
country VARCHAR(45),
price_Production FLOAT,
wheat_production FLOAT

)

-- import datas from csv file

-- Select All
SELECT * from world_food

-- Select with collumn
SELECT country from world_food

-- Select multi collumn
SELECT country, price_production from world_food