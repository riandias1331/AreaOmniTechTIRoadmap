# 📘 0.3 — LINEAR ALGEBRA
## Fundamentos de Álgebra Linear para Ciência da Computação, Data Science e Inteligência Artificial

> **Objetivo:** compreender vetores, matrizes, sistemas lineares, espaços vetoriais, transformações lineares, autovalores, autovetores e decomposições matriciais.

---

# 📚 ÍNDICE

1. Introdução à Álgebra Linear
2. Vectors (Vetores)
3. Matrices (Matrizes)
4. Systems of Linear Equations (Sistemas Lineares)
5. Determinants and Matrix Inverse (Determinantes e Inversa)
6. Vector Spaces (Espaços Vetoriais)
7. Linear Transformations (Transformações Lineares)
8. Eigenvalues and Eigenvectors (Autovalores e Autovetores)
9. Matrix Decompositions (Decomposições de Matrizes)
10. Aplicações em TI, Data Science e AI
11. Exercícios Resolvidos
12. Resumo de Fórmulas
13. Python e NumPy
14. Projetos Práticos
15. Checklist de Aprendizado
16. Próximos Passos

---

# 1. INTRODUÇÃO À ÁLGEBRA LINEAR

A **Álgebra Linear (Linear Algebra)** é uma área da matemática que estuda vetores, matrizes, sistemas de equações e transformações lineares.

Ela permite representar e resolver problemas que envolvem grandes quantidades de números e relações matemáticas.

É fundamental para:

- 🤖 Inteligência Artificial e Machine Learning.
- 📊 Data Science e análise de dados.
- 💻 Computação gráfica.
- 🎮 Desenvolvimento de jogos 2D e 3D.
- 🧠 Redes neurais e Deep Learning.
- 📈 Regressão linear.
- ⚙️ Simulações científicas e engenharia.

## 1.1 Por que aprender Álgebra Linear?

Imagine que você tenha um conjunto de dados com milhares de pessoas e informações como:

- Idade.
- Salário.
- Altura.
- Peso.
- Escolaridade.

Podemos organizar esses números em matrizes e utilizar operações matemáticas para encontrar padrões, fazer previsões e treinar modelos de Machine Learning.

**A ideia principal:** transformar problemas complexos em operações matemáticas organizadas.

---

# 2. VECTORS — VETORES

## 2.1 O que é um vetor?

Um **vetor (Vector)** é uma sequência ordenada de números.

Ele pode representar:

- Uma posição.
- Uma direção.
- Uma velocidade.
- Uma força.
- Um conjunto de características de uma pessoa ou objeto.

Exemplo:

\[
v = \begin{bmatrix}2\\3\\5\end{bmatrix}
\]

Esse vetor possui três componentes:

- \(v_1 = 2\)
- \(v_2 = 3\)
- \(v_3 = 5\)

É um vetor de três dimensões, também chamado de vetor 3D.

## 2.2 Tipos de vetores

| Tipo | Significado |
|---|---|
| 2D | Duas componentes: x e y |
| 3D | Três componentes: x, y e z |
| N-dimensional | Qualquer quantidade de componentes |
| Vetor nulo | Todas as componentes são zero |
| Vetor unitário | Possui magnitude igual a 1 |

Exemplos:

\[
v = \begin{bmatrix}2\\3\end{bmatrix}
\]

\[
w = \begin{bmatrix}1\\4\\6\end{bmatrix}
\]

\[
0 = \begin{bmatrix}0\\0\\0\end{bmatrix}
\]

## 2.3 Operações com vetores

### A) Adição de vetores

Somamos os elementos que ocupam a mesma posição.

\[
v = [1,2,3]
\]

\[
w = [4,5,6]
\]

\[
v+w = [5,7,9]
\]

### B) Subtração de vetores

\[
v-w = [1-4,2-5,3-6]
\]

\[
v-w = [-3,-3,-3]
\]

### C) Multiplicação por escalar

Um escalar é simplesmente um número que multiplica todas as componentes.

\[
v=[1,2,3]
\]

\[
2v=[2,4,6]
\]

### D) Produto escalar (Dot Product)

O produto escalar multiplica as componentes correspondentes e soma os resultados.

\[
v=[1,2,3]
\]

\[
w=[4,5,6]
\]

\[
v\cdot w=(1\times4)+(2\times5)+(3\times6)
\]

\[
v\cdot w=4+10+18=32
\]

**Aplicação:** utilizado em Machine Learning, cálculo de similaridade e gráficos 3D.

### E) Magnitude ou norma (Vector Norm)

A magnitude representa o comprimento de um vetor.

\[
\|v\|=\sqrt{v_1^2+v_2^2+\cdots+v_n^2}
\]

Exemplo:

\[
v=[3,4]
\]

\[
\|v\|=\sqrt{3^2+4^2}
\]

