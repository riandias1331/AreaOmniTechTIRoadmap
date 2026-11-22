calculus
precalculus
limits e continuity
differential
integral
multivariable
diferential equations

# 0.8 — Calculus (Cálculo)

> **Objetivo:** desenvolver a base matemática necessária para compreender taxas de variação, otimização, acumulação, funções multivariáveis e sistemas dinâmicos, com aplicações em Engenharia de Software, Data Science, Machine Learning e Inteligência Artificial.

---

# 1. Estrutura de Pastas

```text
0.8 Calculus/
│
├── calculus.md
│
├── 0.8.1 Precalculus/
│   ├── precalculus-fundamentals.md
│   ├── algebra-review.md
│   ├── functions-and-graphs.md
│   ├── polynomial-functions.md
│   ├── exponential-and-logarithmic-functions.md
│   ├── trigonometric-functions.md
│   ├── inverse-functions.md
│   ├── sequences-and-series.md
│   └── precalculus-exercises.py
│
├── 0.8.2 Limits and Continuity/
│   ├── limits-fundamentals.md
│   ├── limit-laws.md
│   ├── one-sided-limits.md
│   ├── limits-at-infinity.md
│   ├── infinite-limits-and-asymptotes.md
│   ├── indeterminate-forms.md
│   ├── lhopitals-rule.md
│   ├── continuity.md
│   ├── intermediate-value-theorem.md
│   └── limits-exercises.py
│
├── 0.8.3 Differential Calculus/
│   ├── differential-calculus-fundamentals.md
│   ├── derivatives-fundamentals.md
│   ├── derivative-rules.md
│   ├── product-and-quotient-rules.md
│   ├── chain-rule.md
│   ├── implicit-differentiation.md
│   ├── logarithmic-differentiation.md
│   ├── higher-order-derivatives.md
│   ├── related-rates.md
│   ├── linear-approximation-and-differentials.md
│   ├── mean-value-theorem.md
│   ├── curve-sketching.md
│   ├── maxima-minima-and-optimization.md
│   └── differential-exercises.py
│
├── 0.8.4 Integral Calculus/
│   ├── integral-calculus-fundamentals.md
│   ├── antiderivatives-and-indefinite-integrals.md
│   ├── riemann-sums.md
│   ├── definite-integrals.md
│   ├── fundamental-theorem-of-calculus.md
│   ├── integration-rules.md
│   ├── substitution-method.md
│   ├── integration-by-parts.md
│   ├── trigonometric-integration.md
│   ├── partial-fractions.md
│   ├── improper-integrals.md
│   ├── area-between-curves.md
│   ├── volumes-of-revolution.md
│   ├── arc-length-and-surface-area.md
│   └── integral-exercises.py
│
├── 0.8.5 Multivariable Calculus/
│   ├── multivariable-calculus-fundamentals.md
│   ├── functions-of-several-variables.md
│   ├── domain-and-range-multivariable.md
│   ├── partial-derivatives.md
│   ├── higher-order-partial-derivatives.md
│   ├── gradient-and-directional-derivatives.md
│   ├── tangent-planes-and-linearization.md
│   ├── chain-rule-multivariable.md
│   ├── jacobian-matrix.md
│   ├── hessian-matrix.md
│   ├── multiple-integrals.md
│   ├── double-integrals.md
│   ├── triple-integrals.md
│   ├── change-of-variables.md
│   ├── lagrange-multipliers.md
│   └── multivariable-exercises.py
│
├── 0.8.6 Differential Equations/
│   ├── differential-equations-fundamentals.md
│   ├── ordinary-differential-equations.md
│   ├── order-and-degree.md
│   ├── initial-value-problems.md
│   ├── separable-differential-equations.md
│   ├── first-order-linear-equations.md
│   ├── homogeneous-differential-equations.md
│   ├── second-order-differential-equations.md
│   ├── systems-of-differential-equations.md
│   ├── laplace-transforms.md
│   ├── numerical-methods.md
│   └── differential-equations-exercises.py
│
├── 0.8.7 Applications of Calculus/
│   ├── calculus-in-programming.md
│   ├── calculus-in-algorithms.md
│   ├── calculus-in-machine-learning.md
│   ├── calculus-in-neural-networks.md
│   ├── calculus-in-data-science.md
│   ├── calculus-in-physics-and-engineering.md
│   └── real-world-applications.md
│
├── 0.8.8 Python Calculus Tools/
│   ├── calculus-with-python.md
│   ├── numerical-derivatives.py
│   ├── numerical-integration.py
│   ├── sympy-calculus.py
│   ├── scipy-integration.py
│   ├── calculus-visualization.py
│   └── numpy-calculus.py
│
├── 0.8.9 Practical Projects/
│   ├── project-derivative-visualizer.py
│   ├── project-integral-calculator.py
│   ├── project-gradient-descent.py
│   ├── project-function-optimizer.py
│   ├── project-differential-equation-simulator.py
│   ├── project-multivariable-visualizer.py
│   └── projects.md
│
└── 0.8.10 Exercises/
    ├── precalculus-exercises.py
    ├── limits-exercises.py
    ├── differential-calculus-exercises.py
    ├── integral-calculus-exercises.py
    ├── multivariable-exercises.py
    ├── differential-equations-exercises.py
    └── exercises.md
```

