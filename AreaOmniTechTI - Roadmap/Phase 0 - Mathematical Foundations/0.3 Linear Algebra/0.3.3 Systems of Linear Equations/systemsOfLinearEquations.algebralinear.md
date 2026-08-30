3️⃣ SISTEMAS DE EQUAÇÕES LINEARES
O que é um Sistema Linear?

Um sistema linear é um conjunto de equações onde as variáveis aparecem apenas multiplicadas por constantes.

Exemplo simples (2 equações, 2 incógnitas):

2x + 3y = 8
x - y = 1

Objetivo: encontrar x e y que satisfazem AMBAS as equações
Representação em Formato Matricial
Método: Ax = b
Sistema original:
2x + 3y = 8
x - y = 1

Matriz A (coeficientes):
A = ┌ 2  3 ┐
    │ 1 -1 │
    └     ┘

Vetor x (incógnitas):
x = ┌ x ┐
    │ y │
    └   ┘

Vetor b (resultados):
b = ┌ 8 ┐
    │ 1 │
    └   ┘

Equação matricial: A × x = b
Matriz Aumentada
Combine A e b em uma única matriz:

[A | b] = ┌ 2  3 | 8 ┐
          │ 1 -1 | 1 │
          └       ┘
            ↑     ↑
         Matriz A  Vetor b
Método de Eliminação de Gauss

É o método mais comum para resolver sistemas lineares. Idea: transformar a matriz em forma triangular.

Exemplo Passo-a-Passo

Sistema:

2x + 3y = 8    ... (1)
x - y = 1      ... (2)

Passo 1: Matriz aumentada

┌ 2  3 | 8 ┐
│ 1 -1 | 1 │
└         ┘

Passo 2: Trocar linhas (para facilitar)

┌ 1 -1 | 1 ┐   (linha 2 vira 1)
│ 2  3 | 8 │   (linha 1 vira 2)
└         ┘

Passo 3: Eliminar x da linha 2

L2 = L2 - 2×L1

Nova L2:
[2 3 | 8] - 2×[1 -1 | 1]
= [2-2  3-(-2) | 8-2]
= [0  5 | 6]

Resultado:
┌ 1 -1 | 1 ┐
│ 0  5 | 6 │
└         ┘

Passo 4: Backsubstitution (voltar para trás)

De 0×x + 5y = 6:
y = 6/5 = 1.2

De 1×x - 1×y = 1:
x - 1.2 = 1
x = 2.2

Solução: x = 2.2, y = 1.2

Verificação:

Eq. 1: 2(2.2) + 3(1.2) = 4.4 + 3.6 = 8 ✓
Eq. 2: 2.2 - 1.2 = 1 ✓
✏️ Exercício 3.1: Resolver Sistema

Sistema:

x + 2y = 5   ... (1)
2x - y = 0   ... (2)

Matriz aumentada:

┌ 1  2 | 5 ┐
│ 2 -1 | 0 │
└         ┘

Eliminação:

L2 = L2 - 2×L1
[2 -1 | 0] - 2×[1 2 | 5]
= [0 -5 | -10]

Nova matriz:
┌ 1  2 | 5  ┐
│ 0 -5 |-10 │
└          ┘

Backsubstitution:

-5y = -10
y = 2

x + 2(2) = 5
x + 4 = 5
x = 1

Solução: x = 1, y = 2

Verificação:

x + 2y = 1 + 2(2) = 1 + 4 = 5 ✓
2x - y = 2(1) - 2 = 0 ✓
Sistema 3×3

Exemplo:

x + 2y + z = 4   ... (1)
2x - y + 2z = 5  ... (2)
x + y + z = 3    ... (3)

Matriz aumentada:

┌ 1  2  1 | 4 ┐
│ 2 -1  2 | 5 │
│ 1  1  1 | 3 │
└           ┘

Passo 1: Eliminar x das linhas 2 e 3

L2 = L2 - 2×L1:
[2 -1 2 | 5] - 2×[1 2 1 | 4] = [0 -5 0 | -3]

L3 = L3 - 1×L1:
[1 1 1 | 3] - 1×[1 2 1 | 4] = [0 -1 0 | -1]

Resultado:
┌ 1  2  1 | 4  ┐
│ 0 -5  0 |-3  │
│ 0 -1  0 |-1  │
└            ┘

Passo 2: Eliminar y da linha 3

L3 = L3 - (1/5)×L2:
[0 -1 0 | -1] - (1/5)×[0 -5 0 | -3]
= [0 -1+1 0 | -1+0.6]
= [0 0 0 | -0.4]

Resultado:
┌ 1  2  1 | 4   ┐
│ 0 -5  0 |-3   │
│ 0  0  0 |-0.4 │
└              ┘

Problema: 0 = -0.4 é FALSE! Isso significa:

✗ Sistema NÃO TEM SOLUÇÃO (inconsistente)
Tipos de Solução
1. Solução Única ✓
   Ex: x = 2, y = 3

2. Infinitas Soluções
   Ex: Qualquer ponto na reta x + y = 5