\[
\|v\|=\sqrt{25}=5
\]

### F) Distância entre vetores

A distância euclidiana mede o quanto dois vetores estão separados.

\[
d(v,w)=\sqrt{\sum_{i=1}^{n}(v_i-w_i)^2}
\]

Exemplo:

\[
v=[1,2],\quad w=[4,6]
\]

\[
d(v,w)=\sqrt{(4-1)^2+(6-2)^2}
\]

\[
d(v,w)=\sqrt{9+16}=5
\]

### G) Produto vetorial (Cross Product)

O produto vetorial é utilizado em vetores 3D e gera outro vetor perpendicular aos dois vetores originais.

\[
v\times w =
\begin{bmatrix}
v_2w_3-v_3w_2\\
v_3w_1-v_1w_3\\
v_1w_2-v_2w_1
\end{bmatrix}
\]

**Aplicação:** computação gráfica, física, iluminação e orientação de objetos 3D.

---

# 3. MATRICES — MATRIZES

## 3.1 O que é uma matriz?

Uma **matriz (Matrix)** é uma tabela de números organizada em linhas e colunas.

Exemplo:

\[
A=
\begin{bmatrix}
1&2\\
3&4
\end{bmatrix}
\]

Essa matriz possui:

- 2 linhas.
- 2 colunas.
- Dimensão \(2\times2\).

Outro exemplo:

\[
B=
\begin{bmatrix}
1&2&3\\
4&5&6
\end{bmatrix}
\]

Dimensão: \(2\times3\).

## 3.2 Tipos de matrizes

| Tipo | Característica |
|---|---|
| Matriz linha | Uma única linha |
| Matriz coluna | Uma única coluna |
| Matriz quadrada | Mesmo número de linhas e colunas |
| Matriz nula | Todos os elementos são zero |
| Matriz identidade | Diagonal principal igual a 1 |
| Matriz diagonal | Elementos fora da diagonal são zero |
| Matriz triangular | Elementos acima ou abaixo da diagonal são zero |
| Matriz simétrica | \(A=A^T\) |

### Matriz identidade

\[
I=
\begin{bmatrix}
1&0\\
0&1
\end{bmatrix}
\]

A matriz identidade funciona como o número 1 na multiplicação matricial:

\[
AI=IA=A
\]

## 3.3 Operações com matrizes

### A) Adição

Só podemos somar matrizes com as mesmas dimensões.

\[
A=
\begin{bmatrix}
1&2\\
3&4
\end{bmatrix}
\]

\[
B=
\begin{bmatrix}
5&6\\
7&8
\end{bmatrix}
\]

\[
A+B=
\begin{bmatrix}
6&8\\
10&12
\end{bmatrix}
\]

### B) Multiplicação por escalar

\[
2A=
\begin{bmatrix}
2&4\\
6&8
\end{bmatrix}
\]

### C) Multiplicação de matrizes

Para multiplicar duas matrizes, o número de colunas da primeira precisa ser igual ao número de linhas da segunda.

\[
A_{m\times n}\times B_{n\times p}=C_{m\times p}
\]

Exemplo:

\[
A=
\begin{bmatrix}
1&2\\
3&4
\end{bmatrix}
\quad
B=
\begin{bmatrix}
5&6\\
7&8
\end{bmatrix}
\]

\[
AB=
\begin{bmatrix}
(1\times5)+(2\times7)&(1\times6)+(2\times8)\\
(3\times5)+(4\times7)&(3\times6)+(4\times8)
\end{bmatrix}
\]

\[
AB=
\begin{bmatrix}
19&22\\
43&50
\end{bmatrix}
\]

**Importante:** em geral, \(AB\neq BA\). A multiplicação de matrizes não é comutativa.

### D) Transposição (Transpose)

A transposição troca linhas por colunas.

\[
A=
\begin{bmatrix}
1&2&3\\
4&5&6
\end{bmatrix}
\]

\[
A^T=
\begin{bmatrix}
1&4\\
2&5\\
3&6
\end{bmatrix}
\]

### E) Traço (Trace)

O traço de uma matriz quadrada é a soma dos elementos da diagonal principal.

\[
A=
\begin{bmatrix}
2&4\\
1&3
\end{bmatrix}
\]

\[
tr(A)=2+3=5
\]

---

# 4. SYSTEMS OF LINEAR EQUATIONS — SISTEMAS LINEARES

## 4.1 O que é um sistema linear?

Um sistema linear é um conjunto de equações que precisam ser resolvidas simultaneamente.

Exemplo:

\[
\begin{cases}
2x+y=5\\
x-y=1
\end{cases}
\]

O objetivo é encontrar valores de \(x\) e \(y\) que satisfaçam as duas equações.

## 4.2 Representação matricial

Um sistema pode ser representado por:

\[
Ax=b
\]

