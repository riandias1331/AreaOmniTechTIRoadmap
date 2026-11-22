# 📘 0.4 — DISCRETE MATHEMATICS
## Matemática Discreta — Guia Completo de Estudos

> **Objetivo:** compreender lógica matemática, conjuntos, relações, funções, técnicas de demonstração, combinatória, grafos, árvores, recorrência e fundamentos de teoria dos números.

---

# 📚 ÍNDICE

1. Introdução à Matemática Discreta
2. Mathematical Logic — Lógica Matemática
3. Propositional Logic — Lógica Proposicional
4. Predicate Logic — Lógica de Predicados
5. Sets — Teoria dos Conjuntos
6. Relations and Functions — Relações e Funções
7. Proof Techniques — Técnicas de Demonstração
8. Combinatorics — Análise Combinatória
9. Graph Theory — Teoria dos Grafos
10. Trees — Árvores
11. Recurrence Relations — Relações de Recorrência
12. Number Theory — Teoria dos Números
13. Boolean Algebra — Álgebra Booleana
14. Applications in Computer Science
15. Exercícios Resolvidos
16. Resumo de Fórmulas
17. Python e Aplicações Práticas
18. Projetos
19. Checklist de Aprendizado
20. Ordem Recomendada de Estudo

---

# 1. INTRODUÇÃO À MATEMÁTICA DISCRETA

## 1.1 O que é Matemática Discreta?

A **Matemática Discreta (Discrete Mathematics)** estuda estruturas matemáticas formadas por elementos distintos e separados.

Exemplos:

- Números inteiros.
- Conjuntos.
- Grafos.
- Árvores.
- Sequências.
- Lógica.
- Combinações.
- Algoritmos.

Diferentemente de grandezas contínuas, como tempo e distância, estruturas discretas podem ser contadas ou enumeradas.

## 1.2 Por que é importante para TI?

A Matemática Discreta está presente em praticamente todas as áreas da computação.

| Área | Aplicação |
|---|---|
| Programação | Condições, operadores lógicos e algoritmos |
| Estruturas de Dados | Listas, árvores, filas e grafos |
| Banco de Dados | Relações, conjuntos e lógica |
| Segurança | Criptografia e teoria dos números |
| Inteligência Artificial | Lógica, grafos e busca |
| Redes | Grafos e caminhos |
| Algoritmos | Combinatória e análise de complexidade |
| Engenharia de Software | Verificação e especificação de sistemas |

---

# 2. MATHEMATICAL LOGIC — LÓGICA MATEMÁTICA

A lógica matemática estuda regras para determinar se uma afirmação é verdadeira ou falsa.

É a base do raciocínio computacional.

## 2.1 Propositions — Proposições

Uma proposição é uma afirmação que pode ser classificada como verdadeira ou falsa.

Exemplos:

- "2 + 2 = 4" → Verdadeiro.
- "10 é menor que 3" → Falso.
- "O Brasil fica na América do Sul" → Verdadeiro.

Não são proposições:

- "Feche a porta!"
- "Qual é sua idade?"
- "Estude matemática."

Essas frases não possuem valor lógico de verdadeiro ou falso.

## 2.2 Logical Operators — Operadores Lógicos

Os operadores lógicos permitem combinar ou modificar proposições.

| Operador | Nome | Significado |
|---|---|---|
| ¬p | NOT | Negação |
| p ∧ q | AND | E |
| p ∨ q | OR | Ou inclusivo |
| p ⊕ q | XOR | Ou exclusivo |
| p → q | Implication | Implicação |
| p ↔ q | Biconditional | Se e somente se |

### A) Negação (NOT)

Inverte o valor lógico.

Se:

\[
p = \text{Verdadeiro}
\]

Então:

\[
\neg p = \text{Falso}
\]

### B) Conjunção (AND)

Só é verdadeira quando as duas proposições são verdadeiras.

| p | q | p AND q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | F |
| F | F | F |

Exemplo:

```python
idade = 21
tem_documento = True

if idade >= 18 and tem_documento:
    print("Acesso permitido")
```

### C) Disjunção (OR)

É verdadeira quando pelo menos uma proposição é verdadeira.

| p | q | p OR q |
|---|---|---|
| V | V | V |
| V | F | V |
| F | V | V |
| F | F | F |

### D) XOR — Ou Exclusivo

É verdadeira quando exatamente uma das proposições é verdadeira.

| p | q | p XOR q |
|---|---|---|
| V | V | F |
| V | F | V |
| F | V | V |
| F | F | F |

### E) Implicação (IF...THEN)

Representada por:

\[
p\rightarrow q
\]

Significa: se p for verdadeiro, então q deve ser verdadeiro.

| p | q | p → q |
|---|---|---|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

A implicação só é falsa quando p é verdadeiro e q é falso.

### F) Bicondicional (IF AND ONLY IF)

Representada por:

\[
p\leftrightarrow q
\]

É verdadeira quando as duas proposições possuem o mesmo valor lógico.

---

# 3. PROPOSITIONAL LOGIC — LÓGICA PROPOSICIONAL