3. Nenhuma Solução ✗
   Ex: Sistema inconsistente (tipo 0 = -0.4)

Regra de Cramer determina qual é qual!
✏️ Exercício 3.2: Classificar Solução

Sistema A:

x + y = 2
2x + 2y = 4

Matriz aumentada:

┌ 1 1 | 2 ┐
│ 2 2 | 4 │
└       ┘

L2 = L2 - 2×L1:
[2 2 | 4] - 2×[1 1 | 2] = [0 0 | 0]

┌ 1 1 | 2 ┐
│ 0 0 | 0 │
└       ┘

Resultado: INFINITAS SOLUÇÕES (linhas iguais!)
4️⃣ AUTOVALORES E AUTOVETORES
O que São?

Um autovalor é um número especial. Um autovetor é um vetor especial.

Quando você multiplica uma matriz por seu autovetor, o resultado é o autovetor multiplicado por seu autovalor!

A × v = λ × v

Onde:
A = matriz
v = autovetor
λ = autovalor (lambda, letra grega)
Exemplo Intuitivo
A = ┌ 3  1 ┐
    │ 0  2 │
    └     ┘

Suponha v = ┌ 1 ┐ é autovetor
            │ 0 │
            └   ┘

A × v = ┌ 3  1 ┐ × ┌ 1 ┐ = ┌ 3 ┐
        │ 0  2 │   │ 0 │   │ 0 │
        └     ┘     └   ┘   └   ┘

        = 3 × ┌ 1 ┐ = 3 × v
              │ 0 │
              └   ┘

Logo: λ = 3 (autovalor)
      v = (1, 0) (autovetor)
Encontrar Autovalores

Usamos a equação:

det(A - λI) = 0

det = determinante
A = matriz
λ = autovalor desconhecido
I = matriz identidade
Exemplo: Matriz 2×2
A = ┌ 3  1 ┐
    │ 0  2 │
    └     ┘

Passo 1: Calcular A - λI

A - λI = ┌ 3  1 ┐ - λ ┌ 1  0 ┐
         │ 0  2 │     │ 0  1 │
         └     ┘      └     ┘

       = ┌ 3-λ   1  ┐
         │  0   2-λ │
         └        ┘

Passo 2: Calcular determinante

det(A - λI) = (3-λ)(2-λ) - (1)(0)
            = (3-λ)(2-λ)
            = 6 - 3λ - 2λ + λ²
            = λ² - 5λ + 6

Passo 3: Igualar a zero

λ² - 5λ + 6 = 0

Passo 4: Resolver (fatorar)

(λ - 2)(λ - 3) = 0
λ = 2  ou  λ = 3

Autovalores: 2 e 3
Encontrar Autovetores

Para cada autovalor, resolvemos:

(A - λI) × v = 0
Exemplo: λ₁ = 3
(A - 3I) × v = 0

┌ 3-3   1  ┐ × ┌ v₁ ┐ = ┌ 0 ┐
│  0   2-3 │   │ v₂ │   │ 0 │
└        ┘     └    ┘   └   ┘

┌ 0   1  ┐ × ┌ v₁ ┐ = ┌ 0 ┐
│ 0  -1 │   │ v₂ │   │ 0 │
└        ┘     └    ┘   └   ┘

Equações:
0×v₁ + 1×v₂ = 0  →  v₂ = 0
0×v₁ - 1×v₂ = 0  →  v₂ = 0

v₁ é livre! Escolha v₁ = 1

Autovetor para λ = 3: v = ┌ 1 ┐
                          │ 0 │
                          └   ┘
Exemplo: λ₂ = 2
(A - 2I) × v = 0

┌ 3-2   1  ┐ × ┌ v₁ ┐ = ┌ 0 ┐
│  0   2-2 │   │ v₂ │   │ 0 │
└        ┘     └    ┘   └   ┘

┌ 1   1 ┐ × ┌ v₁ ┐ = ┌ 0 ┐
│ 0   0 │   │ v₂ │   │ 0 │
└        ┘     └    ┘   └   ┘

Equação:
1×v₁ + 1×v₂ = 0  →  v₁ = -v₂

Escolha v₂ = 1, então v₁ = -1

Autovetor para λ = 2: v = ┌ -1 ┐
                          │  1 │
                          └    ┘
✏️ Exercício 4.1: Autovalores & Autovetores
A = ┌ 4  0 ┐
    │ 0  1 │
    └     ┘

Encontre autovalores:

det(A - λI) = (4-λ)(1-λ) - 0
            = 4 - 4λ - λ + λ²
            = λ² - 5λ + 4
            = (λ - 1)(λ - 4) = 0

Autovalores: λ₁ = 1, λ₂ = 4

Para λ = 4:
(A - 4I)v = 0
┌ 0  0 ┐ × ┌ v₁ ┐ = 0
│ 0 -3 │   │ v₂ │
└     ┘     └    ┘

v₂ = 0, v₁ livre

Autovetor: v = ┌ 1 ┐
              │ 0 │
              └   ┘