Onde:

- \(A\): matriz dos coeficientes.
- \(x\): vetor das incógnitas.
- \(b\): vetor dos resultados.

Exemplo:

\[
\begin{cases}
2x+y=5\\
x-y=1
\end{cases}
\]

\[
\begin{bmatrix}
2&1\\
1&-1
\end{bmatrix}
\begin{bmatrix}
x\\y
\end{bmatrix}
=
\begin{bmatrix}
5\\1
\end{bmatrix}
\]

## 4.3 Métodos de resolução

Os principais métodos são:

1. Substituição.
2. Eliminação.
3. Eliminação de Gauss.
4. Eliminação de Gauss-Jordan.
5. Regra de Cramer.
6. Métodos numéricos.

### Eliminação de Gauss (Gaussian Elimination)

É um método que transforma a matriz em uma forma triangular, facilitando a resolução das incógnitas.

Exemplo:

\[
\begin{cases}
3x+2y=7\\
x-y=2
\end{cases}
\]

Matriz aumentada:

\[
\left[
\begin{array}{cc|c}
3&2&7\\
1&-1&2
\end{array}
\right]
\]

Trocar as linhas:

\[
\left[
\begin{array}{cc|c}
1&-1&2\\
3&2&7
\end{array}
\right]
\]

Operação:

\[
L_2\leftarrow L_2-3L_1
\]

Resultado:

\[
\left[
\begin{array}{cc|c}
1&-1&2\\
0&5&1
\end{array}
\right]
\]

Agora resolvemos de baixo para cima:

\[
5y=1\Rightarrow y=0.2
\]

\[
x-y=2
\]

\[
x-0.2=2\Rightarrow x=2.2
\]

**Resposta:**

\[
x=2.2,\quad y=0.2
\]

## 4.4 Tipos de soluções

Um sistema linear pode apresentar:

| Tipo | Significado |
|---|---|
| Uma solução | Sistema possível e determinado |
| Infinitas soluções | Sistema possível e indeterminado |
| Nenhuma solução | Sistema impossível |

Essa classificação é importante em otimização, modelagem matemática e resolução de problemas computacionais.

---

# 5. DETERMINANTS AND MATRIX INVERSE

## 5.1 Determinante (Determinant)

O determinante é um número associado a uma matriz quadrada.

Ele fornece informações sobre a matriz, incluindo se ela é invertível e se uma transformação altera o volume ou a orientação do espaço.

Para uma matriz \(2\times2\):

\[
A=
\begin{bmatrix}
a&b\\
c&d
\end{bmatrix}
\]

\[
\det(A)=ad-bc
\]

Exemplo:

\[
A=
\begin{bmatrix}
3&4\\
2&5
\end{bmatrix}
\]

\[
\det(A)=(3\times5)-(4\times2)
\]

\[
\det(A)=15-8=7
\]

### Interpretação

- Determinante diferente de zero: matriz invertível.
- Determinante igual a zero: matriz singular, sem inversa.

## 5.2 Matriz inversa (Inverse Matrix)

A matriz inversa é representada por \(A^{-1}\).

Ela satisfaz:

\[
AA^{-1}=A^{-1}A=I
\]

Para uma matriz \(2\times2\):

\[
A^{-1}=
\frac{1}{ad-bc}
\begin{bmatrix}
d&-b\\
-c&a
\end{bmatrix}
\]

A inversa só existe quando o determinante é diferente de zero.

**Observação:** embora possamos escrever \(x=A^{-1}b\) para resolver certos sistemas, na programação normalmente é melhor utilizar métodos numéricos diretos, como `numpy.linalg.solve()`.

---

# 6. VECTOR SPACES — ESPAÇOS VETORIAIS

## 6.1 O que é um espaço vetorial?

Um **espaço vetorial (Vector Space)** é um conjunto de vetores no qual podemos realizar operações de adição e multiplicação por escalares, obedecendo a determinadas propriedades matemáticas.

Exemplos:

- Vetores 2D.
- Vetores 3D.
- Vetores com centenas de componentes.
- Conjuntos de polinômios.
- Conjuntos de matrizes de determinada dimensão.

## 6.2 Propriedades de um espaço vetorial

Um espaço vetorial precisa obedecer a propriedades como:

1. Fechamento na adição.
2. Comutatividade da adição.
3. Associatividade da adição.
4. Existência do vetor zero.
5. Existência do vetor oposto.
6. Fechamento na multiplicação por escalar.
7. Distributividade.
8. Compatibilidade da multiplicação por escalares.
9. Multiplicação pelo escalar 1 mantém o vetor.

Não é necessário decorar tudo imediatamente. Primeiro, compreenda que essas regras garantem que as operações funcionem corretamente dentro do conjunto.

## 6.3 Subespaços vetoriais (Subspaces)