## 3.1 Tabelas-Verdade (Truth Tables)

Uma tabela-verdade mostra todos os resultados possíveis de uma expressão lógica.

Para duas proposições, existem:

\[
2^2=4
\]

combinações possíveis.

Para três proposições:

\[
2^3=8
\]

De maneira geral, para \(n\) proposições:

\[
2^n
\]

combinações.

## 3.2 Tautology, Contradiction e Contingency

### Tautologia

Uma expressão que é sempre verdadeira.

\[
p\lor\neg p
\]

### Contradição

Uma expressão que é sempre falsa.

\[
p\land\neg p
\]

### Contingência

Uma expressão que pode ser verdadeira ou falsa, dependendo dos valores das proposições.

Exemplo:

\[
p\land q
\]

## 3.3 Logical Equivalences — Equivalências Lógicas

Duas expressões são equivalentes quando apresentam os mesmos resultados em todas as combinações possíveis.

Exemplos:

**Dupla negação:**

\[
\neg(\neg p)=p
\]

**Leis de De Morgan:**

\[
\neg(p\land q)=\neg p\lor\neg q
\]

\[
\neg(p\lor q)=\neg p\land\neg q
\]

**Comutatividade:**

\[
p\land q=q\land p
\]

\[
p\lor q=q\lor p
\]

**Distributividade:**

\[
p\land(q\lor r)=(p\land q)\lor(p\land r)
\]

Essas regras são úteis para simplificar expressões e condições em programas.

## 3.4 Predicados e quantificadores

Um predicado é uma expressão que depende de uma variável.

Exemplo:

\[
P(x): x>10
\]

O resultado depende do valor de \(x\).

### Quantificador universal (For All)

Representado por:

\[
\forall
\]

Significa "para todo".

Exemplo:

\[
\forall x\in\mathbb{N},\quad x+0=x
\]

### Quantificador existencial (There Exists)

Representado por:

\[
\exists
\]

Significa "existe pelo menos um".

Exemplo:

\[
\exists x\in\mathbb{Z}:x^2=9
\]

Nesse caso, existem soluções: \(x=3\) e \(x=-3\).

---

# 4. PREDICATE LOGIC — LÓGICA DE PREDICADOS

A lógica de predicados amplia a lógica proposicional, permitindo representar afirmações sobre elementos de conjuntos.

## 4.1 Exemplos

Considere:

\[
P(x): x>0
\]

Então:

\[
P(5)=V
\]

\[
P(-2)=F
\]

## 4.2 Negação de quantificadores

A negação do quantificador universal se transforma em existencial:

\[
\neg(\forall x\,P(x))=\exists x\,\neg P(x)
\]

A negação do quantificador existencial se transforma em universal:

\[
\neg(\exists x\,P(x))=\forall x\,\neg P(x)
\]

Exemplo:

"Todos os usuários estão ativos."

Negação:

"Existe pelo menos um usuário que não está ativo."

## 4.3 Aplicação em programação

```python
usuarios = [
    {"nome": "Ana", "ativo": True},
    {"nome": "João", "ativo": True},
    {"nome": "Maria", "ativo": False}
]

# Existe algum usuário inativo?
existe_inativo = any(not u["ativo"] for u in usuarios)

# Todos estão ativos?
todos_ativos = all(u["ativo"] for u in usuarios)

print(existe_inativo)
print(todos_ativos)
```

- `any()` representa a ideia de existência.
- `all()` representa a ideia de universalidade.

---

# 5. SETS — TEORIA DOS CONJUNTOS

## 5.1 O que é um conjunto?

Um conjunto é uma coleção de elementos distintos.

Exemplo:

\[
A=\{1,2,3,4,5\}
\]

\[
B=\{4,5,6,7\}
\]

## 5.2 Operações com conjuntos

### A) União (Union)

Representada por:

\[
A\cup B
\]

Inclui todos os elementos que pertencem a A ou B.

\[
A\cup B=\{1,2,3,4,5,6,7\}
\]

### B) Interseção (Intersection)

Representada por:

\[
A\cap B
\]

Inclui apenas os elementos presentes nos dois conjuntos.

\[
A\cap B=\{4,5\}
\]

### C) Diferença (Difference)

Representada por:

\[
A-B
\]

Elementos que pertencem a A, mas não a B.

\[
A-B=\{1,2,3\}
\]

### D) Complemento

Representa os elementos que não pertencem ao conjunto, considerando um universo definido.

### E) Subconjunto (Subset)

\[
A\subseteq B
\]

Significa que todos os elementos de A também pertencem a B.

### F) Conjunto das Partes (Power Set)

É o conjunto de todos os subconjuntos de um conjunto.

Se:

\[
A=\{1,2\}
\]

Então:

\[
P(A)=\{\varnothing,\{1\},\{2\},\{1,2\}\}
\]

Se um conjunto possui \(n\) elementos, seu conjunto das partes possui:

\[
|P(A)|=2^n
\]

## 5.3 Cardinalidade

