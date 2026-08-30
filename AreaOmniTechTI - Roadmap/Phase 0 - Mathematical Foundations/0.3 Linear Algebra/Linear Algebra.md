5️⃣ EXERCÍCIOS RESOLVIDOS
Exercício 5.1: Operações com Vetores

Questão: Dados v = [1, 2, 3] e w = [0, -1, 2], calcule:

a) 2v + w
b) v · w
c) ||v||

Solução:

a) 2v + w:

2v = 2×[1, 2, 3] = [2, 4, 6]

2v + w = [2, 4, 6] + [0, -1, 2]
       = [2+0, 4-1, 6+2]
       = [2, 3, 8]

b) v · w:

v · w = (1×0) + (2×-1) + (3×2)
      = 0 - 2 + 6
      = 4

c) ||v||:

||v|| = √(1² + 2² + 3²)
      = √(1 + 4 + 9)
      = √14
      ≈ 3.74
Exercício 5.2: Multiplicação de Matrizes

Questão: Calcule A × B

A = ┌ 1  0  2 ┐
    │ 3  1  0 │
    └         ┘

B = ┌ 1  2 ┐
    │ 0  1 │
    │ 2  0 │
    └     ┘

Solução:

Dimensões: A (2×3) × B (3×2) = C (2×2) ✓

C[1,1] = (1×1) + (0×0) + (2×2) = 1 + 0 + 4 = 5
C[1,2] = (1×2) + (0×1) + (2×0) = 2 + 0 + 0 = 2
C[2,1] = (3×1) + (1×0) + (0×2) = 3 + 0 + 0 = 3
C[2,2] = (3×2) + (1×1) + (0×0) = 6 + 1 + 0 = 7

C = ┌ 5  2 ┐
    │ 3  7 │
    └     ┘
Exercício 5.3: Sistema Linear 2×2

Questão: Resolva:

3x + 2y = 7
x - y = 2

Solução:

Matriz aumentada:
┌ 3  2 | 7 ┐
│ 1 -1 | 2 │
└       ┘

Trocar linhas:
┌ 1 -1 | 2 ┐
│ 3  2 | 7 │
└       ┘

L2 = L2 - 3×L1:
[3 2 | 7] - 3×[1 -1 | 2]
= [0 5 | 1]

┌ 1 -1 | 2 ┐
│ 0  5 | 1 │
└       ┘

Backsubstitution:
5y = 1  →  y = 0.2
x - 0.2 = 2  →  x = 2.2

Solução: x = 2.2, y = 0.2

Verificação:
3(2.2) + 2(0.2) = 6.6 + 0.4 = 7 ✓
2.2 - 0.2 = 2 ✓
Exercício 5.4: Determinante de Matriz 2×2

Questão: Calcule det(A):

A = ┌ 3  4 ┐
    │ 2  5 │
    └     ┘

Solução:

Para matriz 2×2: ┌ a  b ┐
                 │ c  d │
                 └     ┘

det = ad - bc

det(A) = (3×5) - (4×2)
       = 15 - 8
       = 7
Exercício 5.5: Sistema Linear 3×3

Questão: Resolva:

x + y + z = 6    ... (1)
2x - y + z = 3   ... (2)
x + 2y - z = 2   ... (3)

Solução:

Matriz aumentada:
┌ 1  1  1 | 6 ┐
│ 2 -1  1 | 3 │
│ 1  2 -1 | 2 │
└           ┘

L2 = L2 - 2×L1:
[2 -1 1 | 3] - 2×[1 1 1 | 6]
= [0 -3 -1 | -9]

L3 = L3 - 1×L1:
[1 2 -1 | 2] - 1×[1 1 1 | 6]
= [0 1 -2 | -4]

┌ 1  1  1 | 6  ┐
│ 0 -3 -1 |-9  │
│ 0  1 -2 |-4  │
└            ┘