Um subespaço é um subconjunto de um espaço vetorial que também é um espaço vetorial.

Exemplo: uma reta que passa pela origem dentro do plano 2D é um subespaço de \(\mathbb{R}^2\).

Uma reta que não passa pela origem não é um subespaço vetorial.

## 6.4 Combinação linear (Linear Combination)

Uma combinação linear é a soma de vetores multiplicados por escalares.

\[
u=a v+b w
\]

Exemplo:

\[
v=[1,0],\quad w=[0,1]
\]

\[
u=3v+2w
\]

\[
u=[3,0]+[0,2]=[3,2]
\]

## 6.5 Span (Espaço gerado)

O span é o conjunto de todos os vetores que podem ser formados por combinações lineares de determinados vetores.

Por exemplo, os vetores:

\[
v_1=[1,0],\quad v_2=[0,1]
\]

geram todo o plano \(\mathbb{R}^2\).

## 6.6 Linear Independence (Independência Linear)

Vetores são linearmente independentes quando nenhum deles pode ser representado como combinação linear dos outros.

Exemplo:

\[
v_1=[1,0],\quad v_2=[0,1]
\]

São independentes.

Já:

\[
v_1=[1,2],\quad v_2=[2,4]
\]

São dependentes, pois:

\[
v_2=2v_1
\]

## 6.7 Basis and Dimension (Base e Dimensão)

Uma base é um conjunto de vetores linearmente independentes que gera todo o espaço.

A dimensão é a quantidade de vetores de uma base.

Exemplos:

- \(\mathbb{R}^2\): dimensão 2.
- \(\mathbb{R}^3\): dimensão 3.
- \(\mathbb{R}^n\): dimensão n.

**Aplicação em IA:** esses conceitos ajudam a compreender dimensões de dados, redundância de características e redução de dimensionalidade.

---

# 7. LINEAR TRANSFORMATIONS — TRANSFORMAÇÕES LINEARES

## 7.1 O que é uma transformação linear?

Uma transformação linear é uma função que recebe um vetor e o transforma em outro vetor, preservando duas propriedades:

**Adição:**

\[
T(u+v)=T(u)+T(v)
\]

**Multiplicação por escalar:**

\[
T(cv)=cT(v)
\]

Essas propriedades significam que a transformação respeita a estrutura linear dos vetores.

## 7.2 Representação por matrizes

Uma transformação linear pode ser representada por uma matriz:

\[
T(x)=Ax
\]

Exemplo:

\[
A=
\begin{bmatrix}
2&0\\
0&2
\end{bmatrix}
\]

\[
v=
\begin{bmatrix}
1\\
3
\end{bmatrix}
\]

\[
Av=
\begin{bmatrix}
2&0\\
0&2
\end{bmatrix}
\begin{bmatrix}
1\\3
\end{bmatrix}
=
\begin{bmatrix}
2\\6
\end{bmatrix}
\]

O vetor teve seu tamanho multiplicado por 2.

## 7.3 Tipos de transformações

### A) Escala (Scaling)

Aumenta ou diminui o tamanho de um objeto.

### B) Rotação (Rotation)

Gira um vetor ou objeto.

Matriz de rotação 2D:

