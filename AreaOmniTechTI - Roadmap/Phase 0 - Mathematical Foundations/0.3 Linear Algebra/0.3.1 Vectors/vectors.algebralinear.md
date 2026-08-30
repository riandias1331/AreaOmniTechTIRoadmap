# 1️⃣ VETORES

## O que é um Vetor?

Um vetor é uma **lista ordenada de números**. Geometricamente, podemos pensá-lo como uma seta com direção, sentido e comprimento em um espaço n-dimensional.

### Representação Visual (Espaço 2D)

```text
        ↑ y
        |
        |   (3, 2)
        |    /
        |   /
        |  /
        | /
        |/________→ x
        0   1   2   3
$$v = (3, 2)$$Notação MatemáticaUm vetor pode ser escrito na forma de vetor coluna ou vetor linha:$$\text{Vetor coluna: } v = \begin{bmatrix} 3 \\ 2 \\ 1 \end{bmatrix} \qquad \text{Vetor linha: } v = \begin{bmatrix} 3 & 2 & 1 \end{bmatrix}$$Ambas as formas contêm os mesmos elementos, diferindo apenas na sua orientação matricial.Componentes de um VetorDado o vetor $v = \begin{bmatrix} 5 & 3 & 2 \end{bmatrix}$:$5 \leftarrow$ primeira componente ($v_1$)$3 \leftarrow$ segunda componente ($v_2$)$2 \leftarrow$ terceira componente ($v_3$)Dimensão: $3$ (pois possui 3 elementos/componentes).✏️ Exercício 1.1: Identificar VetoresQuais das opções abaixo são vetores?A) $(2, 4, 6, 8) \quad \rightarrow \quad$ VETOR (possui 4 componentes ordenadas)B) Uma lista de e-mails $\quad \rightarrow \quad$ NÃO é vetor (dados não numéricos)C) $[0, -5, 10] \quad \rightarrow \quad$ VETOR (possui 3 componentes ordenadas)D) Meu nome $\quad \rightarrow \quad$ NÃO é vetor (dado textual)Resposta: Apenas as alternativas A e C representam vetores.Operações com Vetores1. Adição de VetoresRealiza-se a soma elemento a elemento (componente por componente):Dados $v = \begin{bmatrix} 3 & 2 \end{bmatrix}$ e $w = \begin{bmatrix} 1 & 4 \end{bmatrix}$:$$v + w = \begin{bmatrix} 3+1 & 2+4 \end{bmatrix} = \begin{bmatrix} 4 & 6 \end{bmatrix}$$Plaintext    (4,6) ← Resultado (v + w)
      /|
     / |
(1,4) · 
    / /
   / (3,2)
  /
(0,0)
2. Subtração de VetoresSubtrai-se componente por componente:Dados $v = \begin{bmatrix} 5 & 3 \end{bmatrix}$ e $w = \begin{bmatrix} 2 & 1 \end{bmatrix}$:$$v - w = \begin{bmatrix} 5-2 & 3-1 \end{bmatrix} = \begin{bmatrix} 3 & 2 \end{bmatrix}$$3. Multiplicação por Escalar (Número Real)Multiplica-se cada componente do vetor pelo número escalar.Dado $v = \begin{bmatrix} 2 & 3 \end{bmatrix}$:$$2 \cdot v = \begin{bmatrix} 2 \cdot 2 & 2 \cdot 3 \end{bmatrix} = \begin{bmatrix} 4 & 6 \end{bmatrix}$$$$-1 \cdot v = \begin{bmatrix} -1 \cdot 2 & -1 \cdot 3 \end{bmatrix} = \begin{bmatrix} -2 & -3 \end{bmatrix} \quad \text{(Inverte o sentido!)}$$Interpretação Geométrica:Dado o vetor base $v = \begin{bmatrix} 1 & 1 \end{bmatrix}$:$2 \cdot v = \begin{bmatrix} 2 & 2 \end{bmatrix} \quad \rightarrow \quad$ Dobra o tamanho (mesmo sentido)$0.5 \cdot v = \begin{bmatrix} 0.5 & 0.5 \end{bmatrix} \quad \rightarrow \quad$ Reduz o tamanho pela metade$-v = \begin{bmatrix} -1 & -1 \end{bmatrix} \quad \rightarrow \quad$ Mesmo tamanho, sentido oposto✏️ Exercício 1.2: Operações BásicasDados os vetores $v = \begin{bmatrix} 2 & 3 & 1 \end{bmatrix}$ e $w = \begin{bmatrix} 1 & 0 & 2 \end{bmatrix}$, resolva:a) $v + w = \begin{bmatrix} 2+1 & 3+0 & 1+2 \end{bmatrix} = \begin{bmatrix} 3 & 3 & 3 \end{bmatrix}$b) $v - w = \begin{bmatrix} 2-1 & 3-0 & 1-2 \end{bmatrix} = \begin{bmatrix} 1 & 3 & -1 \end{bmatrix}$c) $3 \cdot v = \begin{bmatrix} 3 \cdot 2 & 3 \cdot 3 & 3 \cdot 1 \end{bmatrix} = \begin{bmatrix} 6 & 9 & 3 \end{bmatrix}$Produto Escalar (Dot Product)O produto escalar multiplica as componentes correspondentes de dois vetores e soma os resultados, gerando um número escalar.Dados $v = \begin{bmatrix} 2 & 3 \end{bmatrix}$ e $w = \begin{bmatrix} 1 & 4 \end{bmatrix}$:$$v \cdot w = (2 \cdot 1) + (3 \cdot 4) = 2 + 12 = 14$$Definição Formal:Para $v = \begin{bmatrix} a & b & c \end{bmatrix}$ e $w = \begin{bmatrix} x & y & z \end{bmatrix}$:$$v \cdot w = ax + by + cz$$Aplicações:Mede o grau de alinhamento entre dois vetores.Se $v \cdot w = 0$, os vetores são ortogonais (perpendiculares) entre si.Conceito fundamental em Machine Learning e Regressão Linear.✏️ Exercício 1.3: Produto EscalarExemplo:Dados $u = \begin{bmatrix} 1 & 2 & 3 \end{bmatrix}$ e $v = \begin{bmatrix} 4 & 5 & 6 \end{bmatrix}$:$$u \cdot v = (1 \cdot 4) + (2 \cdot 5) + (3 \cdot 6) = 4 + 10 + 18 = 32$$Sua vez:Calcule o produto escalar entre $a = \begin{bmatrix} 2 & 0 & 1 \end{bmatrix}$ e $b = \begin{bmatrix} 3 & 1 & 4 \end{bmatrix}$:$$a \cdot b = (2 \cdot 3) + (0 \cdot 1) + (1 \cdot 4) = 6 + 0 + 4 = 10$$Magnitude (Comprimento) de um VetorA magnitude representa o comprimento geométrico do vetor, indicada por $\Vert{}v\Vert{}$.Para $v = \begin{bmatrix} 3 & 4 \end{bmatrix}$:$$\Vert{}v\Vert{} = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$$Fórmula Geral:Para um vetor $v = \begin{bmatrix} a & b & c \end{bmatrix}$:$$\Vert{}v\Vert{} = \sqrt{a^2 + b^2 + c^2}$$Aplicação do Teorema de Pitágoras:Plaintext        |
      4 |    (3,4)
        |    /|
        |   / |
        |  /  | 4
        | /   |
        |/____|
        3   
$$\text{Hipotenusa}^2 = 3^2 + 4^2 \implies \|v\| = \sqrt{25} = 5$$✏️ Exercício 1.4: MagnitudeCalcule a magnitude do vetor $v = \begin{bmatrix} 1 & 2 & 2 \end{bmatrix}$:$$\|v\| = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3$$






















1️⃣ VETORES
O que é um Vetor?

Um vetor é uma lista ordenada de números. Pense nele como uma seta em um espaço.

Representação Visual
Vetor em 2D:
        ↑ y
        |
        | (3,2)
        |   /
        |  /
        | /
        |/________→ x
        0  1  2  3

Vetor = (3, 2)
Notação Matemática
Vetor coluna:       Vetor linha:
┌   ┐               v = [3  2  1]
│ 3 │
│ 2 │
│ 1 │
└   ┘

Ambos representam os mesmos números, só orientação diferente
Componentes de um Vetor
Vetor v = [5, 3, 2]

5 ← primeira componente (v₁)
3 ← segunda componente (v₂)  
2 ← terceira componente (v₃)

Dimensão: 3 (tem 3 números)
✏️ Exercício 1.1: Identificar Vetores

Qual é o vetor?

A) (2, 4, 6, 8)        ← VETOR (4 componentes)
B) Uma lista de emails ← NÃO é vetor
C) [0, -5, 10]         ← VETOR (3 componentes)
D) Meu nome            ← NÃO é vetor

Resposta: A e C são vetores
Operações com Vetores
1. Adição de Vetores

Ideia: Soma componente por componente

v = [3, 2]
w = [1, 4]

v + w = [3+1, 2+4] = [4, 6]
        ↑    ↑
    somamos cada posição

Visualmente:

    (4,6) ← Resultado
      /|
     / |
(1,4) ·  
    / /
   / (3,2)
  /
(0,0)
2. Subtração de Vetores
v = [5, 3]
w = [2, 1]

v - w = [5-2, 3-1] = [3, 2]
3. Multiplicação por Escalar (número)

Ideia: Multiplicar cada componente pelo número

v = [2, 3]
2 × v = [2×2, 2×3] = [4, 6]
      ↑ escalar (número simples)

-1 × v = [-2, -3]  (inverte a direção!)

Geometricamente:

Vetor original:  v = [1, 1]

2 × v = [2, 2]   ← Fica 2x maior, mesma direção
0.5 × v = [0.5, 0.5] ← Fica menor
-v = [-1, -1]    ← Aponta ao contrário
✏️ Exercício 1.2: Operações Básicas

Resolva:

v = [2, 3, 1] e w = [1, 0, 2]
a) v + w = ?
b) v - w = ?
c) 3 × v = ?

Solução:

a) v + w = [2+1, 3+0, 1+2] = [3, 3, 3]
b) v - w = [2-1, 3-0, 1-2] = [1, 3, -1]
c) 3×v = [3×2, 3×3, 3×1] = [6, 9, 3]
Produto Escalar (Dot Product)

Ideia: Multiplicar componentes correspondentes e somar tudo

v = [2, 3]
w = [1, 4]

v · w = (2×1) + (3×4)
      = 2 + 12
      = 14

Mais formal:

v = [a, b, c]
w = [x, y, z]

v · w = ax + by + cz

Para que serve?

Mede o "alinhamento" entre vetores
Se v·w = 0, os vetores são perpendiculares!
Muito usado em machine learning
✏️ Exercício 1.3: Produto Escalar
u = [1, 2, 3]
v = [4, 5, 6]

u · v = (1×4) + (2×5) + (3×6)
      = 4 + 10 + 18
      = 32

Seu turno:

a = [2, 0, 1]
b = [3, 1, 4]

a · b = ?

Resposta: (2×3) + (0×1) + (1×4) = 6 + 0 + 4 = 10
Magnitude (Comprimento) de um Vetor

Ideia: Quanto "grande" é o vetor?

v = [3, 4]

||v|| = √(3² + 4²)
      = √(9 + 16)
      = √25
      = 5

Fórmula geral:

v = [a, b, c]

||v|| = √(a² + b² + c²)

Geometricamente:

       |
     4 |    (3,4)
       |    /|
       |   / |
       |  /  | 4
       | /   |
       |/____|
       3   

Teorema de Pitágoras: 3² + 4² = 5²
✏️ Exercício 1.4: Magnitude
v = [1, 2, 2]

||v|| = √(1² + 2² + 2²)
      = √(1 + 4 + 4)
      = √9
      = 3