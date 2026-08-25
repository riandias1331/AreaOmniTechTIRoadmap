# 2º Semestre – Superfaculdade AreaTIOmnitech: Álgebra Linear II – 2º Semestre

Álgebra Linear II aprofunda os conceitos de vetores e matrizes, sendo a base para **Gráficos 3D**, **Aprendizado de Máquina (Machine Learning)** e **Sistemas Dinâmicos**.

---

## 🌌 1. Espaços Vetoriais

**Definição:** Conjunto de vetores onde as operações de soma e multiplicação por escalar são válidas e preservam propriedades como associatividade e comutatividade.

* **Subespaços:** Subconjuntos que também são espaços vetoriais (ex: uma reta que passa pela origem em $\mathbb{R}^2$).
* **Base:** Conjunto de vetores linearmente independentes (LI) que gera todo o espaço.
* **Dimensão:** O número de vetores em uma base. 
    * *Exemplo:* $\mathbb{R}^2$ tem dimensão 2; $\mathbb{R}^3$ tem dimensão 3.



---

## 🔄 2. Transformações Lineares

Funções $T: V \rightarrow W$ que preservam a estrutura do espaço vetorial.

* **Propriedade Fundamental:** $T(u + v) = T(u) + T(v)$ e $T(kv) = kT(v)$.
* **Núcleo (Kernel):** Vetores que, após a transformação, resultam no vetor zero.
* **Imagem:** O conjunto de todos os vetores resultantes da transformação.
* **Teorema do Posto:** $\text{dim(Núcleo)} + \text{dim(Imagem)} = \text{dim(V)}$.

> **Aplicação:** Rotações, escalas e translações em computação gráfica e motores de jogos.



---

## 🎯 3. Autovalores e Autovetores

Dada uma matriz $A$, um **autovetor** $v$ é um vetor que, ao ser multiplicado por $A$, apenas muda de escala (não muda de direção). O fator de escala é o **autovalor** ($\lambda$).

* **Equação Característica:** $\det(A - \lambda I) = 0$
* **Fórmula Base:** $Av = \lambda v$

**Aplicações:** * **PCA (Análise de Componentes Principais):** Redução de dimensionalidade em dados.
* **PageRank do Google:** Algoritmo que classifica páginas web.

---

## 📏 4. Produtos Internos e Ortogonalidade

O produto interno permite medir ângulos, comprimentos e distâncias dentro de um espaço.

* **Produto Interno ($\langle u,v \rangle$):** Em $\mathbb{R}^n$, é a soma de $u_i \cdot v_i$.
* **Norma ($||v||$):** Comprimento do vetor $\sqrt{\langle v,v \rangle}$.
* **Ortogonalidade:** Dois vetores são ortogonais se $\langle u,v \rangle = 0$ (90° entre eles).
* **Processo de Gram-Schmidt:** Técnica para transformar qualquer base em uma **Base Ortonormal** (vetores perpendiculares entre si com tamanho 1).



---

## ⧉ 5. Diagonalização

Uma matriz $A$ é diagonalizável se puder ser escrita como $A = PDP^{-1}$.

| Matriz | Conteúdo |
| :--- | :--- |
| **D** | Matriz diagonal contendo os **autovalores**. |
| **P** | Matriz cujas colunas são os **autovetores** correspondentes. |

**Vantagem:** Facilita muito o cálculo de potências de matrizes ($A^n = PD^nP^{-1}$), essencial para prever estados futuros em sistemas dinâmicos.

---

## 📝 Exercícios Práticos (Resumo)

### ✍️ Teste Rápido
1.  **Verifique a Base:** $\{(1,1), (1,-1)\}$ é base de $\mathbb{R}^2$?
    * *Sim, pois o determinante $\neq 0$.*
2.  **Calcule o Produto Interno:** $u = (1,0,1)$ e $v = (0,1,-1)$.
    * $\langle u,v \rangle = (1\cdot0) + (0\cdot1) + (1\cdot-1) = -1$ (Não são ortogonais).
3.  **Encontre Autovalores:** Matriz $\begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$.
    * $\lambda = 3$ e $\lambda = 2$.

---

## ✅ Respostas Selecionadas

* **Matriz de Projeção $T(x,y) = (2x,y)$:** Matriz $\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.
* **Ortogonalidade:** Se o produto interno for zero, os vetores são perpendiculares.
* **Diagonalização:** Requer que a matriz tenha $n$ autovetores linearmente independentes.

---
**Dica de Estudo:** Use o comando `Ctrl+Shift+V` no VS Code para visualizar este guia formatado.