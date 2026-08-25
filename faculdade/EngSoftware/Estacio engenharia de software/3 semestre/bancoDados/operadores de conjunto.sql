-- Using UNION to combine results from two queries
SELECT column1, column2
FROM table1
UNION
SELECT column1, column2
FROM table2;

-- Using INTERSECT to get common results from two queries
SELECT column1, column2
FROM table1
INTERSECT
SELECT column1, column2
FROM table2;

-- Using EXCEPT to get results from the first query that are not in the second query
SELECT column1, column2
FROM table1
EXCEPT
SELECT column1, column2
FROM table2;