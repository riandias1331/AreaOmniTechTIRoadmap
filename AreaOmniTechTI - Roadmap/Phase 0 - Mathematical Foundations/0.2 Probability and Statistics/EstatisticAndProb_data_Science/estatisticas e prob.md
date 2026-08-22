# Estatística e Probabilidade — Fundamentos Matemáticos

## 🚀 Introdução

Estatística é a ciência que estuda **coleta, organização, análise e interpretação de dados**.  
Probabilidade é a **medida da chance de ocorrência de eventos**.

---

## 🧮 Medidas de Tendência Central

### Média (Aritmética)

A média é a soma de todos os valores dividida pelo número de elementos.

\[
\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}
\]

**Exemplo:**

\[
\text{Dados: } 2, 5, 7, 10
\]

\[
\bar{x} = \frac{2+5+7+10}{4} = 6
\]

---

### Mediana

O valor que divide os dados ao meio.

- **n ímpar**: elemento central  
- **n par**: média dos dois elementos centrais

**Exemplo:**

- Dados: 3, 7, 9 → Mediana = 7  
- Dados: 2, 4, 6, 8 → Mediana = (4+6)/2 = 5

---

### Moda

O valor que aparece com maior frequência.

- Dados: 1, 2, 2, 3, 4 → Moda = 2

---

## 📊 Medidas de Dispersão

### Variância

A variância mede o **quanto os valores estão afastados da média**.

\[
\sigma^2 = \frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{n}
\]

### Desvio Padrão

Raiz quadrada da variância:

\[
\sigma = \sqrt{\sigma^2}
\]

**Exemplo:**

- Dados: 2, 4, 6  
- Média: 4  
- Variância: \(( (2-4)^2 + (4-4)^2 + (6-4)^2 ) / 3 = 8/3 \approx 2,67\)  
- Desvio padrão: \(\sigma \approx 1,63\)

---

## 📈 Probabilidade

Probabilidade de um evento A ocorrer:

\[
P(A) = \frac{\text{Número de casos favoráveis}}{\text{Número de casos possíveis}}
\]

**Exemplo:**

- Lançar um dado → Probabilidade de sair 3: \( P = \frac{1}{6} \)

---

### Probabilidade Condicional

Probabilidade de A ocorrer dado que B ocorreu:

\[
P(A|B) = \frac{P(A \cap B)}{P(B)}
\]

---

### Probabilidade de Eventos Combinados

- **Eventos independentes:** \( P(A \cap B) = P(A) \cdot P(B) \)  
- **Eventos mutuamente exclusivos:** \( P(A \cup B) = P(A) + P(B) \)

---

## 📊 Distribuições de Probabilidade

### Distribuição Uniforme

Todos os resultados têm **mesma probabilidade**.  

\[
P(x) = \frac{1}{n}
\]

---

### Distribuição Binomial

Número de sucessos em n ensaios independentes, com probabilidade p:

\[
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}
\]

---

### Distribuição Normal (Gaussiana)

- Forma de sino, centrada na média \(\mu\)  
- Desvio padrão \(\sigma\) indica dispersão  

\[
f(x) = \frac{1}{\sigma \sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}
\]

---

## 💡 Observações

- **Média** é sensível a valores extremos (outliers)  
- **Mediana** é mais robusta em distribuições assimétricas  
- **Moda** é útil em dados categóricos  
- Sempre visualize dados com **histogramas**, **boxplots** e **gráficos de dispersão**  
- Entender **dispersão** é tão importante quanto entender tendência central