A cardinalidade representa a quantidade de elementos de um conjunto.

\[
A=\{2,4,6,8\}
\]

\[
|A|=4
\]

## 5.4 Produto cartesiano

Representado por:

\[
A\times B
\]

É o conjunto de todos os pares ordenados possíveis.

Se:

\[
A=\{1,2\},\quad B=\{a,b\}
\]

Então:

\[
A\times B=\{(1,a),(1,b),(2,a),(2,b)\}
\]

**Aplicação em TI:** bancos de dados relacionais, consultas, filtros e operações com coleções.

---

# 6. RELATIONS AND FUNCTIONS — RELAÇÕES E FUNÇÕES

## 6.1 Relações (Relations)

Uma relação estabelece associações entre elementos de conjuntos.

Exemplo:

Considere pessoas e seus respectivos cursos.

Uma relação pode associar:

- Ana → Engenharia de Software.
- João → Ciência da Computação.
- Maria → Engenharia de Software.

Matematicamente, uma relação entre A e B é um subconjunto de \(A\times B\).

## 6.2 Propriedades das relações

### Reflexiva

Todo elemento está relacionado consigo mesmo.

\[
aRa
\]

### Simétrica

Se a está relacionado com b, então b está relacionado com a.

\[
aRb\Rightarrow bRa
\]

### Antissimétrica

Se a está relacionado com b e b com a, então a e b são iguais.

\[
(aRb\land bRa)\Rightarrow a=b
\]

### Transitiva

Se a está relacionado com b e b com c, então a está relacionado com c.

\[
(aRb\land bRc)\Rightarrow aRc
\]

## 6.3 Relação de equivalência

Uma relação de equivalência é:

- Reflexiva.
- Simétrica.
- Transitiva.

## 6.4 Funções (Functions)

Uma função associa cada elemento do domínio a exatamente um elemento do contradomínio.

\[
f:A\rightarrow B
\]

Exemplo:

\[
f(x)=2x+1
\]

Se:

\[
x=3
\]

Então:

\[
f(3)=2(3)+1=7
\]

### Domínio, contradomínio e imagem

- Domínio: conjunto de entradas permitidas.
- Contradomínio: conjunto de possíveis saídas definido para a função.
- Imagem: valores efetivamente produzidos pela função.

## 6.5 Tipos de funções

**Injetora:** entradas diferentes produzem saídas diferentes.

**Sobrejetora:** todo elemento do contradomínio é atingido por alguma entrada.

**Bijetora:** é simultaneamente injetora e sobrejetora.

**Aplicação:** funções aparecem em métodos, APIs, transformações de dados e programação funcional.

---

# 7. PROOF TECHNIQUES — TÉCNICAS DE DEMONSTRAÇÃO

Demonstrações matemáticas são utilizadas para provar que uma afirmação é verdadeira em determinadas condições.

São importantes para algoritmos corretos, validação de sistemas e raciocínio lógico.

## 7.1 Direct Proof — Demonstração Direta

Partimos de hipóteses conhecidas e aplicamos regras lógicas para chegar à conclusão.

Exemplo:

Provar que a soma de dois números pares é par.

Se:

\[
a=2k,\quad b=2m
\]

Então:

\[
a+b=2k+2m
\]

\[
a+b=2(k+m)
\]

Como \(k+m\) é inteiro, a soma é par.

## 7.2 Proof by Contradiction — Prova por Contradição

Assumimos que a afirmação é falsa e mostramos que isso leva a uma contradição.

## 7.3 Proof by Contrapositive — Contraposição

Para provar:

\[
P\rightarrow Q
\]

Podemos provar a afirmação equivalente:

\[
\neg Q\rightarrow\neg P
\]

## 7.4 Mathematical Induction — Indução Matemática

A indução matemática é utilizada para provar afirmações sobre números naturais.

Possui duas etapas:

1. Caso base: provar que a afirmação vale para o primeiro valor.
2. Passo indutivo: provar que, se vale para \(n\), também vale para \(n+1\).

Exemplo:

Provar:

\[
1+2+\cdots+n=\frac{n(n+1)}{2}
\]

**Caso base:** \(n=1\).

\[
1=\frac{1(1+1)}{2}=1
\]

**Hipótese indutiva:**

\[
1+2+\cdots+n=\frac{n(n+1)}{2}
\]

**Passo indutivo:**

Somamos \(n+1\) aos dois lados:

\[
1+\cdots+n+(n+1)
\]

\[
=\frac{n(n+1)}{2}+(n+1)
\]

\[
=\frac{(n+1)(n+2)}{2}
\]

Portanto, a fórmula também vale para \(n+1\).

---

# 8. COMBINATORICS — ANÁLISE COMBINATÓRIA

A combinatória estuda maneiras de contar possibilidades sem precisar listar todas elas.

É muito utilizada em algoritmos, probabilidade, criptografia e análise de complexidade.

## 8.1 Princípio Fundamental da Contagem

Se uma tarefa possui etapas independentes com:

- \(m\) possibilidades na primeira etapa.
- \(n\) possibilidades na segunda etapa.

