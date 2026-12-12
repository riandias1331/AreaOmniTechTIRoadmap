# Análise de Dados Quantitativos, Probabilidade e Estatística com Python — Guia de Estudos Organizado

## Introdução

Este guia reúne os conceitos fundamentais da disciplina de **Análise de Dados Quantitativos, Probabilidade e Estatística**, com ênfase na aplicação prática em Python. O conteúdo abrange desde medidas estatísticas descritivas (média, mediana, desvio padrão e quartis) até distribuições de probabilidade (Binomial, Poisson, Uniforme, Exponencial e Normal), esperança matemática, variáveis aleatórias discretas e contínuas, além do uso de bibliotecas Python (NumPy, Pandas, SciPy, Matplotlib e Seaborn) para análise e visualização de dados.

---

## 1. Tópicos da Disciplina

* **Tema 2:** Análise de Dados Quantitativos com Python
* **Tema 3:** Probabilidades
* **Tema 4:** Probabilidade e Independência
* **Tema 5:** Variáveis Aleatórias Discretas Unidimensionais
* **Tema 6:** Variáveis Aleatórias Contínuas Unidimensionais
* **Tema 7:** Python Aplicado a Estatística e Probabilidade
* **Tema 8:** *(a definir conforme material)*

---

## 2. Estatística Descritiva e Python

### 2.1 Medidas de tendência central

| Medida | Definição | Função Python |
| :--- | :--- | :--- |
| **Média aritmética** | Soma dos valores dividida pelo número de observações | `numpy.mean()` ou `pandas.Series.mean()` |
| **Mediana** | Valor central que divide o conjunto em duas partes iguais | `numpy.median()` ou `pandas.Series.median()` |
| **Moda** | Valor mais frequente | `scipy.stats.mode()` ou `pandas.Series.mode()` |
| **Média geométrica** | Raiz $n$-ésima do produto dos valores (útil para taxas de crescimento) | `scipy.stats.gmean()` |

### 2.2 Medidas de dispersão

| Medida | Definição | Função Python |
| :--- | :--- | :--- |
| **Desvio padrão** | Raiz quadrada da variância; mede a dispersão em torno da média | `numpy.std()` ou `pandas.Series.std()` |
| **Variância** | Média dos quadrados dos desvios em relação à média | `numpy.var()` ou `pandas.Series.var()` |

### 2.3 Quartis

Os quartis dividem os dados ordenados em quatro partes iguais:

* **Q1 (primeiro quartil):** 25% dos dados estão abaixo dele.
* **Q2 (segundo quartil):** equivale à mediana (50%).
* **Q3 (terceiro quartil):** 75% dos dados estão abaixo dele.

**Função Python:** `pandas.Series.describe()` ou `numpy.percentile(dados, [25, 50, 75])`.

> **Questão respondida:** A função `describe()` da biblioteca Pandas retorna contagem, média, desvio padrão, mínimo, quartis (25%, 50%, 75%) e máximo — exatamente o que a empresa *Corp e Co* precisa para obter Q1, Q2 e Q3.

### 2.4 Identificação de outliers

**Função Python:** `matplotlib.pyplot.boxplot()` — o gráfico de caixa (*boxplot*) exibe a distribuição dos dados, destacando quartis, mediana e *outliers* (valores atípicos).

---

## 3. Probabilidade

### 3.1 Conceitos fundamentais

* **Experimento aleatório:** processo cujo resultado não pode ser previsto com certeza.
* **Espaço amostral ($\Omega$):** conjunto de todos os resultados possíveis.
* **Evento:** subconjunto do espaço amostral.
* **Probabilidade:** medida da chance de ocorrência de um evento, variando de $0$ a $1$.

### 3.2 Probabilidade condicional e independência

* **Probabilidade condicional:** $P(A\vert{}B) = \frac{P(A \cap B)}{P(B)}$, desde que $P(B) > 0$.
* **Independência:** dois eventos $A$ e $B$ são independentes se $P(A \cap B) = P(A) \cdot P(B)$. Nesse caso, $P(A\vert{}B) = P(A)$.

### 3.3 Operadores lógicos

Em probabilidade, os operadores lógicos são fundamentais:

* **E (interseção):** $P(A \cap B)$ — ambos os eventos ocorrem.
* **OU (união):** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ — pelo menos um ocorre.
* **NÃO (complemento):** $P(A^c) = 1 - P(A)$ — o evento não ocorre.

### 3.4 Teorema da Probabilidade Total

Se $B_1, B_2, \dots, B_n$ formam uma partição do espaço amostral, então:

$$P(A) = \sum_{i=1}^{n} P(A\vert{}B_i) \cdot P(B_i)$$

---

## 4. Variáveis Aleatórias Discretas Unidimensionais