\[
R(\theta)=
\begin{bmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{bmatrix}
\]

### C) Reflexão (Reflection)

Espelha um vetor ou objeto.

### D) Cisalhamento (Shearing)

Inclina ou distorce uma forma geométrica.

### E) Projeção (Projection)

Projeta um vetor sobre uma linha ou outro subespaço.

## 7.4 Kernel e Image

**Kernel (Núcleo):** conjunto de vetores que são transformados no vetor zero.

\[
Ker(A)=\{x:Ax=0\}
\]

**Image (Imagem):** conjunto de todos os resultados possíveis da transformação.

\[
Im(A)=\{Ax:x\in\mathbb{R}^n\}
\]

## 7.5 Rank and Nullity (Posto e Nulidade)

- Rank: quantidade de dimensões independentes geradas pelas colunas da matriz.
- Nullity: dimensão do espaço nulo (kernel).

Teorema do posto-nulidade:

\[
Rank(A)+Nullity(A)=n
\]

Onde \(n\) é o número de colunas da matriz.

---

# 8. EIGENVALUES AND EIGENVECTORS — AUTOVALORES E AUTOVETORES

## 8.1 O que são autovalores e autovetores?

Autovalores e autovetores descrevem direções especiais de uma transformação linear.

Quando uma matriz transforma um autovetor, sua direção permanece a mesma; ele apenas é escalado por um fator chamado autovalor.

A equação fundamental é:

\[
Av=\lambda v
\]

Onde:

- \(A\): matriz.
- \(v\): autovetor.
- \(\lambda\): autovalor.

## 8.2 Como encontrar autovalores?

Utilizamos:

\[
\det(A-\lambda I)=0
\]

Exemplo:

\[
A=
\begin{bmatrix}
2&0\\
0&3
\end{bmatrix}
\]

\[
A-\lambda I=
\begin{bmatrix}
2-\lambda&0\\
0&3-\lambda
\end{bmatrix}
\]

Calculando o determinante:

\[
(2-\lambda)(3-\lambda)=0
\]

Portanto:

\[
\lambda_1=2,\quad \lambda_2=3
\]

## 8.3 Como encontrar autovetores?

Depois de encontrar os autovalores, utilizamos:

\[
(A-\lambda I)v=0
\]

Para \(\lambda=2\):

\[
\begin{bmatrix}
0&0\\
0&1
\end{bmatrix}
\begin{bmatrix}
x\\y
\end{bmatrix}
=0
\]

Isso implica \(y=0\). Podemos escolher \(x=1\).

Um autovetor é:

\[
v_1=
\begin{bmatrix}
1\\0
\end{bmatrix}
\]

Para \(\lambda=3\), obtemos:

\[
v_2=
\begin{bmatrix}
0\\1
\end{bmatrix}
\]

## 8.4 Aplicações

- PCA (Principal Component Analysis).
- Redução de dimensionalidade.
- Análise de dados.
- Estabilidade de sistemas.
- Processamento de imagens.
- Algoritmos de Machine Learning.

**Conceito importante:** no PCA, autovetores de uma matriz de covariância indicam direções principais de variação dos dados, enquanto os autovalores indicam a variância associada a essas direções.

---

# 9. MATRIX DECOMPOSITIONS — DECOMPOSIÇÕES DE MATRIZES

## 9.1 O que é decomposição matricial?

Decomposição matricial é o processo de representar uma matriz como produto de outras matrizes com propriedades especiais.

Isso facilita cálculos, análise de dados, resolução de sistemas e algoritmos de Machine Learning.

## 9.2 LU Decomposition

A decomposição LU representa uma matriz como:

\[
A=LU
\]

Onde:

- \(L\): matriz triangular inferior.
- \(U\): matriz triangular superior.

É utilizada para resolver sistemas lineares de maneira eficiente, especialmente quando vários sistemas compartilham a mesma matriz de coeficientes.

Em alguns casos, também é necessário utilizar uma matriz de permutação:

\[
PA=LU
\]

## 9.3 QR Decomposition

Representa uma matriz como:

\[
A=QR
\]

Onde:

- \(Q\): matriz com colunas ortonormais.
- \(R\): matriz triangular superior.

Aplicações:

- Mínimos quadrados.
- Regressão linear.
- Métodos numéricos.

## 9.4 Eigenvalue Decomposition

Para uma matriz diagonalizável:

\[
A=PDP^{-1}
\]

Onde:

- \(P\): matriz formada por autovetores.
- \(D\): matriz diagonal formada pelos autovalores.
- \(P^{-1}\): inversa de P.

Essa decomposição permite compreender como uma transformação atua em direções especiais.

## 9.5 Singular Value Decomposition (SVD)

A decomposição em valores singulares é uma das técnicas mais importantes da Álgebra Linear aplicada à computação.

\[
A=U\Sigma V^T
\]

Onde:

- \(U\): matriz de vetores singulares à esquerda.
- \(\Sigma\): matriz diagonal de valores singulares.
- \(V^T\): transposta da matriz de vetores singulares à direita.

Aplicações:

- Redução de dimensionalidade.
- Compressão de imagens.
- Recomendação de produtos.
- Processamento de linguagem natural.
- Análise de dados.
- Machine Learning.

**Importante:** SVD pode ser aplicada a matrizes retangulares e não exige que a matriz seja quadrada ou invertível.

---

# 10. APLICAÇÕES EM TI, DATA SCIENCE E AI

## 10.1 Machine Learning

Em Machine Learning, dados são frequentemente representados por matrizes.

Exemplo:

| Pessoa | Idade | Salário |
|---|---:|---:|
| A | 21 | 2000 |
| B | 30 | 3500 |
| C | 25 | 2800 |

Representação:

\[
X=
\begin{bmatrix}
21&2000\\
30&3500\\
25&2800
\end{bmatrix}
\]

Cada linha representa uma observação e cada coluna representa uma característica.

## 10.2 Redes Neurais

Redes neurais utilizam multiplicações matriciais para processar informações.

Uma operação simplificada:

\[
z=Wx+b
\]

Onde:

- \(W\): matriz de pesos.
- \(x\): vetor de entrada.
- \(b\): vetor de bias.
- \(z\): resultado antes da função de ativação.

## 10.3 Computação Gráfica e Games

Vetores e matrizes permitem:

- Movimentar personagens.
- Rotacionar objetos.
- Alterar escalas.
- Projetar cenas 3D na tela.
- Calcular iluminação e orientação.

## 10.4 Data Science

Álgebra Linear aparece em:

- Correlação e regressão.
- PCA.
- Análise de componentes.
- Redução de dimensionalidade.
- Manipulação de grandes conjuntos de dados.

---

# 11. EXERCÍCIOS RESOLVIDOS

## Exercício 11.1 — Operações com Vetores

**Questão:** Dados:

\[
v=[1,2,3],\quad w=[0,-1,2]
\]

Calcule:

a) \(2v+w\)