L3 ↔ L2 (trocar para facilitar):
┌ 1  1  1 | 6  ┐
│ 0  1 -2 |-4  │
│ 0 -3 -1 |-9  │
└            ┘

L3 = L3 + 3×L2:
[0 -3 -1 |-9] + 3×[0 1 -2 |-4]
= [0 0 -7 |-21]

┌ 1  1  1 | 6   ┐
│ 0  1 -2 |-4   │
│ 0  0 -7 |-21  │
└             ┘

Backsubstitution:
-7z = -21  →  z = 3

y - 2(3) = -4  →  y = 2

x + 2 + 3 = 6  →  x = 1

Solução: x = 1, y = 2, z = 3

Verificação:
1 + 2 + 3 = 6 ✓
2(1) - 2 + 3 = 3 ✓
1 + 2(2) - 3 = 2 ✓
🎯 RESUMO DE FÓRMULAS
Vetores
Adição:           v + w = [v₁+w₁, v₂+w₂, ...]
Escalar:          k×v = [k×v₁, k×v₂, ...]
Produto Escalar:  v·w = v₁w₁ + v₂w₂ + ...
Magnitude:        ||v|| = √(v₁² + v₂² + ...)
Matrizes
Adição:           (A+B)[i,j] = A[i,j] + B[i,j]
Multiplicação:    (A×B)[i,j] = Σ A[i,k] × B[k,j]
Transposição:     A^T[i,j] = A[j,i]
Determinante 2×2: det = ad - bc
Sistemas Lineares
Forma matricial:  A×x = b
Gauss Elimination: Transformar em matriz triangular
Backsubstitution:  Resolver de baixo para cima
Autovalores/Autovetores
Definição:        A×v = λ×v
Encontrar λ:      det(A - λI) = 0
Encontrar v:      (A - λI)×v = 0
🧠 DICAS DE ESTUDO
✅ Faça
 Estude com papel e caneta (não só na tela!)
 Faça os exercícios antes de ver a solução
 Use visualizações e desenhos
 Conecte com aplicações reais
❌ Não Faça
 Memorize fórmulas sem entender
 Pule exercícios
 Tente ir rápido demais
 Ignore o significado geométrico
💻 BONUS: NumPy (Python)

Se quiser praticar com código:

python
import numpy as np

# Vetores
v = np.array([1, 2, 3])
w = np.array([4, 5, 6])

# Operações
print(v + w)           # Adição
print(2 * v)           # Escalar
print(np.dot(v, w))    # Produto escalar
print(np.linalg.norm(v))  # Magnitude

# Matrizes
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

print(A @ B)           # Multiplicação
print(A.T)             # Transposição
print(np.linalg.det(A))  # Determinante

# Sistemas lineares
# Ax = b
# x = A^(-1) × b
A = np.array([[1, 2], [3, 4]])
b = np.array([5, 6])
x = np.linalg.solve(A, b)
print(x)

# Autovalores/Autovetores
eigenvalues, eigenvectors = np.linalg.eig(A)
print(eigenvalues)
print(eigenvectors)
📚 PRÓXIMOS PASSOS
Domine este material (15-20 horas)
Pratique exercícios (até ficar confortável)
Explore aplicações:
Gráficos de computador
Machine Learning
Física & Engenharia
Análise de dados
🎉 PARABÉNS!

Você agora entende álgebra linear! 🎊

Próximo: Cálculo (derivadas, integrais)
ou: Aplicar em Machine Learning!

Made with ❤️ for learners

Última atualização: Jan 2026 Versão: 1.0 (COMPLETA)

EOF cat /mnt/user-data/outputs/ALGEBRA_LINEAR_GUIA_COMPLETO.md | head -50 echo "" echo "✅ Guia de Álgebra Linear criado com sucesso!" echo "" wc -l /mnt/user-data/outputs/ALGEBRA_LINEAR_GUIA_COMPLETO.md