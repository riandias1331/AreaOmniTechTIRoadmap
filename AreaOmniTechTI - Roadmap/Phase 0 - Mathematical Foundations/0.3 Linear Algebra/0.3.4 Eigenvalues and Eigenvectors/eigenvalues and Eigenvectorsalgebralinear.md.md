# 4️⃣ AUTOVALORES E AUTOVETORES

## O que são Autovalores e Autovetores?

Em álgebra linear, ao multiplicar uma matriz $A$ por um vetor $v$, o efeito comum é girar e alterar o tamanho desse vetor. No entanto, existem vetores especiais que **não mudam de direção** quando multiplicados por $A$ — eles apenas são esticados, encolhidos ou invertidos.

Esses vetores são os **autovetores** (*eigenvectors*), e o fator de escala pelo qual eles mudam de tamanho é o **autovalor** (*eigenvalue*).

### Equação Fundamental:

$$A \cdot v = \lambda \cdot v$$

**Onde:**
* $A$: Matriz quadrada de dimensão $n \times n$
* $v$: Autovetor (vetor não nulo, $v \neq 0$)
* $\lambda$: Autovalor (escalar, representado pela letra grega lambda)

---

## Exemplo Intuitivo

Dada a matriz:
$$A = \begin{bmatrix} 4 & 1 \\ 0 & 2 \end{bmatrix}$$

Considere o vetor $v = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$:

$$A \cdot v = \begin{bmatrix} 4 & 1 \\ 0 & 2 \end{bmatrix} \cdot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} (4 \cdot 1 + 1 \cdot 0) \\ (0 \cdot 1 + 2 \cdot 0) \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \end{bmatrix}$$

Observe que:
$$\begin{bmatrix} 4 \\ 0 \end{bmatrix} = 4 \cdot \begin{bmatrix} 1 \\ 0 \end{bmatrix} = 4 \cdot v$$

**Logo:**
* **Autovalor ($\lambda$):** $4$
* **Autovetor associado ($v$):** $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$

---

## Como Encontrar os Autovalores

Para determinar os autovalores de uma matriz, reescrevemos a equação $A v = \lambda v$ na forma:

$$(A - \lambda I)v = 0$$

Como o autovetor $v$ não pode ser zero, o sistema só possui soluções não triviais se o determinante da matriz $(A - \lambda I)$ for igual a zero:

$$\det(A - \lambda I) = 0$$

Esta equação é chamada de **Equação Característica**.

---

## Exemplo Passo a Passo (Matriz 2×2)

Dada a matriz:
$$A = \begin{bmatrix} 5 & 2 \\ 2 & 2 \end{bmatrix}$$

### Passo 1: Montar a matriz $(A - \lambda I)$

$$A - \lambda I = \begin{bmatrix} 5 & 2 \\ 2 & 2 \end{bmatrix} - \lambda \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 5 - \lambda & 2 \\ 2 & 2 - \lambda \end{bmatrix}$$

### Passo 2: Calcular o Determinante e Igualar a Zero

$$\det(A - \lambda I) = (5 - \lambda)(2 - \lambda) - (2 \cdot 2) = 0$$

$$\det(A - \lambda I) = (10 - 5\lambda - 2\lambda + \lambda^2) - 4 = 0$$

$$\lambda^2 - 7\lambda + 6 = 0$$

### Passo 3: Encontrar as Raízes da Equação Polinomial

Fatorando a equação do segundo grau:

$$(\lambda - 6)(\lambda - 1) = 0$$

**Os autovalores são:**
$$\lambda_1 = 6 \quad \text{e} \quad \lambda_2 = 1$$

---

## Como Encontrar os Autovetores

Para cada autovalor $\lambda$ encontrado, resolvemos o sistema linear homogêneo $(A - \lambda I)v = 0$ para determinar o vetor $v = \begin{bmatrix} v_1 \\ v_2 \end{bmatrix}$.

### Para $\lambda_1 = 6$:

$$(A - 6I)v = 0$$

$$\begin{bmatrix} 5 - 6 & 2 \\ 2 & 2 - 6 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\begin{bmatrix} -1 & 2 \\ 2 & -4 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Montando a equação da primeira linha:
$$-1v_1 + 2v_2 = 0 \implies v_1 = 2v_2$$

Escolhendo $v_2 = 1$, temos $v_1 = 2$.

**Autovetor associado a $\lambda_1 = 6$:**
$$v^{(1)} = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$$

### Para $\lambda_2 = 1$:

$$(A - 1I)v = 0$$

$$\begin{bmatrix} 5 - 1 & 2 \\ 2 & 2 - 1 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\begin{bmatrix} 4 & 2 \\ 2 & 1 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Montando a equação da segunda linha:
$$2v_1 + 1v_2 = 0 \implies v_2 = -2v_1$$

Escolhendo $v_1 = 1$, temos $v_2 = -2$.

**Autovetor associado a $\lambda_2 = 1$:**
$$v^{(2)} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$$

---

## ✏️ Exercício 4.1: Autovalores e Autovetores

Dada a matriz:
$$A = \begin{bmatrix} 3 & 0 \\ 8 & -1 \end{bmatrix}$$

### 1. Encontrar os autovalores:

$$\det(A - \lambda I) = \det\begin{bmatrix} 3 - \lambda & 0 \\ 8 & -1 - \lambda \end{bmatrix} = 0$$

$$(3 - \lambda)(-1 - \lambda) - (0 \cdot 8) = 0$$

$$(3 - \lambda)(-1 - \lambda) = 0$$

**Autovalores:**
$$\lambda_1 = 3 \quad \text{e} \quad \lambda_2 = -1$$

### 2. Encontrar o autovetor para $\lambda_1 = 3$:

$$(A - 3I)v = 0 \implies \begin{bmatrix} 3 - 3 & 0 \\ 8 & -1 - 3 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

$$\begin{bmatrix} 0 & 0 \\ 8 & -4 \end{bmatrix} \begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Da segunda linha:
$$8v_1 - 4v_2 = 0 \implies 4v_2 = 8v_1 \implies v_2 = 2v_1$$

Escolhendo $v_1 = 1$, temos $v_2 = 2$.

**Autovetor para $\lambda = 3$:**
$$v = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$$

### Verificação:
$$A \cdot v = \begin{bmatrix} 3 & 0 \\ 8 & -1 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix} = 3 \cdot \begin{bmatrix} 1 \\ 2 \end{bmatrix} \quad \checkmark$$

---

## Resumo Visual do Processo

1. **Equação Característica:** Calcule $\det(A - \lambda I) = 0$ para encontrar os **autovalores** ($\lambda$).
2. **Sistema Homogêneo:** Substitua cada $\lambda$ em $(A - \lambda I)v = 0$ para encontrar os **autovetores** ($v$).
3. **Verificação:** Confirme se $A v = \lambda v$.