b) \(v\cdot w\)

c) \(\|v\|\)

**Solução:**

a)

\[
2v=[2,4,6]
\]

\[
2v+w=[2,4,6]+[0,-1,2]
\]

\[
\boxed{[2,3,8]}
\]

b)

\[
v\cdot w=(1\times0)+(2\times-1)+(3\times2)
\]

\[
=0-2+6
\]

\[
\boxed{4}
\]

c)

\[
\|v\|=\sqrt{1^2+2^2+3^2}
\]

\[
=\sqrt{14}\approx3.74
\]

## Exercício 11.2 — Multiplicação de Matrizes

**Questão:** Calcule \(A\times B\).

\[
A=
\begin{bmatrix}
1&0&2\\
3&1&0
\end{bmatrix}
\]

\[
B=
\begin{bmatrix}
1&2\\
0&1\\
2&0
\end{bmatrix}
\]

**Solução:**

Dimensões:

\[
(2\times3)(3\times2)=(2\times2)
\]

Calculando:

\[
C_{11}=1(1)+0(0)+2(2)=5
\]

\[
C_{12}=1(2)+0(1)+2(0)=2
\]

\[
C_{21}=3(1)+1(0)+0(2)=3
\]

\[
C_{22}=3(2)+1(1)+0(0)=7
\]

Resultado:

\[
\boxed{
C=
\begin{bmatrix}
5&2\\
3&7
\end{bmatrix}
}
\]

## Exercício 11.3 — Sistema Linear 2×2

**Questão:**

\[
\begin{cases}
3x+2y=7\\
x-y=2
\end{cases}
\]

**Solução:**

Da segunda equação:

\[
x=y+2
\]

Substituindo na primeira:

\[
3(y+2)+2y=7
\]

\[
3y+6+2y=7
\]

\[
5y=1
\]

\[
y=0.2
\]

\[
x=0.2+2=2.2
\]

**Resposta:**

\[
\boxed{x=2.2,\quad y=0.2}
\]

## Exercício 11.4 — Determinante 2×2

**Questão:** Calcule o determinante:

\[
A=
\begin{bmatrix}
3&4\\
2&5
\end{bmatrix}
\]

**Solução:**

\[
\det(A)=ad-bc
\]

\[
=(3\times5)-(4\times2)
\]

\[
=15-8
\]

\[
\boxed{7}
\]

## Exercício 11.5 — Sistema Linear 3×3

**Questão:**

\[
\begin{cases}
x+y+z=6\\
2x-y+z=3\\
x+2y-z=2
\end{cases}
\]

**Solução:**

Matriz aumentada:

\[
\left[
\begin{array}{ccc|c}
1&1&1&6\\
2&-1&1&3\\
1&2&-1&2
\end{array}
\right]
\]

Operações:

\[
L_2\leftarrow L_2-2L_1
\]

\[
L_3\leftarrow L_3-L_1
\]

Resultado:

\[
\left[
\begin{array}{ccc|c}
1&1&1&6\\
0&-3&-1&-9\\
0&1&-2&-4
\end{array}
\right]
\]

Trocar \(L_2\) e \(L_3\):

\[
\left[
\begin{array}{ccc|c}
1&1&1&6\\
0&1&-2&-4\\
0&-3&-1&-9
\end{array}
\right]
\]

\[
L_3\leftarrow L_3+3L_2
\]

\[
\left[
\begin{array}{ccc|c}
1&1&1&6\\
0&1&-2&-4\\
0&0&-7&-21
\end{array}
\right]
\]

Resolvendo de baixo para cima:

\[
-7z=-21\Rightarrow z=3
\]

\[
y-2(3)=-4\Rightarrow y=2
\]

\[
x+2+3=6\Rightarrow x=1
\]

**Resposta:**

\[
\boxed{x=1,\quad y=2,\quad z=3}
\]

## Exercício 11.6 — Autovalores

**Questão:** Encontre os autovalores da matriz:

\[
A=
\begin{bmatrix}
2&0\\
0&3
\end{bmatrix}
\]

**Solução:**

\[
\det(A-\lambda I)=0
\]

\[
\begin{vmatrix}
2-\lambda&0\\
0&3-\lambda
\end{vmatrix}=0
\]

\[
(2-\lambda)(3-\lambda)=0
\]

**Resposta:**

\[
\boxed{\lambda_1=2,\quad\lambda_2=3}
\]