Uma **variável aleatória discreta** assume valores finitos ou infinitamente enumeráveis (geralmente inteiros não negativos), resultantes de contagens.

### 4.1 Distribuição Binomial

Modela o número de sucessos em $n$ tentativas independentes, cada uma com probabilidade $p$ de sucesso.

* **Função de probabilidade:** $P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}$
* **Exemplo:** Um estudante marca ao acaso as respostas de um teste de 10 questões com 4 alternativas cada. A probabilidade de acerto em cada questão é $p = 1/4$. O número mais provável de acertos é $n \cdot p = 10 \cdot 0{,}25 = 2{,}5$ — arredondando, 2 ou 3 acertos.
* **Função Python:** `scipy.stats.binom.pmf(k, n, p)` para probabilidade pontual; `binom.cdf(k, n, p)` para probabilidade acumulada.

### 4.2 Distribuição de Poisson

Modela o número de ocorrências de um evento em um intervalo fixo de tempo ou espaço, com taxa média $\lambda$.

* **Função de probabilidade:** $P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}$
* **Exemplo:** Uma empresa de *delivery* recebe em média 4 pedidos por hora. Em um intervalo de 2 horas, $\lambda = 8$. A distribuição de Poisson é adequada para modelar o número de pedidos nesse intervalo.
* **Função Python:** `scipy.stats.poisson.pmf(k, mu)` ou `poisson.cdf(k, mu)`.

> **Questão respondida:** Em um processo de Poisson homogêneo com intensidade $\lambda$ por hora, se chegaram 8 clientes em 8 horas, a probabilidade de chegar exatamente 5 clientes nas primeiras 4 horas é calculada com $\lambda = 1$ cliente/hora e $t = 4$ horas, resultando em $\lambda t = 4$. Usando a fórmula de Poisson: $P(X = 5) = \frac{e^{-4} 4^5}{5!}$.

### 4.3 Esperança matemática

A esperança matemática $E(X)$ representa o valor médio esperado de uma variável aleatória. Para uma amostra, é estimada pela média aritmética dos valores observados.

**Propriedades:**

* $E(aX + b) = aE(X) + b$
* $E(X + Y) = E(X) + E(Y)$
* $E(XY) = E(X)E(Y)$ **apenas se $X$ e $Y$ forem independentes** — esta é a expressão que nem sempre é válida para variáveis aleatórias quaisquer.

---

## 5. Variáveis Aleatórias Contínuas Unidimensionais

Uma **variável aleatória contínua** assume valores em um intervalo real, resultantes de medições (tempo, peso, altura, temperatura).

### 5.1 Distribuição Uniforme

Todos os valores em um intervalo $[a, b]$ têm a mesma probabilidade.

* **Função densidade:** $f(x) = \frac{1}{b-a}$ para $a \leq x \leq b$.
* **Média:** $\frac{a+b}{2}$ | **Variância:** $\frac{(b-a)^2}{12}$.
* **Exemplo:** Distribuição uniforme no intervalo $[1, 5]$: $\text{média} = 3$, $\text{variância} = \frac{16}{12} = \frac{4}{3}$.
* **Função Python:** `scipy.stats.uniform.pdf(x, loc, scale)`.

### 5.2 Distribuição Exponencial

Modela o tempo entre eventos em um processo de Poisson. Possui um parâmetro de taxa $\lambda$ (ou média $\mu = 1/\lambda$).

* **Função densidade:** $f(x) = \lambda e^{-\lambda x}$ para $x \geq 0$.
* **Função de sobrevivência:** $P(T > t) = e^{-\lambda t}$.
* **Exemplo:** Tempo de vida com média de 2000 horas ($\lambda = 1/2000$): $P(T > 2000) = e^{-1}$.
* **Função Python:** `scipy.stats.expon.pdf(x, scale=1/lambda)`.

### 5.3 Distribuição Normal

Modela variáveis contínuas com distribuição simétrica em torno da média $\mu$, com desvio padrão $\sigma$.

* **Teorema Central do Limite:** a soma de muitas variáveis aleatórias independentes tende a uma distribuição normal, independentemente da distribuição original.
* **Padronização:** $Z = \frac{X - \mu}{\sigma}$, onde $Z \sim N(0, 1)$.
* **Exemplo:** $X_1, \dots, X_{25}$ independentes com $\mu = 40$, $\sigma = 20$. Soma $Y$: $E[Y] = 25 \cdot 40 = 1000$; $DP(Y) = \sqrt{25} \cdot 20 = 100$. Para $Y > 1100$: $Z = \frac{1100 - 1000}{100} = 1$, $P(Z > 1) = 1 - 0{,}8413 = 0{,}1587$ ($15{,}87\%$).
* **Função Python:** `scipy.stats.norm.pdf(x, loc, scale)`, `norm.cdf(x, loc, scale)`.

