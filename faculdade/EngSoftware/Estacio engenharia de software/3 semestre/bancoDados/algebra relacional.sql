-- A álgebra relacional é um conjunto de operações usadas para manipular e consultar dados em bancos de dados relacionais. Essas operações permitem a realização de consultas complexas de maneira sistemática e formal. A álgebra relacional é fundamental para o entendimento e a implementação de sistemas de gerenciamento de bancos de dados (SGBDs). Aqui estão algumas das operações básicas da álgebra relacional:

-- 1. **Seleção (σ)**: Filtra as tuplas de uma relação que satisfazem uma condição específica.
--     ```sql
--     SELECT * FROM students WHERE age > 20;
--     ```

-- 2. **Projeção (π)**: Seleciona colunas específicas de uma relação, eliminando duplicatas.
--     ```sql
--     SELECT name, age FROM students;
--     ```

-- 3. **União (∪)**: Combina os resultados de duas consultas, eliminando duplicatas.
--     ```sql
--     SELECT name FROM students
--     UNION
--     SELECT name FROM alumni;
--     ```

-- 4. **Diferença de Conjuntos (−)**: Retorna as tuplas que estão em uma relação, mas não em outra.
--     ```sql
--     SELECT name FROM students
--     EXCEPT
--     SELECT name FROM alumni;
--     ```

-- 5. **Produto Cartesiano (×)**: Combina cada tupla de uma relação com cada tupla de outra relação.
--     ```sql
--     SELECT * FROM students, courses;
--     ```

-- 6. **Renomeação (ρ)**: Renomeia uma relação ou seus atributos.
--     ```sql
--     SELECT * FROM students AS enrolled_students;
--     ```

-- 7. **Junção (⨝)**: Combina tuplas de duas relações com base em uma condição de junção.
--     ```sql
--     SELECT students.name, enrollments.course_id
--     FROM students
--     JOIN enrollments ON students.student_id = enrollments.student_id;
--     ```

-- Essas operações são usadas para construir consultas complexas e são a base para a linguagem SQL, que é amplamente utilizada em bancos de dados relacionais.