---

# 12. RESUMO DE FÓRMULAS

## Vetores

| Operação | Fórmula |
|---|---|
| Adição | \(v+w\) |
| Escalar | \(kv\) |
| Produto escalar | \(v\cdot w=\sum v_iw_i\) |
| Norma euclidiana | \(\|v\|=\sqrt{\sum v_i^2}\) |
| Distância | \(d(v,w)=\|v-w\|\) |

## Matrizes

| Operação | Fórmula |
|---|---|
| Adição | \(A+B\) |
| Multiplicação | \(C_{ij}=\sum_k A_{ik}B_{kj}\) |
| Transposição | \(A^T\) |
| Determinante 2×2 | \(ad-bc\) |
| Inversa | \(AA^{-1}=I\) |
| Traço | \(tr(A)=\sum_i A_{ii}\) |

## Sistemas Lineares

| Conceito | Fórmula |
|---|---|
| Forma matricial | \(Ax=b\) |
| Sistema homogêneo | \(Ax=0\) |
| Eliminação de Gauss | Operações elementares nas linhas |
| Regra de Cramer | \(x_i=\frac{\det(A_i)}{\det(A)}\), quando aplicável |

## Espaços Vetoriais

| Conceito | Significado |
|---|---|
| Span | Conjunto gerado por combinações lineares |
| Basis | Base do espaço |
| Dimension | Quantidade de vetores da base |
| Rank | Dimensão do espaço das colunas |
| Nullity | Dimensão do núcleo |

## Autovalores e Autovetores

\[
Av=\lambda v
\]

\[
\det(A-\lambda I)=0
\]

\[
(A-\lambda I)v=0
\]

## Decomposições

| Decomposição | Fórmula |
|---|---|
| LU | \(A=LU\) |
| QR | \(A=QR\) |
| Eigenvalue | \(A=PDP^{-1}\), se diagonalizável |
| SVD | \(A=U\Sigma V^T\) |

---

# 13. PYTHON — NUMPY

O NumPy é uma das principais bibliotecas Python para trabalhar com vetores, matrizes e operações matemáticas.

Instalação:

```bash
pip install numpy
```

## 13.1 Vetores

```python
import numpy as np

v = np.array([1, 2, 3])
w = np.array([4, 5, 6])

print(v + w)
print(v - w)
print(2 * v)

# Produto escalar
print(np.dot(v, w))

# Magnitude
print(np.linalg.norm(v))

# Distância
print(np.linalg.norm(v - w))
```

## 13.2 Matrizes

```python
A = np.array([
    [1, 2],
    [3, 4]
])

B = np.array([
    [5, 6],
    [7, 8]
])

print(A + B)
print(A @ B)

# Transposta
print(A.T)

# Determinante
print(np.linalg.det(A))

# Inversa
print(np.linalg.inv(A))
```

## 13.3 Sistemas Lineares

```python
# Sistema Ax = b

A = np.array([
    [2, 1],
    [1, -1]
])

b = np.array([5, 1])

x = np.linalg.solve(A, b)

print(x)
```

## 13.4 Autovalores e Autovetores

```python
A = np.array([
    [2, 0],
    [0, 3]
])

eigenvalues, eigenvectors = np.linalg.eig(A)

print("Autovalores:")
print(eigenvalues)

print("Autovetores:")
print(eigenvectors)
```

## 13.5 Decomposição SVD

```python
A = np.array([
    [1, 2],
    [3, 4],
    [5, 6]
])

U, S, VT = np.linalg.svd(A)

print("U:")
print(U)

print("Valores singulares:")
print(S)

print("V transposta:")
print(VT)
```

**Dica:** pratique primeiro os cálculos manualmente e depois utilize NumPy para conferir os resultados.

---

# 14. PROJETOS PRÁTICOS

A melhor maneira de consolidar Álgebra Linear é aplicando os conceitos em pequenos projetos.

## Projeto 1 — Calculadora de Vetores

**Objetivo:** criar uma calculadora que permita:

- Somar vetores.
- Subtrair vetores.
- Multiplicar por escalar.
- Calcular produto escalar.
- Calcular magnitude.
- Calcular distância.

Tecnologias: Python e NumPy.

## Projeto 2 — Calculadora de Matrizes

Criar um programa que realize:

- Adição.
- Subtração.
- Multiplicação.
- Transposição.
- Determinante.
- Matriz inversa.

Tecnologias: Python e NumPy.

## Projeto 3 — Resolvedor de Sistemas Lineares

Criar um programa que receba uma matriz e um vetor de resultados e resolva:

\[
Ax=b
\]

Utilizar `numpy.linalg.solve()`.

## Projeto 4 — Transformações 2D

Criar um programa que aplique:

- Rotação.
- Escala.
- Reflexão.
- Projeção.