---

## 6. Python Aplicado a Estatística e Probabilidade

### 6.1 Bibliotecas essenciais

| Biblioteca | Uso principal |
| :--- | :--- |
| **NumPy** | Cálculos numéricos, *arrays*, funções estatísticas (`mean`, `median`, `std`, `var`) |
| **Pandas** | Manipulação de dados tabulares, `describe()`, quartis, limpeza |
| **SciPy** | Distribuições de probabilidade (`binom`, `poisson`, `expon`, `norm`, `uniform`), testes estatísticos |
| **Matplotlib** | Gráficos: `plt.pie()` (setores), `plt.boxplot()` (caixa), `plt.hist()` (histograma), `plt.bar()` (barras), `plt.scatter()` (dispersão) |
| **Seaborn** | Gráficos estatísticos com estética aprimorada, integração com Pandas |

### 6.2 Funções-chave para cada tarefa

| Tarefa | Função Python |
| :--- | :--- |
| **Calcular mediana** | `numpy.median(dados)` ou `pandas.Series.median()` |
| **Calcular desvio padrão** | `numpy.std(dados)` ou `pandas.Series.std()` |
| **Calcular soma total** | `numpy.sum(dados)` ou `pandas.Series.sum()` |
| **Calcular variância** | `numpy.var(dados)` |
| **Obter quartis** | `pandas.Series.describe()` ou `numpy.percentile(dados, [25, 50, 75])` |
| **Identificar outliers** | `matplotlib.pyplot.boxplot()` |
| **Gráfico de setores (pizza)** | `matplotlib.pyplot.pie()` |
| **Histograma** | `matplotlib.pyplot.hist()` ou `seaborn.histplot()` |
| **Distribuição exponencial** | `scipy.stats.expon` |
| **Distribuição binomial** | `scipy.stats.binom` |
| **Distribuição de Poisson** | `scipy.stats.poisson` |
| **Distribuição normal** | `scipy.stats.norm` |

### 6.3 Exemplo de código: histograma com Seaborn (Iris)