O total de combinações é:

\[
m\times n
\]

Exemplo:

Uma pessoa possui 3 camisetas e 2 calças.

\[
3\times2=6
\]

Existem 6 combinações possíveis.

## 8.2 Fatorial (Factorial)

O fatorial de um número é o produto de todos os inteiros positivos até ele.

\[
n!=n(n-1)(n-2)\cdots1
\]

Exemplo:

\[
5!=5\times4\times3\times2\times1=120
\]

Por definição:

\[
0!=1
\]

## 8.3 Permutação (Permutation)

Utilizada quando queremos organizar todos os elementos e a ordem importa.

\[
P(n)=n!
\]

Exemplo:

Quantas maneiras existem de organizar 3 pessoas em uma fila?

\[
3!=6
\]

## 8.4 Arranjo (Arrangement)

Utilizado quando escolhemos parte dos elementos e a ordem importa.

\[
A(n,p)=\frac{n!}{(n-p)!}
\]

Exemplo:

Escolher primeiro e segundo lugar entre 5 participantes:

\[
A(5,2)=\frac{5!}{3!}=20
\]

## 8.5 Combinação (Combination)

Utilizada quando escolhemos elementos e a ordem não importa.

\[
C(n,p)=\frac{n!}{p!(n-p)!}
\]

Exemplo:

Escolher 2 pessoas entre 5:

\[
C(5,2)=\frac{5!}{2!3!}=10
\]

## 8.6 Princípio da Inclusão e Exclusão

Para dois conjuntos:

\[
|A\cup B|=|A|+|B|-|A\cap B|
\]

Essa fórmula evita contar elementos repetidos duas vezes.

## 8.7 Aplicações

- Contagem de possibilidades em algoritmos.
- Análise de senhas.
- Probabilidade.
- Otimização.
- Análise de complexidade.
- Planejamento de combinações e buscas.

---

# 9. GRAPH THEORY — TEORIA DOS GRAFOS

## 9.1 O que é um grafo?

Um grafo é uma estrutura matemática formada por:

- Vértices (Vertices): pontos ou elementos.
- Arestas (Edges): conexões entre os vértices.

Representação:

\[
G=(V,E)
\]

Onde:

- V é o conjunto de vértices.
- E é o conjunto de arestas.

Exemplo:

\[
V=\{A,B,C,D\}
\]

\[
E=\{\{A,B\},\{A,C\},\{B,D\}\}
\]

## 9.2 Tipos de grafos

**Grafo não direcionado:** as conexões não possuem direção.

**Grafo direcionado (Directed Graph):** as conexões possuem direção.

**Grafo ponderado (Weighted Graph):** as arestas possuem pesos, como distância ou custo.

**Grafo completo:** cada vértice está conectado a todos os outros vértices.

**Grafo conexo:** existe um caminho entre qualquer par de vértices.

## 9.3 Degree — Grau de um vértice

O grau representa a quantidade de arestas conectadas a um vértice em um grafo não direcionado.

Exemplo:

Se A está conectado a B, C e D:

\[
degree(A)=3
\]

Em grafos direcionados, distinguimos:

- In-degree: quantidade de arestas que chegam.
- Out-degree: quantidade de arestas que saem.

## 9.4 Caminhos e ciclos

**Path:** sequência de vértices conectados.

**Cycle:** caminho que começa e termina no mesmo vértice, sem repetir outros vértices quando se trata de um ciclo simples.

## 9.5 Busca em Grafos

### BFS — Breadth-First Search

Busca em largura.

Explora primeiro os vizinhos mais próximos e depois avança para níveis seguintes.

Aplicações:

- Menor caminho em grafos não ponderados.
- Busca em redes.
- Exploração de estados.

### DFS — Depth-First Search

Busca em profundidade.

Explora um caminho até onde for possível antes de voltar e tentar outro.

Aplicações:

- Detecção de ciclos.
- Ordenação topológica.
- Exploração de grafos.
- Componentes conexas.

## 9.6 Shortest Path — Menor Caminho

Algoritmos importantes:

- Dijkstra: menor caminho com pesos não negativos.
- Bellman-Ford: aceita pesos negativos, desde que não haja ciclo negativo alcançável relevante para o caminho.
- Floyd-Warshall: encontra caminhos mínimos entre todos os pares de vértices.

## 9.7 Aplicações em TI

- Redes de computadores.
- GPS e mapas.
- Redes sociais.
- Sistemas de recomendação.
- Dependências entre serviços.
- Rotas e logística.
- Análise de relacionamentos.

---

# 10. TREES — ÁRVORES

## 10.1 O que é uma árvore?

Uma árvore é um tipo especial de grafo que é conexo e não possui ciclos.

Em uma árvore não direcionada com \(n\) vértices:

\[
E=n-1
\]

Onde E representa a quantidade de arestas.

## 10.2 Conceitos principais

| Termo | Significado |
|---|---|
| Root | Raiz |
| Parent | Pai |
| Child | Filho |
| Leaf | Nó folha |
| Depth | Profundidade |
| Height | Altura |
| Subtree | Subárvore |
| Sibling | Nós irmãos |

