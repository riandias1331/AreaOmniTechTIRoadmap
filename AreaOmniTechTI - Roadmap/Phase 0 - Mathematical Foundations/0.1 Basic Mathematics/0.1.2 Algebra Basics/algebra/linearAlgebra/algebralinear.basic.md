# 📘 Álgebra Linear Básica

A **Álgebra Linear** é um dos pilares fundamentais da matemática aplicada, essencial para áreas como:
**engenharia**, **ciência da computação**, **inteligência artificial**, **gráficos 3D**, **física** e **estatística**. 
 
Ela estuda **vetores**, **matrizes** e **transformações lineares**, permitindo modelar e resolver problemas de forma eficiente.

---

## 🔹 1. Vetores

Um **vetor** é uma entidade que possui **magnitude (tamanho)** e **direção**.  
Pode ser representado em forma de lista de números:

\[
\vec{v} = \begin{bmatrix} 2 \\ 3 \\ 5 \end{bmatrix}
\]

👉 Representa um ponto ou uma direção no espaço tridimensional.

### Operações com vetores
- **Soma:**  
  \[
  \vec{a} + \vec{b} = (a_1 + b_1, a_2 + b_2)
  \]
- **Multiplicação por escalar:**  
  \[
  k \cdot \vec{a} = (k \cdot a_1, k \cdot a_2)
  \]
- **Produto escalar (dot product):**  
  \[
  \vec{a} \cdot \vec{b} = a_1b_1 + a_2b_2 + a_3b_3
  \]

---

## 🔹 2. Matrizes

Uma **matriz** é uma tabela de números organizada em **linhas** e **colunas**:

\[
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
\]

As matrizes são usadas para representar **sistemas lineares**, **transformações geométricas** e **operações vetoriais**.

### Operações básicas
- **Soma:** possível apenas entre matrizes de mesma dimensão.  
- **Multiplicação por escalar:** cada elemento é multiplicado pelo número.  
- **Multiplicação entre matrizes:**  
  \[
  C = A \times B
  \]

---

## 🔹 3. Sistemas Lineares

Um **sistema linear** é um conjunto de equações do tipo:

\[
\begin{cases}
2x + 3y = 5 \\
x - y = 1
\end{cases}
\]

Podemos representá-lo em forma matricial:

\[
A \cdot X = B
\]

Onde:  
- `A` é a **matriz dos coeficientes**,  
- `X` é o **vetor das incógnitas**,  
- `B` é o **vetor dos resultados**.

---

## 🔹 4. Determinantes

O **determinante** de uma matriz quadrada mede a “escala” de uma transformação linear.  
Para uma matriz 2x2:

\[
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \Rightarrow det(A) = ad - bc
\]

👉 Se `det(A) = 0`, o sistema não tem solução única (as linhas são dependentes).

---

## 🔹 5. Autovalores e Autovetores

Em muitas aplicações (como IA e compressão de dados), é importante saber **como uma transformação afeta certos vetores**.

\[
A \vec{v} = \lambda \vec{v}
\]

- `λ` é o **autovalor**
- `\vec{v}` é o **autovetor**

Eles mostram **direções invariantes** de uma transformação linear.

---

## 🔹 6. Aplicações da Álgebra Linear

- 💻 **Ciência da Computação:** Machine Learning, IA, gráficos 3D.  
- 📊 **Estatística:** análise de dados, regressão linear.  
- ⚙️ **Engenharia:** modelagem de sistemas físicos.  
- 🎮 **Games:** movimentação e rotação de objetos 3D.  
- 🚀 **Física:** simulações e sistemas dinâmicos.

---

## 📚 Conclusão

A Álgebra Linear é uma linguagem poderosa para descrever o mundo.  
Dominar seus conceitos abre portas para entender algoritmos modernos, manipular dados e criar soluções computacionais avançadas.

> “A álgebra linear é para a matemática o que a gramática é para o idioma.” — Gilbert Strang