```python
import seaborn as sns
import matplotlib.pyplot as plt

# Filtrar apenas a espécie setosa
dados_setosa = iris.loc[iris["species"] == "setosa", "petal_length"]

# Criar histograma
sns.histplot(dados_setosa, color="green")
plt.xlabel("Comprimento da pétala")
plt.ylabel("Frequência")
plt.title("Histograma - Setosa")
plt.xlim(1, 2)
plt.show()


## 7. Resumo das Questões do Simulado

| Questão | Tema | Resposta |
| :--- | :--- | :--- |
| **1** | Quartis com Python (*Corp e Co*) | **A** — `describe()` da biblioteca Pandas |
| **2** | Probabilidade de acerto do assistente virtual (80%) | 80% (probabilidade da próxima pergunta) |
| **3** | Probabilidade de selecionar um homem (7 homens em 15 alunos) | $7/15$ |
| **4** | Número mais provável de acertos (10 questões, 4 alternativas) | 2 ou 3 (arredondamento de $2{,}5$) |
| **5** | Distribuição de Poisson (4 pedidos/hora, intervalo de 2 horas) | $\lambda = 8$ para o intervalo |
| **6** | Processo de Poisson (8 clientes em 8 horas; 5 nas primeiras 4 horas) | $P(X=5) = \frac{e^{-4} 4^5}{5!}$ |
| **7** | Esperança matemática (tempo de duração de baterias) | **E** — Média aritmética dos tempos |
| **8** | Gráfico de setores em Python | **A** — `plt.pie()` |
| **9** | Distribuição uniforme (1 a 5 sabores) | **C** — Probabilidade de escolher um sabor específico |
| **10** | Distribuição binomial ($n=30$, $p=0{,}009$; $\leq 1$ defeituosa) | **D** — Aproximadamente $0{,}97$ |

---

## 8. Resumo das Questões da Prova

| Questão | Tema | Resposta |
| :--- | :--- | :--- |
| **1** | Dado lançado 3 vezes, soma 5, $P(\text{2º lançamento} = 2)$ | **D** — $1/3$ |
| **2** | Divisor positivo de 60 ser primo | **A** — $1/4$ |
| **3** | Carlos ($2/3$) e Joana ($3/4$) resolverem problema independente | **B** — $11/12$ |
| **4** | Funções Python: mediana, desvio padrão, soma | **B** — `median(dados)`, `std(dados)`, `sum(dados)` |
| **5** | Função e biblioteca para variância | **A** — `var()` da NumPy |
| **6** | Propriedade nem sempre válida da esperança | **C** — $E(XY) = E(X)E(Y)$ |
| **7** | Constante $k$ em $f(x) = \frac{x}{12} + k$ em $[0,3]$ | **D** — $5/24$ |
| **8** | Uniforme $[1,5]$: média e variância | **E** — $3$ e $4/3$ |
| **9** | Função para identificar *outliers* | **A** — `plt.boxplot()` |
| **10** | Histograma Seaborn (Iris, setosa, verde) | **A** — Código com filtragem e `plt.xlim(1, 2)` |

---

## 9. Questões Complementares

### Questão A
Urna com 8 bolinhas azuis e 4 vermelhas (total 12). Retiram-se duas sem reposição. Probabilidade de a 1ª ser vermelha e a 2ª ser azul?
* **Resposta:** **B** — $8/33$.
* **Cálculo:** $\frac{4}{12} \times \frac{8}{11} = \frac{1}{3} \times \frac{8}{11} = \frac{8}{33}$.

### Questão B
Objetivo de selecionar uma amostra representativa e aleatória numa pesquisa de satisfação.
* **Resposta:** **D** — Assegurar que a amostra reflita as características e opiniões da população como um todo.

### Questão C
Distribuição uniforme (5 a 15 minutos). Probabilidade de fazer efeito em até 10 minutos.
* **Resposta:** **C** — $0{,}5$.
* **Cálculo:** $P(X \leq 10) = \frac{10-5}{15-5} = \frac{5}{10} = 0{,}5$.

### Questão D
Anagramas de PETROBRAS (9 letras, 2 R). Probabilidade de os dois R ficarem juntos.
* **Resposta:** **B** — $2/9$.
* **Cálculo:** $\frac{8!}{9!/2!} = \frac{2}{9}$.

### Questão E
Tabela de frequências (duração de chamadas). Mediana e Q3.
* **Resposta:** **A** — $10{,}5$ e $12{,}95$.
* **Cálculo:** $\text{Mediana} = 10{,}5$; $\text{Q3} = 12{,}95$ (conforme tabela de frequências acumuladas).

### Questão F
Probabilidade de chover depois de amanhã, sabendo que choveu hoje ($P(\text{chuva}|\text{chuva}) = 0{,}7$; $P(\text{chuva}|\text{não chuva}) = 0{,}4$).
* **Resposta:** **C** — $0{,}61$.
* **Cálculo:** $0{,}7 \times 0{,}7 + 0{,}3 \times 0{,}4 = 0{,}49 + 0{,}12 = 0{,}61$.

### Questão G
$X_1, \dots, X_{25} \sim N(40, 20)$. $Y = \sum X_i$. $P(Y > 1100)$.
* **Resposta:** **B** — $15{,}87\%$.
* **Cálculo:** $E[Y] = 1000$, $DP(Y) = 100$, $Z = 1$, $P(Z > 1) = 0{,}1587$.

### Questão H
Função de densidade da distribuição exponencial no Python.
* **Resposta:** **B** — `expon` (da biblioteca `scipy.stats`).

### Questão I
Biblioteca Python para gráfico de setores (pizza).
* **Resposta:** **A** — Matplotlib (`plt.pie()`).

### Questão J
Alternativa que representa variável aleatória discreta.
* **Resposta:** **C** — Quantidade de produtos vendidos por uma loja durante um dia. *(As demais — temperatura, tempo, altura, distância — são variáveis contínuas).*

---

## 10. Considerações Finais

A disciplina de **Análise de Dados Quantitativos com Python** integra três pilares: estatística descritiva (medidas de tendência central e dispersão), probabilidade (conceitos fundamentais, condicional e independência) e variáveis aleatórias (distribuições discretas e contínuas). O domínio das bibliotecas Python — NumPy, Pandas, SciPy, Matplotlib e Seaborn — é essencial para aplicar esses conceitos na prática.

### Dicas de revisão

1. **Domine as funções Python:** `describe()` (Pandas) para quartis; `var()` (NumPy) para variância; `plt.pie()` para setores; `plt.boxplot()` para *outliers*; `expon` (SciPy) para distribuição exponencial.
2. **Diferencie discreta de contínua:** contagens (inteiros) = discreta; medições (reais) = contínua.
3. **Pratique a identificação de distribuições:** Binomial (sucessos em $n$ tentativas), Poisson (eventos por intervalo), Uniforme (intervalo fixo), Exponencial (tempo entre eventos) e Normal (Teorema Central do Limite).
4. **Atenção às propriedades da esperança:** $E(XY) = E(X)E(Y)$ só é válida para variáveis independentes.
5. **Treine a interpretação de gráficos:** *boxplot* (quartis e *outliers*), histograma (distribuição de frequências) e pizza (proporções).