## 10.3 Binary Tree — Árvore Binária

Uma árvore binária é aquela em que cada nó possui no máximo dois filhos.

- Filho esquerdo.
- Filho direito.

## 10.4 Binary Search Tree — BST

Árvore binária de busca.

Regra básica:

- Valores menores ficam à esquerda.
- Valores maiores ficam à direita.

Isso permite realizar buscas e inserções de maneira eficiente quando a árvore está equilibrada.

## 10.5 Tree Traversal — Percursos

**Preorder:**

1. Raiz.
2. Esquerda.
3. Direita.

**Inorder:**

1. Esquerda.
2. Raiz.
3. Direita.

**Postorder:**

1. Esquerda.
2. Direita.
3. Raiz.

**Level Order:** percorre a árvore por níveis, normalmente utilizando uma fila.

## 10.6 Aplicações

- Estruturas de dados.
- Sistemas de arquivos.
- Bancos de dados.
- Compiladores.
- Árvores de decisão.
- Indexação.
- Representação de hierarquias.

---

# 11. RECURRENCE RELATIONS — RELAÇÕES DE RECORRÊNCIA

## 11.1 O que é recorrência?

Uma relação de recorrência define uma sequência utilizando valores anteriores.

Exemplo:

\[
a_n=a_{n-1}+2
\]

Com:

\[
a_0=1
\]

A sequência será:

\[
1,3,5,7,9,\ldots
\]

## 11.2 Sequência de Fibonacci

A sequência de Fibonacci é definida por:

\[
F_0=0,\quad F_1=1
\]

\[
F_n=F_{n-1}+F_{n-2}
\]

Resultado:

\[
0,1,1,2,3,5,8,13,21,\ldots
\]

## 11.3 Recorrência em algoritmos

Muitos algoritmos utilizam relações de recorrência para descrever seu tempo de execução.

Exemplo:

\[
T(n)=T(n-1)+1
\]

Representa um processo que reduz o problema em uma unidade a cada chamada, adicionando trabalho constante.

Outro exemplo:

\[
T(n)=2T(n/2)+n
\]

Essa recorrência aparece em algoritmos de divisão e conquista, como o Merge Sort.

## 11.4 Teorema Mestre (Master Theorem)

É uma ferramenta para analisar certas recorrências da forma:

\[
T(n)=aT(n/b)+f(n)
\]

Onde:

- \(a\): quantidade de subproblemas.
- \(b\): fator de redução do tamanho.
- \(f(n)\): trabalho realizado fora das chamadas recursivas.

Exemplo:

\[
T(n)=2T(n/2)+n
\]

Nesse caso:

\[
T(n)=O(n\log n)
\]

Esse é o tempo de execução assintótico do Merge Sort.

---

# 12. NUMBER THEORY — TEORIA DOS NÚMEROS

A teoria dos números estuda propriedades dos números inteiros.

É muito importante para criptografia, segurança e algoritmos.

## 12.1 Divisibilidade

Um número a divide b quando existe um inteiro k tal que:

\[
b=ak
\]

Representação:

\[
a\mid b
\]

Exemplo:

\[
3\mid12
\]

Pois:

\[
12=3\times4
\]

## 12.2 Números primos

Um número primo é um inteiro maior que 1 que possui exatamente dois divisores positivos: 1 e ele mesmo.

Exemplos:

\[
2,3,5,7,11,13,17
\]

## 12.3 Greatest Common Divisor — MDC

O máximo divisor comum é o maior número que divide dois ou mais números.

Exemplo:

\[
MDC(12,18)=6
\]

## 12.4 Algoritmo de Euclides

Método eficiente para calcular o MDC.

\[
MDC(a,b)=MDC(b,a\bmod b)
\]

Exemplo:

\[
MDC(48,18)
\]

\[
48\bmod18=12
\]

\[
18\bmod12=6
\]

\[
12\bmod6=0
\]

Resultado:

\[
MDC(48,18)=6
\]

## 12.5 Least Common Multiple — MMC

O mínimo múltiplo comum pode ser calculado por:

\[
MMC(a,b)=\frac{|a\cdot b|}{MDC(a,b)}
\]

Exemplo:

\[
MMC(12,18)=\frac{12\times18}{6}=36
\]

## 12.6 Modular Arithmetic — Aritmética Modular

A aritmética modular trabalha com restos de divisões.

Exemplo:

\[
17\bmod5=2
\]

Pois:

\[
17=5\times3+2
\]

É muito utilizada em criptografia, hashes, ciclos e algoritmos.

## 12.7 Aplicações em criptografia

A teoria dos números é uma das bases matemáticas da criptografia RSA.

O RSA utiliza propriedades de números primos, fatoração e aritmética modular.

---

# 13. BOOLEAN ALGEBRA — ÁLGEBRA BOOLEANA

A Álgebra Booleana trabalha com valores binários:

\[
0=\text{Falso}
\]