Utilizar Python, NumPy e Matplotlib para visualizar os resultados.

## Projeto 5 — Redução de Dimensionalidade com PCA

Utilizar um conjunto de dados e aplicar PCA para reduzir a quantidade de características.

Objetivo: entender como Álgebra Linear é utilizada em Machine Learning.

Tecnologias: Python, NumPy, Pandas e Scikit-learn.

---

# 15. CHECKLIST DE APRENDIZADO

## Fundamentos

- [ ] Entendo o que é Álgebra Linear.
- [ ] Entendo vetores e suas dimensões.
- [ ] Sei somar e subtrair vetores.
- [ ] Sei multiplicar vetores por escalares.
- [ ] Sei calcular produto escalar.
- [ ] Sei calcular magnitude e distância.

## Matrizes

- [ ] Entendo linhas e colunas.
- [ ] Conheço os principais tipos de matrizes.
- [ ] Sei somar matrizes.
- [ ] Sei multiplicar matrizes.
- [ ] Sei calcular a transposta.
- [ ] Entendo determinantes.
- [ ] Entendo matriz inversa.

## Sistemas Lineares

- [ ] Entendo a forma \(Ax=b\).
- [ ] Sei resolver sistemas 2×2.
- [ ] Sei resolver sistemas 3×3.
- [ ] Entendo eliminação de Gauss.
- [ ] Conheço os tipos de soluções.

## Espaços e Transformações

- [ ] Entendo espaços vetoriais.
- [ ] Entendo subespaços.
- [ ] Sei o que é combinação linear.
- [ ] Entendo independência linear.
- [ ] Entendo base e dimensão.
- [ ] Entendo transformações lineares.
- [ ] Conheço kernel, image, rank e nullity.

## Conceitos avançados

- [ ] Entendo autovalores.
- [ ] Entendo autovetores.
- [ ] Sei encontrar autovalores de matrizes simples.
- [ ] Entendo decomposição LU.
- [ ] Entendo decomposição QR.
- [ ] Entendo decomposição Eigenvalue.
- [ ] Entendo decomposição SVD.

## Programação

- [ ] Sei criar vetores com NumPy.
- [ ] Sei criar matrizes com NumPy.
- [ ] Sei multiplicar matrizes usando `@`.
- [ ] Sei resolver sistemas lineares.
- [ ] Sei calcular autovalores e autovetores.
- [ ] Sei executar decomposição SVD.
- [ ] Concluí pelo menos dois projetos práticos.

---

# 16. ORDEM RECOMENDADA DE ESTUDO

| Etapa | Conteúdo | Prioridade |
|---|---|---|
| 1 | Vectors | Fundamental |
| 2 | Matrices | Fundamental |
| 3 | Systems of Linear Equations | Fundamental |
| 4 | Determinants and Inverse | Alta |
| 5 | Vector Spaces | Alta |
| 6 | Linear Transformations | Alta |
| 7 | Eigenvalues and Eigenvectors | Alta |
| 8 | Matrix Decompositions | Avançada |
| 9 | NumPy | Prática |
| 10 | PCA e aplicações em ML | Aplicação |

**Estimativa de estudo:** 25–40 horas para construir uma boa base, dependendo da sua familiaridade com matemática e da quantidade de exercícios realizados.

---

# 📚 RECURSOS PARA APRENDER

1. **3Blue1Brown — Essence of Linear Algebra:** excelente para visualizar vetores, matrizes, transformações e autovalores.
2. **Khan Academy — Linear Algebra:** exercícios e explicações passo a passo.
3. **MIT OpenCourseWare — Linear Algebra:** conteúdo acadêmico mais aprofundado.
4. **Gilbert Strang — Introduction to Linear Algebra:** livro de referência.
5. **NumPy Documentation:** documentação oficial para praticar com Python.
6. **StatQuest — Linear Algebra:** explicações relacionadas a estatística e Machine Learning.

---

# 🎯 OBJETIVO FINAL

Ao concluir este módulo, você deverá conseguir:

- Compreender vetores e matrizes.
- Resolver sistemas de equações lineares.
- Entender espaços e transformações vetoriais.
- Trabalhar com autovalores e autovetores.
- Compreender decomposições matriciais.
- Aplicar Álgebra Linear utilizando Python e NumPy.
- Entender a matemática por trás de Machine Learning, Deep Learning e Data Science.

**Próximos módulos do roadmap:**

- `0.4 — Discrete Mathematics`
- `0.5 — Mathematics for Algorithms`
- `0.6 — Mathematics for Artificial Intelligence`

> **Regra de estudo:** não tente apenas decorar fórmulas. Entenda o que cada operação representa, resolva exercícios no papel e depois reproduza os cálculos em Python.

**Última atualização:** Novembro de 2026  
**Versão:** 1.0 — Guia de Estudos Completo