---

# 2. Precalculus (Pré-Cálculo)

## Objetivo

Construir a base algébrica e funcional necessária para estudar limites, derivadas e integrais.

### 2.1 Algebra Review (Revisão de Álgebra)

Estudar:

- Operações fundamentais.
- Frações e números racionais.
- Potenciação e radiciação.
- Produtos notáveis.
- Fatoração.
- Equações de primeiro grau.
- Equações de segundo grau.
- Sistemas de equações.
- Inequações.
- Valor absoluto.
- Manipulação de expressões algébricas.

Exemplo:

```python
# Equação: 2x + 6 = 16

x = (16 - 6) / 2

print(x)  # 5
```

### 2.2 Functions and Graphs (Funções e Gráficos)

Estudar:

- Conceito de função.
- Domínio e imagem.
- Contradomínio.
- Variáveis independentes e dependentes.
- Gráficos cartesianos.
- Crescimento e decrescimento.
- Funções pares e ímpares.
- Composição de funções.
- Funções inversas.
- Transformações gráficas.

Notação:

\[
f(x)=y
\]

Exemplo:

\[
f(x)=2x+3
\]

Para \(x=2\):

\[
f(2)=2(2)+3=7
\]

### 2.3 Polynomial Functions (Funções Polinomiais)

- Funções lineares.
- Funções quadráticas.
- Funções cúbicas.
- Polinômios de grau superior.
- Raízes e zeros.
- Fatoração de polinômios.
- Gráficos polinomiais.

### 2.4 Exponential and Logarithmic Functions

- Potências e exponenciais.
- Função exponencial.
- Crescimento exponencial.
- Decaimento exponencial.
- Logaritmos.
- Propriedades dos logaritmos.
- Logaritmo natural.
- Aplicações em crescimento populacional e juros compostos.

Fórmulas:

\[
f(x)=a^x
\]

\[
\log_a(x)=y \iff a^y=x
\]

### 2.5 Trigonometric Functions (Funções Trigonométricas)

- Graus e radianos.
- Círculo trigonométrico.
- Seno.
- Cosseno.
- Tangente.
- Funções trigonométricas inversas.
- Identidades trigonométricas.
- Gráficos trigonométricos.
- Periodicidade.
- Funções trigonométricas compostas.

Identidade fundamental:

\[
\sin^2(x)+\cos^2(x)=1
\]

### 2.6 Sequences and Series (Sequências e Séries)

- Sequências numéricas.
- Progressão aritmética (PA).
- Progressão geométrica (PG).
- Séries finitas.
- Séries infinitas.
- Convergência e divergência.
- Notação de somatório.

---

# 3. Limits and Continuity (Limites e Continuidade)

## Objetivo

Entender o comportamento de uma função quando uma variável se aproxima de determinado valor.

### 3.1 Limits Fundamentals (Fundamentos de Limites)

Estudar:

- Conceito intuitivo de limite.
- Limite de uma função.
- Limites laterais.
- Aproximação pela esquerda e direita.
- Limites gráficos.
- Limites algébricos.
- Existência e inexistência de limites.

Notação:

\[
\lim_{x\to a}f(x)=L
\]

Interpretação:

Quando \(x\) se aproxima de \(a\), o valor de \(f(x)\) se aproxima de \(L\).