\[
1=\text{Verdadeiro}
\]

É fundamental para circuitos digitais e programação.

## 13.1 Operações básicas

| Operação | Símbolo | Exemplo |
|---|---|---|
| AND | \(\land\) | \(1\land1=1\) |
| OR | \(\lor\) | \(1\lor0=1\) |
| NOT | \(\neg\) | \(\neg1=0\) |
| XOR | \(\oplus\) | \(1\oplus1=0\) |

## 13.2 Leis de Álgebra Booleana

**Identidade:**

\[
A\land1=A
\]

\[
A\lor0=A
\]

**Dominação:**

\[
A\land0=0
\]

\[
A\lor1=1
\]

**Idempotência:**

\[
A\land A=A
\]

\[
A\lor A=A
\]

**Complemento:**

\[
A\land\neg A=0
\]

\[
A\lor\neg A=1
\]

**De Morgan:**

\[
\neg(A\land B)=\neg A\lor\neg B
\]

\[
\neg(A\lor B)=\neg A\land\neg B
\]

## 13.3 Aplicação em programação

```python
usuario_ativo = True
senha_correta = True
bloqueado = False

acesso = usuario_ativo and senha_correta and not bloqueado

print(acesso)
```

---

# 14. APLICAÇÕES EM COMPUTER SCIENCE

A Matemática Discreta aparece em diversos fundamentos da computação.

| Conteúdo | Aplicação |
|---|---|
| Lógica | Condições e validações |
| Conjuntos | Consultas e filtros |
| Relações | Bancos de dados |
| Funções | Programação funcional |
| Indução | Prova de correção de algoritmos |
| Combinatória | Contagem de possibilidades |
| Grafos | Redes e rotas |
| Árvores | Estruturas de dados |
| Recorrência | Algoritmos recursivos |
| Teoria dos números | Criptografia |
| Álgebra Booleana | Circuitos e sistemas digitais |

---

# 15. EXERCÍCIOS RESOLVIDOS

## Exercício 15.1 — Operadores Lógicos

**Questão:**

Considere:

\[
p=V,\quad q=F
\]

Calcule:

a) \(p\land q\)

b) \(p\lor q\)

c) \(\neg p\)

d) \(p\rightarrow q\)

**Solução:**

a) \(V\land F=F\)

b) \(V\lor F=V\)

c) \(\neg V=F\)

d) \(V\rightarrow F=F\)

**Resposta:**

\[
F,\quad V,\quad F,\quad F
\]

## Exercício 15.2 — Conjuntos

**Questão:**

Dados:

\[
A=\{1,2,3,4,5\}
\]

\[
B=\{4,5,6,7\}
\]

Calcule:

a) \(A\cup B\)

b) \(A\cap B\)

c) \(A-B\)

**Solução:**

a)

\[
A\cup B=\{1,2,3,4,5,6,7\}
\]

b)

\[
A\cap B=\{4,5\}
\]

c)

\[
A-B=\{1,2,3\}
\]

## Exercício 15.3 — Análise Combinatória

**Questão:**

Quantas maneiras existem de escolher 3 pessoas entre 5, sem considerar a ordem?

**Solução:**

Como a ordem não importa, usamos combinação:

\[
C(n,p)=\frac{n!}{p!(n-p)!}
\]

\[
C(5,3)=\frac{5!}{3!2!}
\]

\[
=\frac{120}{6\times2}
\]

\[
=\frac{120}{12}=10
\]

**Resposta: 10 combinações.**

## Exercício 15.4 — Teoria dos Números

**Questão:**

Calcule:

\[
MDC(48,18)
\]

**Solução:**

\[
48=18\times2+12
\]

\[
18=12\times1+6
\]

\[
12=6\times2+0
\]

**Resposta:**

\[
MDC(48,18)=6
\]

## Exercício 15.5 — Grafos

**Questão:**

Um grafo não direcionado possui 5 vértices e 4 arestas.

Ele pode ser uma árvore?

**Solução:**

Uma árvore com \(n\) vértices possui:

\[
E=n-1
\]

Para 5 vértices:

\[
E=5-1=4
\]

Portanto, a quantidade de arestas é compatível com uma árvore.

**Atenção:** ter \(n-1\) arestas não é suficiente, isoladamente, para garantir que seja uma árvore. Também é necessário que o grafo seja conexo e não tenha ciclos.

---

# 16. RESUMO DE FÓRMULAS

## Lógica

| Conceito | Fórmula |
|---|---|
| Negação | \(\neg p\) |
| AND | \(p\land q\) |
| OR | \(p\lor q\) |
| XOR | \(p\oplus q\) |
| Implicação | \(p\rightarrow q\) |
| Bicondicional | \(p\leftrightarrow q\) |
| Quantificador universal | \(\forall x\) |
| Quantificador existencial | \(\exists x\) |

## Conjuntos

| Conceito | Fórmula |
|---|---|
| União | \(A\cup B\) |
| Interseção | \(A\cap B\) |
| Diferença | \(A-B\) |
| Produto cartesiano | \(A\times B\) |
| Conjunto das partes | \(|P(A)|=2^n\) |
| Inclusão-exclusão | \(|A\cup B|=|A|+|B|-|A\cap B|\) |

