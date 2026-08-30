2️⃣ MATRIZES
O que é uma Matriz?

Uma matriz é uma tabela retangular de números, organizada em linhas e colunas.

Matriz 3×2 (3 linhas, 2 colunas):

┌         ┐
│ 1   2   │
│ 3   4   │
│ 5   6   │
└         ┘

Notação: A = 
┌         ┐
│ 1   2   │  ← Linha 1
│ 3   4   │  ← Linha 2
│ 5   6   │  ← Linha 3
└         ┘
 ↑   ↑
 Col Col
 1   2
Componentes
A = ┌ 1  2  3 ┐
    │ 4  5  6 │
    │ 7  8  9 │
    └         ┘

A[1,2] = 2  (linha 1, coluna 2)
A[2,3] = 6  (linha 2, coluna 3)
A[3,1] = 7  (linha 3, coluna 1)

Dimensão: 3×3 (quadrada!)
Tipos Especiais de Matrizes
Matriz Identidade
Semelhante ao "1" da multiplicação
Se multiplicar qualquer matriz por ela, não muda!

I₂ = ┌ 1  0 ┐
     │ 0  1 │
     └     ┘

I₃ = ┌ 1  0  0 ┐
     │ 0  1  0 │
     │ 0  0  1 │
     └         ┘
Matriz Zero
Tudo é zero
0 = ┌ 0  0 ┐
    │ 0  0 │
    └     ┘
Matriz Diagonal
Só números na diagonal
D = ┌ 2  0  0 ┐
    │ 0  5  0 │
    │ 0  0  8 │
    └         ┘
✏️ Exercício 2.1: Identificar Matrizes
Qual é a matriz identidade 2×2?

A) ┌ 1  0 ┐     ← CORRETA!
   │ 0  1 │
   └     ┘

B) ┌ 1  1 ┐
   │ 1  1 │
   └     ┘

C) ┌ 2  0 ┐
   │ 0  2 │
   └     ┘
Operações com Matrizes
1. Adição de Matrizes
A = ┌ 1  2 ┐     B = ┌ 5  6 ┐
    │ 3  4 │         │ 7  8 │
    └     ┘          └     ┘

A + B = ┌ 1+5  2+6 ┐ = ┌ 6   8 ┐
        │ 3+7  4+8 │   │ 10  12 │
        └         ┘   └       ┘

⚠️ Importante: Matrizes devem ter mesma dimensão!
2. Multiplicação por Escalar
A = ┌ 1  2 ┐
    │ 3  4 │
    └     ┘

2 × A = ┌ 2×1  2×2 ┐ = ┌ 2   4 ┐
        │ 2×3  2×4 │   │ 6   8 │
        └         ┘   └     ┘

Multiplica TODOS os elementos!
Multiplicação de Matrizes (A Parte Mais Legal!)
Ideia Básica

Para multiplicar A × B, cada elemento da linha em A se multiplica com a coluna correspondente em B.

A = ┌ 1  2 ┐     B = ┌ 5 ┐
    │ 3  4 │         │ 6 │
    └     ┘          └   ┘

Multiplicar linha 1 de A com coluna 1 de B:
(1×5) + (2×6) = 5 + 12 = 17

Resultado: ┌ 17 ┐
           │ ?  │
           └    ┘
Exemplo Completo (2×2 × 2×2)
A = ┌ 1  2 ┐     B = ┌ 5  6 ┐
    │ 3  4 │         │ 7  8 │
    └     ┘          └     ┘

Passo 1: Linha 1 de A × Coluna 1 de B
(1×5) + (2×7) = 5 + 14 = 19

Passo 2: Linha 1 de A × Coluna 2 de B
(1×6) + (2×8) = 6 + 16 = 22

Passo 3: Linha 2 de A × Coluna 1 de B
(3×5) + (4×7) = 15 + 28 = 43

Passo 4: Linha 2 de A × Coluna 2 de B
(3×6) + (4×8) = 18 + 32 = 50

Resultado:
A × B = ┌ 19  22 ┐
        │ 43  50 │
        └       ┘
Visualização Passo a Passo
       ┌ 5  6 ┐
       │ 7  8 │
       └     ┘
        ↑  ↑
┌ 1 2 ┐ |  |
│     │-+-+-→ 1×5 + 2×7 = 19
│ 3 4 │ |  |
└     ┘ └──┘
   |
   └──────────→ 3×5 + 4×7 = 43
⚠️ Regra Importante
A (3×2) × B (2×4) = C (3×4)
      ↑       ↑
      Esses devem ser iguais!
      
(linhas de B) = (colunas de A)
✏️ Exercício 2.2: Multiplicação de Matrizes
A = ┌ 2  1 ┐     B = ┌ 1  0 ┐
    │ 3  2 │         │ 2  1 │
    └     ┘          └     ┘

Calcule A × B:

Elemento [1,1]: (2×1) + (1×2) = 2 + 2 = 4
Elemento [1,2]: (2×0) + (1×1) = 0 + 1 = 1
Elemento [2,1]: (3×1) + (2×2) = 3 + 4 = 7
Elemento [2,2]: (3×0) + (2×1) = 0 + 2 = 2

A × B = ┌ 4  1 ┐
        │ 7  2 │
        └     ┘
Transposição de Matriz

Transposição é "virar a matriz de lado" - linhas viram colunas!

A = ┌ 1  2  3 ┐
    │ 4  5  6 │
    └         ┘

A^T = ┌ 1  4 ┐  (Lê-se "A transposta")
      │ 2  5 │
      │ 3  6 │
      └     ┘

Regra: A[i,j]^T = A[j,i]

Visualmente:

Original 2×3:      Transposta 3×2:
Linhas→            Colunas→
1 2 3              1 4
4 5 6              2 5
                   3 6
✏️ Exercício 2.3: Transposição
M = ┌ 1   2  3 ┐
    │ 4   5  6 │
    │ 7   8  9 │
    └         ┘

M^T = ┌ 1  4  7 ┐
      │ 2  5  8 │
      │ 3  6  9 │
      └         ┘