### 3.2 Limit Laws (Propriedades dos Limites)

- Soma e subtração.
- Multiplicação.
- Divisão.
- Potências.
- Raízes.
- Composição de funções.

### 3.3 One-Sided Limits (Limites Laterais)

- Limite pela esquerda.
- Limite pela direita.
- Comparação dos limites laterais.
- Descontinuidades.

### 3.4 Limits at Infinity (Limites no Infinito)

- Comportamento de funções no infinito.
- Crescimento de funções.
- Assíntotas horizontais.
- Assíntotas verticais.
- Assíntotas oblíquas.
- Comparação de crescimento.

### 3.5 Indeterminate Forms (Formas Indeterminadas)

Estudar:

- \(0/0\).
- \(\infty/\infty\).
- \(0 \cdot \infty\).
- \(\infty-\infty\).
- \(0^0\).
- \(1^\infty\).
- \(\infty^0\).

### 3.6 L'Hôpital's Rule (Regra de L'Hôpital)

Aplicação para limites que apresentam determinadas formas indeterminadas.

### 3.7 Continuity (Continuidade)

- Continuidade em um ponto.
- Continuidade em um intervalo.
- Funções contínuas.
- Descontinuidades removíveis.
- Descontinuidades por salto.
- Descontinuidades infinitas.
- Teorema do Valor Intermediário.

Condições de continuidade em \(x=a\):

1. \(f(a)\) existe.
2. O limite quando \(x\) tende a \(a\) existe.
3. O limite é igual a \(f(a)\).

---

# 4. Differential Calculus (Cálculo Diferencial)

## Objetivo

Compreender como uma função muda em relação a uma variável. É uma das bases matemáticas da otimização e do treinamento de modelos de Machine Learning.

### 4.1 Derivatives Fundamentals (Fundamentos de Derivadas)

Estudar:

- Conceito de derivada.
- Taxa média de variação.
- Taxa instantânea de variação.
- Inclinação da reta tangente.
- Interpretação geométrica.
- Definição de derivada por limite.
- Derivadas de funções.

Definição:

\[
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}
\]

### 4.2 Basic Derivative Rules (Regras Básicas)

Regra da constante:

\[
\frac{d}{dx}(c)=0
\]

Regra da potência:

\[
\frac{d}{dx}(x^n)=nx^{n-1}
\]

Regra da soma:

\[
(f+g)'=f'+g'
\]

Regra da constante multiplicativa:

\[
(cf)'=cf'
\]

### 4.3 Product and Quotient Rules

Regra do produto:

\[
(fg)'=f'g+fg'
\]

Regra do quociente:

\[
\left(\frac{f}{g}\right)'=
\frac{f'g-fg'}{g^2}
\]

### 4.4 Chain Rule (Regra da Cadeia)

Derivação de funções compostas.

\[
\frac{d}{dx}f(g(x))=f'(g(x))g'(x)
\]

Aplicações:

- Funções compostas.
- Redes neurais.
- Backpropagation.
- Gradientes de funções complexas.

### 4.5 Implicit Differentiation (Derivação Implícita)

- Funções definidas implicitamente.
- Derivação de equações.
- Derivadas de curvas.
- Aplicações geométricas.

### 4.6 Logarithmic Differentiation

- Derivação logarítmica.
- Funções exponenciais complexas.
- Potências com base e expoente variáveis.

### 4.7 Higher-Order Derivatives (Derivadas de Ordem Superior)

- Primeira derivada.
- Segunda derivada.
- Terceira derivada.
- Derivadas sucessivas.
- Interpretação da segunda derivada.
- Concavidade e convexidade.

Notação:

\[
f'(x),\quad f''(x),\quad f'''(x)
\]

### 4.8 Related Rates (Taxas Relacionadas)

- Taxas de variação relacionadas.
- Movimento.
- Velocidade.
- Aceleração.
- Crescimento e decaimento.

### 4.9 Linear Approximation and Differentials

- Aproximação linear.
- Diferenciais.
- Erros e estimativas.
- Aproximação de funções.

### 4.10 Mean Value Theorem (Teorema do Valor Médio)

- Teorema de Rolle.
- Teorema do Valor Médio.
- Interpretação geométrica.
- Aplicações na análise de funções.

### 4.11 Curve Sketching (Construção de Gráficos)