## Combinatória

| Conceito | Fórmula |
|---|---|
| Fatorial | \(n!\) |
| Permutação | \(P(n)=n!\) |
| Arranjo | \(A(n,p)=\frac{n!}{(n-p)!}\) |
| Combinação | \(C(n,p)=\frac{n!}{p!(n-p)!}\) |
| Princípio da contagem | \(m\times n\) |

## Grafos e Árvores

| Conceito | Fórmula |
|---|---|
| Representação de grafo | \(G=(V,E)\) |
| Árvore não direcionada | \(E=V-1\) |
| Grafo completo não direcionado | \(E=\frac{n(n-1)}{2}\) |
| Soma dos graus | \(\sum degree(v)=2E\) |

## Recorrência

| Conceito | Fórmula |
|---|---|
| Fibonacci | \(F_n=F_{n-1}+F_{n-2}\) |
| Divisão e conquista | \(T(n)=aT(n/b)+f(n)\) |

## Teoria dos Números

| Conceito | Fórmula |
|---|---|
| MDC | \(MDC(a,b)=MDC(b,a\bmod b)\) |
| MMC | \(MMC(a,b)=\frac{|ab|}{MDC(a,b)}\) |
| Módulo | \(a\bmod b\) |

---

# 17. PYTHON — PRÁTICA DE MATEMÁTICA DISCRETA

Python permite experimentar muitos conceitos de Matemática Discreta.

## 17.1 Lógica

```python
p = True
q = False

print(p and q)
print(p or q)
print(not p)
print(p != q)  # XOR para valores booleanos
```

## 17.2 Conjuntos

```python
A = {1, 2, 3, 4, 5}
B = {4, 5, 6, 7}

print(A | B)  # União
print(A & B)  # Interseção
print(A - B)  # Diferença
print(A ^ B)  # Diferença simétrica
```

## 17.3 Combinatória

```python
import math

# Fatorial
print(math.factorial(5))

# Combinação: escolher 3 entre 5
combinacoes = math.comb(5, 3)

# Permutação de 3 elementos distintos
permutacoes = math.perm(3, 3)

print(combinacoes)
print(permutacoes)
```

## 17.4 MDC e MMC

```python
import math

print(math.gcd(48, 18))

def mmc(a, b):
    if a == 0 or b == 0:
        return 0

    return abs(a * b) // math.gcd(a, b)

print(mmc(12, 18))
```

## 17.5 Fibonacci

```python
def fibonacci(n):
    if n <= 0:
        return []

    sequencia = [0]

    if n == 1:
        return sequencia

    sequencia.append(1)

    for i in range(2, n):
        sequencia.append(
            sequencia[i - 1] + sequencia[i - 2]
        )

    return sequencia

print(fibonacci(10))
```

## 17.6 Grafos com NetworkX

Instalação:

```bash
pip install networkx matplotlib
```

Código:

```python
import networkx as nx
import matplotlib.pyplot as plt

G = nx.Graph()

G.add_edges_from([
    ("A", "B"),
    ("A", "C"),
    ("B", "D"),
    ("C", "D")
])

print("Vértices:", list(G.nodes()))
print("Arestas:", list(G.edges()))

print("Caminho mínimo:", nx.shortest_path(G, "A", "D"))

nx.draw(
    G,
    with_labels=True,
    node_size=1500
)

plt.show()
```

---

# 18. PROJETOS PRÁTICOS

## Projeto 1 — Calculadora Lógica

Criar um programa que receba proposições e calcule:

- AND.
- OR.
- NOT.
- XOR.
- Implicação.
- Tabelas-verdade.

**Tecnologias:** Python.

## Projeto 2 — Gerenciador de Conjuntos

Criar uma aplicação que permita:

- Criar conjuntos.
- Adicionar elementos.
- Remover elementos.
- Calcular união.
- Calcular interseção.
- Calcular diferença.

**Tecnologias:** Python.

## Projeto 3 — Gerador de Senhas e Combinações

Criar um programa que calcule a quantidade de combinações possíveis de senhas e gere exemplos.

Estudar:

- Fatorial.
- Arranjos.
- Combinações.
- Princípio fundamental da contagem.

**Tecnologias:** Python.

## Projeto 4 — Visualizador de Grafos

Criar uma aplicação que permita:

- Adicionar vértices.
- Criar conexões.
- Visualizar grafos.
- Encontrar caminhos.
- Calcular o grau dos vértices.

**Tecnologias:** Python e NetworkX.

## Projeto 5 — Algoritmos de Busca

Implementar:

- BFS.
- DFS.
- Dijkstra.
- Busca em árvores.

**Tecnologias:** Python.

## Projeto 6 — Analisador de Algoritmos Recursivos

Criar programas para comparar:

- Fibonacci recursivo.
- Fibonacci iterativo.
- Busca binária.
- Merge Sort.

