-- 134. Part 1 - Questions 1 to 5 (Exemplos de questões de revisão)

-- Questão 1: Qual a diferença entre DELETE e TRUNCATE?
-- Resposta: DELETE remove linha a linha (pode usar WHERE, ativa triggers), TRUNCATE remove todos os dados rapidamente, reseta IDENTITY, não ativa triggers

-- Questão 2: O que é uma VIEW?
-- Resposta: Uma view é uma consulta armazenada que se comporta como tabela virtual

-- Questão 3: Qual a diferença entre PRIMARY KEY e UNIQUE?
-- Resposta: PRIMARY KEY = UNIQUE + NOT NULL + apenas 1 por tabela

-- Questão 4: O que faz o comando WITH (NOLOCK)?
-- Resposta: Permite leitura "sujeira" (dirty read), ignora locks, mas pode retornar dados inconsistentes

-- Questão 5: Explique INNER JOIN vs LEFT JOIN
-- Resposta: INNER = apenas correspondências, LEFT = todos da esquerda + correspondências da direita