- Intervalos crescentes e decrescentes.
- Pontos críticos.
- Máximos locais.
- Mínimos locais.
- Concavidade.
- Pontos de inflexão.
- Assíntotas.
- Análise completa de funções.

### 4.12 Maxima, Minima and Optimization

- Otimização de funções.
- Máximos e mínimos absolutos.
- Máximos e mínimos relativos.
- Teste da primeira derivada.
- Teste da segunda derivada.
- Problemas de otimização.

Aplicação em IA:

O Gradient Descent utiliza derivadas para encontrar parâmetros que reduzem uma função de custo.

---

# 5. Integral Calculus (Cálculo Integral)

## Objetivo

Estudar acumulação, áreas, volumes e o processo inverso da derivação.

### 5.1 Antiderivatives and Indefinite Integrals

- Primitivas.
- Antiderivadas.
- Integrais indefinidas.
- Constante de integração.
- Relação entre derivação e integração.

Notação:

\[
\int f(x)\,dx=F(x)+C
\]

### 5.2 Riemann Sums (Somas de Riemann)

- Divisão de intervalos.
- Retângulos de aproximação.
- Soma pela esquerda.
- Soma pela direita.
- Soma pelo ponto médio.
- Aproximação de áreas.
- Limite das somas.

### 5.3 Definite Integrals (Integrais Definidas)

- Limites de integração.
- Área com sinal.
- Acumulação.
- Interpretação geométrica.
- Propriedades das integrais definidas.

Notação:

\[
\int_a^b f(x)\,dx
\]

### 5.4 Fundamental Theorem of Calculus

Teorema Fundamental do Cálculo:

- Relação entre derivadas e integrais.
- Teorema Fundamental do Cálculo — Parte 1.
- Teorema Fundamental do Cálculo — Parte 2.
- Cálculo de integrais definidas.

### 5.5 Integration Rules (Regras de Integração)

- Regra da potência.
- Integral de constantes.
- Soma e subtração.
- Integrais exponenciais.
- Integrais logarítmicas.
- Integrais trigonométricas.

### 5.6 Integration Techniques (Técnicas de Integração)

- Substitution Method (Substituição).
- Integration by Parts (Integração por Partes).
- Trigonometric Integration.
- Trigonometric Substitution.
- Partial Fractions (Frações Parciais).

### 5.7 Improper Integrals (Integrais Impróprias)

- Intervalos infinitos.
- Funções com descontinuidades.
- Convergência.
- Divergência.

### 5.8 Applications of Integrals

- Área sob uma curva.
- Área entre curvas.
- Volume de sólidos.
- Método dos discos.
- Método das arruelas.
- Método das cascas cilíndricas.
- Comprimento de arco.
- Área de superfícies.
- Acumulação de grandezas.

---

# 6. Multivariable Calculus (Cálculo Multivariável)

## Objetivo

Estudar funções que dependem de duas ou mais variáveis. Essencial para Machine Learning, otimização, redes neurais e modelos matemáticos.

### 6.1 Functions of Several Variables

- Funções de duas variáveis.
- Funções de três variáveis.
- Funções de várias variáveis.
- Domínio e imagem.
- Gráficos tridimensionais.
- Superfícies.
- Curvas de nível.
- Mapas de contorno.

Exemplo:

\[
f(x,y)=x^2+y^2
\]

### 6.2 Partial Derivatives (Derivadas Parciais)

- Conceito de derivada parcial.
- Derivadas em relação a x.
- Derivadas em relação a y.
- Interpretação geométrica.
- Derivadas parciais de ordem superior.
- Derivadas mistas.

Notação:

\[
\frac{\partial f}{\partial x}
\]

### 6.3 Gradient and Directional Derivatives

- Vetor gradiente.
- Direção de maior crescimento.
- Derivada direcional.
- Vetores unitários.
- Gradientes em funções de várias variáveis.

Notação:

\[
\nabla f=
\begin{bmatrix}
\frac{\partial f}{\partial x}\\
\frac{\partial f}{\partial y}
\end{bmatrix}
\]

### 6.4 Tangent Planes and Linearization

- Planos tangentes.
- Aproximação linear.
- Linearização de funções.
- Diferenciais totais.

### 6.5 Multivariable Chain Rule

- Regra da cadeia com várias variáveis.
- Dependências entre variáveis.
- Composição de funções multivariáveis.
- Aplicações em redes neurais.