Analisar o crescimento do tempo de execução.

---

# 19. CHECKLIST DE APRENDIZADO

## Lógica Matemática

- [ ] Entendo proposições.
- [ ] Conheço AND, OR, NOT e XOR.
- [ ] Entendo implicação e bicondicional.
- [ ] Sei montar tabelas-verdade.
- [ ] Entendo tautologia e contradição.
- [ ] Conheço as leis de De Morgan.
- [ ] Entendo predicados e quantificadores.

## Conjuntos e Relações

- [ ] Entendo conjuntos e cardinalidade.
- [ ] Sei calcular união e interseção.
- [ ] Sei calcular diferença e complemento.
- [ ] Entendo subconjuntos.
- [ ] Entendo produto cartesiano.
- [ ] Conheço relações e suas propriedades.
- [ ] Entendo domínio, contradomínio e imagem.
- [ ] Conheço funções injetoras, sobrejetoras e bijetoras.

## Demonstrações

- [ ] Entendo demonstração direta.
- [ ] Entendo prova por contradição.
- [ ] Entendo contraposição.
- [ ] Sei aplicar indução matemática.

## Combinatória

- [ ] Sei calcular fatoriais.
- [ ] Entendo permutação.
- [ ] Entendo arranjo.
- [ ] Entendo combinação.
- [ ] Sei aplicar o princípio fundamental da contagem.
- [ ] Conheço inclusão e exclusão.

## Grafos e Árvores

- [ ] Entendo vértices e arestas.
- [ ] Conheço grafos direcionados e não direcionados.
- [ ] Entendo grafos ponderados.
- [ ] Sei calcular o grau de um vértice.
- [ ] Entendo caminhos e ciclos.
- [ ] Sei explicar BFS e DFS.
- [ ] Conheço Dijkstra.
- [ ] Entendo árvores e árvores binárias.
- [ ] Conheço os percursos de árvores.

## Recorrência e Teoria dos Números

- [ ] Entendo relações de recorrência.
- [ ] Conheço Fibonacci.
- [ ] Entendo o Teorema Mestre.
- [ ] Sei calcular MDC e MMC.
- [ ] Entendo números primos.
- [ ] Entendo aritmética modular.

## Álgebra Booleana e Programação

- [ ] Entendo operações booleanas.
- [ ] Sei simplificar expressões booleanas.
- [ ] Consigo aplicar lógica em Python.
- [ ] Consigo manipular conjuntos em Python.
- [ ] Consigo implementar algoritmos de grafos.
- [ ] Concluí pelo menos dois projetos.

---

# 20. ORDEM RECOMENDADA DE ESTUDO

| Etapa | Conteúdo | Prioridade |
|---|---|---|
| 1 | Propositional Logic | Fundamental |
| 2 | Predicate Logic | Fundamental |
| 3 | Sets | Fundamental |
| 4 | Relations and Functions | Fundamental |
| 5 | Proof Techniques | Alta |
| 6 | Combinatorics | Alta |
| 7 | Graph Theory | Muito alta |
| 8 | Trees | Muito alta |
| 9 | Recurrence Relations | Alta |
| 10 | Number Theory | Alta |
| 11 | Boolean Algebra | Alta |
| 12 | Python Applications | Prática |

**Estimativa de estudo:** 30–45 horas para construir uma boa base, com exercícios e prática em programação.

---

# 📚 RECURSOS PARA APRENDER

1. **MIT OpenCourseWare — Mathematics for Computer Science:** material acadêmico de matemática discreta.
2. **Khan Academy — Discrete Mathematics:** fundamentos matemáticos.
3. **TrevTutor — Discrete Mathematics:** explicações e exercícios.
4. **Book of Proof — Richard Hammack:** demonstrações matemáticas.
5. **Discrete Mathematics and Its Applications — Kenneth Rosen:** livro de referência.
6. **VisuAlgo:** visualização de algoritmos e estruturas de dados.
7. **NetworkX Documentation:** documentação para trabalhar com grafos em Python.

---

# 🎯 OBJETIVO FINAL

Ao concluir este módulo, você deverá conseguir:

- Raciocinar utilizando lógica matemática.
- Criar e interpretar tabelas-verdade.
- Trabalhar com conjuntos, relações e funções.
- Realizar demonstrações matemáticas básicas.
- Resolver problemas de combinatória.
- Entender grafos, árvores e algoritmos de busca.
- Compreender recorrência e análise de algoritmos.
- Trabalhar com teoria dos números e aritmética modular.
- Aplicar conceitos de Matemática Discreta em Python.

**Próximos módulos do roadmap:**

- `0.5 — Mathematics for Algorithms`
- `0.6 — Mathematics for Artificial Intelligence`
- `0.7 — Python Mathematical Tools`

> **Regra de estudo:** pratique a lógica, resolva problemas no papel e implemente os conceitos em Python. Matemática Discreta fica muito mais fácil quando você conecta cada conceito a um problema real de programação.

**Última atualização:** Novembro de 2026  
**Versão:** 1.0 — Guia Completo