### 6.6 Jacobian Matrix (Matriz Jacobiana)

- Derivadas parciais organizadas em matriz.
- Transformações vetoriais.
- Sistemas de funções.
- Mudanças de coordenadas.
- Aplicações em Machine Learning.

### 6.7 Hessian Matrix (Matriz Hessiana)

- Derivadas de segunda ordem.
- Matriz Hessiana.
- Curvatura de funções.
- Classificação de pontos críticos.
- Otimização multivariável.
- Aplicações em algoritmos de otimização.

### 6.8 Multiple Integrals (Integrais Múltiplas)

- Integrais duplas.
- Integrais triplas.
- Integrais iteradas.
- Regiões de integração.
- Coordenadas polares.
- Coordenadas cilíndricas.
- Coordenadas esféricas.
- Mudança de variáveis.
- Jacobiano de transformação.

### 6.9 Lagrange Multipliers (Multiplicadores de Lagrange)

- Otimização com restrições.
- Função objetivo.
- Restrições.
- Pontos candidatos.
- Aplicações em otimização matemática.

---

# 7. Differential Equations (Equações Diferenciais)

## Objetivo

Compreender equações que relacionam uma função desconhecida às suas derivadas. Aplicadas em física, engenharia, simulações, sistemas dinâmicos e modelos de crescimento.

### 7.1 Differential Equations Fundamentals

- Conceito de equação diferencial.
- Variáveis dependentes e independentes.
- Ordem de uma equação.
- Grau de uma equação.
- Soluções gerais.
- Soluções particulares.
- Condições iniciais.
- Condições de contorno.

Exemplo:

\[
\frac{dy}{dx}=2x
\]

### 7.2 Ordinary Differential Equations (ODE)

- Equações diferenciais ordinárias.
- Equações de primeira ordem.
- Equações de segunda ordem.
- Equações lineares.
- Equações não lineares.

### 7.3 Initial Value Problems (Problemas de Valor Inicial)

- Condições iniciais.
- Determinação de constantes.
- Soluções particulares.
- Problemas de evolução temporal.

### 7.4 Separable Differential Equations

- Equações separáveis.
- Separação de variáveis.
- Integração de ambos os lados.
- Solução geral.

### 7.5 First-Order Linear Equations

- Equações lineares de primeira ordem.
- Fator integrante.
- Solução geral.
- Aplicações práticas.

### 7.6 Homogeneous Differential Equations

- Equações homogêneas.
- Substituições.
- Resolução de equações diferenciais.

### 7.7 Second-Order Differential Equations

- Equações de segunda ordem.
- Equações lineares.
- Equações homogêneas.
- Equações não homogêneas.
- Equações com coeficientes constantes.
- Oscilações e sistemas mecânicos.

### 7.8 Systems of Differential Equations

- Sistemas de equações diferenciais.
- Sistemas lineares.
- Sistemas não lineares.
- Representação matricial.
- Estabilidade de sistemas.

### 7.9 Laplace Transforms (Transformadas de Laplace)

- Conceito de transformada de Laplace.
- Transformadas básicas.
- Transformada inversa.
- Propriedades.
- Resolução de equações diferenciais.
- Aplicações em sistemas e circuitos.

### 7.10 Numerical Methods (Métodos Numéricos)

- Método de Euler.
- Euler melhorado.
- Runge-Kutta.
- Soluções aproximadas.
- Erros numéricos.
- Simulações computacionais.

---

# 8. Applications of Calculus (Aplicações do Cálculo)

## 8.1 Calculus in Programming

- Modelagem de funções.
- Análise de taxas de crescimento.
- Aproximação numérica.
- Simulação de sistemas.
- Otimização de operações matemáticas.

## 8.2 Calculus in Algorithms

- Crescimento de funções.
- Otimização de funções de custo.
- Análise matemática de desempenho.
- Métodos numéricos.
- Aproximação de soluções.

**Importante:** cálculo e análise assintótica são áreas diferentes. Para complexidade Big-O, a base principal continua sendo Matemática Discreta e Análise de Algoritmos.

## 8.3 Calculus in Machine Learning

- Funções de custo (Loss Functions).
- Derivadas de funções de erro.
- Gradiente.
- Gradiente descendente.
- Otimização de parâmetros.
- Taxa de aprendizado.
- Convergência.
- Regularização.

## 8.4 Calculus in Neural Networks

- Forward Propagation.
- Backpropagation.
- Chain Rule.
- Partial Derivatives.
- Gradient.
- Jacobian.
- Hessian.
- Otimização de pesos e biases.

## 8.5 Calculus in Data Science

- Otimização estatística.
- Distribuições contínuas.
- Funções de densidade.
- Integração de probabilidades.
- Modelagem matemática.
- Métodos numéricos.

---

# 9. Python Calculus Tools (Cálculo com Python)

## Bibliotecas principais

| Biblioteca | Aplicação |
|---|---|
| NumPy | Operações numéricas e vetoriais |
| SymPy | Cálculo simbólico |
| SciPy | Integração e métodos numéricos |
| Matplotlib | Gráficos e visualizações |
| Pandas | Manipulação de dados |
| Scikit-learn | Aplicações de Machine Learning |

### 9.1 Derivatives with SymPy

```python
import sympy as sp

x = sp.symbols('x')

f = x**3 + 2*x**2 + 5*x

derivative = sp.diff(f, x)

print(derivative)
```

### 9.2 Integrals with SymPy

```python
import sympy as sp

x = sp.symbols('x')

f = x**2 + 3*x

integral = sp.integrate(f, x)

print(integral)
```

### 9.3 Limits with SymPy

```python
import sympy as sp

x = sp.symbols('x')

f = (x**2 - 4) / (x - 2)

result = sp.limit(f, x, 2)

print(result)
```

### 9.4 Numerical Integration with SciPy

```python
from scipy.integrate import quad

def f(x):
    return x**2

result, error = quad(f, 0, 3)

print("Resultado:", result)
print("Erro estimado:", error)
```

### 9.5 Gradient with NumPy

```python
import numpy as np

def f(x):
    return x**2 + 3*x + 2

x = np.linspace(-5, 5, 100)

y = f(x)

gradient = np.gradient(y, x)

print(gradient)
```

### 9.6 Visualization with Matplotlib

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-5, 5, 200)

f = x**2
derivative = 2*x

plt.plot(x, f, label="f(x) = x²")
plt.plot(x, derivative, label="f'(x) = 2x")

plt.xlabel("x")
plt.ylabel("y")
plt.title("Function and Derivative")

plt.legend()
plt.grid()

plt.show()
```

---

# 10. Practical Projects (Projetos Práticos)

## Project 1 — Derivative Visualizer

**Objetivo:** criar uma aplicação que receba uma função e mostre sua derivada.

Funcionalidades:

- Entrada de expressão matemática.
- Cálculo simbólico da derivada.
- Visualização da função original.
- Visualização da derivada.
- Comparação entre as curvas.

Tecnologias: Python, SymPy e Matplotlib.

## Project 2 — Integral Calculator

**Objetivo:** desenvolver uma calculadora de integrais.

Funcionalidades:

- Integrais indefinidas.
- Integrais definidas.
- Cálculo simbólico.
- Integração numérica.
- Visualização da área.

Tecnologias: Python, SymPy, SciPy e Matplotlib.

## Project 3 — Gradient Descent

**Objetivo:** implementar o algoritmo de Gradient Descent.

Funcionalidades:

- Definição de função de custo.
- Cálculo do gradiente.
- Atualização de parâmetros.
- Ajuste de learning rate.
- Visualização da convergência.

Tecnologias: Python e NumPy.

## Project 4 — Function Optimizer

**Objetivo:** desenvolver um sistema para encontrar máximos e mínimos de funções.

Funcionalidades:

- Entrada de função.
- Cálculo de derivadas.
- Identificação de pontos críticos.
- Classificação de máximos e mínimos.
- Visualização gráfica.

Tecnologias: Python, SymPy, SciPy e Matplotlib.

## Project 5 — Differential Equation Simulator

**Objetivo:** simular a evolução de um sistema matemático ao longo do tempo.

Funcionalidades:

- Definição de equação diferencial.
- Condições iniciais.
- Método de Euler.
- Método Runge-Kutta.
- Comparação de resultados.
- Visualização da evolução temporal.

Tecnologias: Python, NumPy, SciPy e Matplotlib.

## Project 6 — Multivariable Visualizer

**Objetivo:** visualizar funções de duas variáveis.

Funcionalidades:

- Entrada de função \(f(x,y)\).
- Gráfico 3D.
- Curvas de nível.
- Vetor gradiente.
- Pontos críticos.

Tecnologias: Python, NumPy, SymPy e Matplotlib.

---

# 11. Exercises (Exercícios)

## Precalculus

1. Resolva equações de primeiro e segundo grau.
2. Determine o domínio de diferentes funções.
3. Construa gráficos de funções lineares e quadráticas.
4. Trabalhe com funções exponenciais e logarítmicas.
5. Converta graus em radianos.
6. Resolva problemas de trigonometria.
7. Trabalhe com sequências e séries.

## Limits and Continuity

1. Calcule limites por substituição direta.
2. Resolva limites por fatoração.
3. Resolva limites laterais.
4. Analise limites no infinito.
5. Identifique formas indeterminadas.
6. Aplique a regra de L'Hôpital.
7. Identifique pontos de descontinuidade.

## Differential Calculus

1. Calcule derivadas de funções polinomiais.
2. Aplique a regra do produto.
3. Aplique a regra do quociente.
4. Resolva derivadas usando a regra da cadeia.
5. Calcule derivadas de segunda ordem.
6. Identifique pontos críticos.
7. Resolva problemas de máximos e mínimos.
8. Faça análise completa de uma função.

## Integral Calculus

1. Resolva integrais indefinidas.
2. Resolva integrais definidas.
3. Aplique substituição.
4. Resolva integrais por partes.
5. Calcule áreas sob curvas.
6. Calcule áreas entre curvas.
7. Resolva integrais impróprias.
8. Calcule volumes de sólidos.

## Multivariable Calculus

1. Determine domínio de funções de duas variáveis.
2. Calcule derivadas parciais.
3. Calcule gradientes.
4. Construa matrizes Jacobianas.
5. Construa matrizes Hessianas.
6. Calcule integrais duplas.
7. Resolva problemas com multiplicadores de Lagrange.

## Differential Equations

1. Identifique ordem e grau de equações.
2. Resolva equações separáveis.
3. Resolva equações lineares de primeira ordem.
4. Resolva problemas de valor inicial.
5. Estude equações de segunda ordem.
6. Aplique o método de Euler.
7. Simule uma equação diferencial com Python.

---

# 12. Cheat Sheet — Fórmulas Essenciais

## Limits

\[
\lim_{x\to a}f(x)=L
\]

## Derivatives

\[
\frac{d}{dx}(x^n)=nx^{n-1}
\]

\[
\frac{d}{dx}(\sin x)=\cos x
\]

\[
\frac{d}{dx}(\cos x)=-\sin x
\]

\[
\frac{d}{dx}(e^x)=e^x
\]

\[
\frac{d}{dx}(\ln x)=\frac{1}{x}
\]

## Chain Rule

\[
(f(g(x)))'=f'(g(x))g'(x)
\]

## Integrals

\[
\int x^n dx=\frac{x^{n+1}}{n+1}+C
\quad (n\neq -1)
\]

\[
\int \frac{1}{x}dx=\ln|x|+C
\]

\[
\int e^x dx=e^x+C
\]

## Gradient

\[
\nabla f=
\begin{bmatrix}
\frac{\partial f}{\partial x_1}\\
\frac{\partial f}{\partial x_2}\\
\vdots\\
\frac{\partial f}{\partial x_n}
\end{bmatrix}
\]

## Differential Equations

\[
\frac{dy}{dx}=f(x)
\]

\[
y=\int f(x)\,dx+C
\]

---

# 13. Study Order (Ordem de Estudo)

| Ordem | Conteúdo | Prioridade |
|---|---|---|
| 1 | Precalculus | Essencial |
| 2 | Limits and Continuity | Essencial |
| 3 | Differential Calculus | Essencial |
| 4 | Integral Calculus | Essencial |
| 5 | Multivariable Calculus | Alta |
| 6 | Differential Equations | Média |
| 7 | Applications of Calculus | Alta |
| 8 | Python Calculus Tools | Alta |
| 9 | Practical Projects | Alta |

**Recomendação:** não pule Precalculus. Dificuldades com álgebra, funções, potências, logaritmos e trigonometria costumam atrapalhar o aprendizado de derivadas e integrais.

---

# 14. Estimated Study Time (Tempo Estimado)

| Módulo | Horas estimadas |
|---|---:|
| Precalculus | 12–18h |
| Limits and Continuity | 8–12h |
| Differential Calculus | 15–22h |
| Integral Calculus | 15–22h |
| Multivariable Calculus | 15–22h |
| Differential Equations | 10–16h |
| Applications of Calculus | 5–8h |
| Python Calculus Tools | 8–12h |
| Practical Projects | 10–15h |
| **Total** | **98–147h** |

Estimativa para estudo introdutório a intermediário, com exercícios e projetos. O domínio aprofundado exige mais prática.

---

# 15. Resources (Recursos de Estudo)

## Cursos e plataformas

- [Khan Academy — Calculus](https://www.khanacademy.org/math/calculus-1)
- [MIT OpenCourseWare — Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/)
- [MIT OpenCourseWare — Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/)
- [Paul's Online Math Notes](https://tutorial.math.lamar.edu/)
- [3Blue1Brown — Essence of Calculus](https://www.3blue1brown.com/topics/calculus)

## Documentação Python

- [SymPy Documentation](https://docs.sympy.org/)
- [NumPy Documentation](https://numpy.org/doc/)
- [SciPy Documentation](https://docs.scipy.org/doc/scipy/)
- [Matplotlib Documentation](https://matplotlib.org/stable/)

## Livros

- Calculus — James Stewart.
- Calculus, Early Transcendentals — James Stewart.
- Thomas' Calculus — George B. Thomas.
- Calculus — Gilbert Strang.

---

# 16. Completion Checklist

## Precalculus
- [ ] Dominar álgebra básica.
- [ ] Compreender funções e gráficos.
- [ ] Dominar exponenciais e logaritmos.
- [ ] Compreender trigonometria.
- [ ] Resolver exercícios de sequências e séries.

## Limits and Continuity
- [ ] Compreender limites.
- [ ] Resolver limites laterais.
- [ ] Resolver limites no infinito.
- [ ] Compreender continuidade.
- [ ] Identificar descontinuidades.

## Differential Calculus
- [ ] Compreender derivadas.
- [ ] Dominar regras de derivação.
- [ ] Aplicar regra da cadeia.
- [ ] Calcular derivadas de ordem superior.
- [ ] Resolver problemas de otimização.

## Integral Calculus
- [ ] Compreender integrais indefinidas.
- [ ] Resolver integrais definidas.
- [ ] Dominar técnicas de integração.
- [ ] Calcular áreas.
- [ ] Compreender o Teorema Fundamental do Cálculo.

## Multivariable Calculus
- [ ] Compreender funções multivariáveis.
- [ ] Calcular derivadas parciais.
- [ ] Calcular gradientes.
- [ ] Compreender Jacobiana e Hessiana.
- [ ] Resolver integrais múltiplas.
- [ ] Aplicar multiplicadores de Lagrange.

## Differential Equations
- [ ] Compreender equações diferenciais.
- [ ] Resolver equações separáveis.
- [ ] Resolver equações lineares de primeira ordem.
- [ ] Compreender equações de segunda ordem.
- [ ] Aplicar métodos numéricos.

## Python and Projects
- [ ] Utilizar SymPy para cálculo simbólico.
- [ ] Utilizar NumPy para operações numéricas.
- [ ] Utilizar SciPy para integração.
- [ ] Criar gráficos com Matplotlib.
- [ ] Desenvolver projetos práticos.

---

# 17. Next Modules — Próximas Etapas

Após concluir o módulo 0.8, avançar para:

- **0.9 — Probability and Statistics:** probabilidade, estatística, distribuições e inferência.
- **1.0 — Discrete Mathematics:** lógica, conjuntos, relações, combinatória e grafos.
- **1.1 — Linear Algebra:** vetores, matrizes, transformações lineares e autovalores.
- **1.2 — Optimization Mathematics:** otimização, convexidade, gradientes e métodos numéricos.
- **1.3 — Machine Learning Mathematics:** fundamentos matemáticos aplicados a modelos de aprendizado.

> **Meta final:** conseguir compreender e aplicar cálculo diferencial, integral e multivariável, resolver problemas matemáticos e implementar métodos numéricos com Python, construindo a base necessária para Machine Learning, Deep Learning e AI Engineering.