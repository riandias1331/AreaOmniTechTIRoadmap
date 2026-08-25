# 📊 5º Semestre – Superfaculdade AreaTIOmnitech
## 🔹 Ciência de Dados I (Python para Data Science, Pandas, NumPy)

Ciência de Dados I introduz ferramentas e técnicas para análise de dados, com foco em Python, Pandas e NumPy. Este módulo explora manipulação, limpeza e visualização de dados, fundamentais para ciência de dados, machine learning e big data em 2025. O objetivo é capacitar o estudante a processar datasets, extrair insights e preparar dados para análises avançadas.

**Roadmap**: Alinha com Seção 13 (Data Science).

---

## 📚 Sumário
- [História e Contexto](#história-e-contexto)
- [1. Fundamentos de Ciência de Dados](#1-fundamentos-de-ciência-de-dados)
- [2. Python para Data Science](#2-python-para-data-science)
- [3. NumPy: Computação Numérica](#3-numpy-computação-numérica)
- [4. Pandas: Manipulação de Dados](#4-pandas-manipulação-de-dados)
- [5. Exemplos Práticos](#5-exemplos-práticos)
- [6. Mini Exercícios Práticos](#6-mini-exercícios-práticos)
- [7. Mini Exercícios Teóricos](#7-mini-exercícios-teóricos)
- [8. Respostas dos Exercícios Práticos](#8-respostas-dos-exercícios-práticos)
- [9. Respostas dos Exercícios Teóricos](#9-respostas-dos-exercícios-teóricos)
- [10. Desafios Práticos](#10-desafios-práticos)
- [11. Recursos Essenciais](#11-recursos-essenciais)
- [12. Dicas para o Sucesso](#12-dicas-para-o-sucesso)
- [Entrega Final](#entrega-final)

---

## História e Contexto
Ciência de dados emergiu na década de 2010 com o crescimento de big data e machine learning, impulsionada por ferramentas como Python (1991), NumPy (2005) e Pandas (2008). Em 2025, essas bibliotecas são pilares para análise de dados em áreas como finanças, saúde, marketing e tecnologia, integrando-se a frameworks de ML e plataformas de nuvem.

---

## 1. Fundamentos de Ciência de Dados

### 📖 Definição
Ciência de dados combina estatística, programação e conhecimento de domínio para extrair insights de dados estruturados e não estruturados.

### 🔑 Conceitos-Chave
- **Python**: Linguagem versátil para ciência de dados, com bibliotecas como Pandas, NumPy, Matplotlib e Scikit-learn.
- **NumPy**: Biblioteca para computação numérica, com arrays multidimensionais e operações matemáticas eficientes.
- **Pandas**: Biblioteca para manipulação de dados, com estruturas como DataFrames e Series para análise tabular.
- **Pipeline de Dados**: Etapas de coleta, limpeza, exploração, análise e visualização.
- **EDA (Exploratory Data Analysis)**: Análise exploratória para entender padrões e anomalias nos dados.

### 💡 Aplicações
- Previsão de vendas em e-commerce.
- Análise de sentimentos em redes sociais.
- Detecção de fraudes em transações financeiras.

---

# 2️⃣ Python para Data Science

## ✨ Por Que Python?

| Aspecto | Vantagem |
|--------|----------|
| **Sintaxe** | Simples, legível e intuitiva |
| **Comunidade** | Maior comunidade Data Science |
| **Bibliotecas** | Pandas, NumPy, Matplotlib, Scikit-learn |
| **Integração** | Jupyter, VSCode, IDEs modernas |
| **Performance** | Otimizações em C para operações numéricas |

## 🛠️ Ferramentas Essenciais

### 📓 Jupyter Notebook
```
┌─────────────────────────────┐
│ Célula de Código            │ → Executa Python
├─────────────────────────────┤
│ Saída / Gráficos            │ → Visualização
├─────────────────────────────┤
│ Célula de Markdown          │ → Documentação
└─────────────────────────────┘
```
- Ambiente interativo para experimentação
- Ideal para análise exploratória

### 📦 Anaconda
- Distribuição Python completa
- Pré-instalada com bibliotecas populares
- Gerenciar ambientes virtuais facilmente

### 📥 Gerenciadores de Pacotes

```bash
# pip (Python Package Index)
pip install pandas numpy matplotlib

# conda (Anaconda Package Manager)
conda install pandas numpy matplotlib
```

## 🚀 Setup Rápido

```bash
# 1. Criar ambiente virtual
conda create -n data-science python=3.10
conda activate data-science

# 2. Instalar bibliotecas principais
pip install pandas numpy matplotlib scikit-learn jupyter

# 3. Iniciar Jupyter
jupyter notebook
```

---

# 3️⃣ NumPy: Computação Numérica

## 📖 Definição

**NumPy é a biblioteca fundamental para computação científica em Python**, fornecendo arrays multidimensionais e funções matemáticas otimizadas.

## 🔑 Conceitos-Chave

### 📦 Arrays Multidimensionais

```python
import numpy as np

# Array 1D
arr = np.array([1, 2, 3])
print(arr * 2)  # [2, 4, 6]

# Array 2D (Matriz)
matrix = np.array([[1, 2], [3, 4]])
print(matrix.shape)  # (2, 2)

# Array 3D
tensor = np.zeros((2, 3, 4))
print(tensor.shape)  # (2, 3, 4)
```

**Vantagens**:
- ✅ Armazenamento contíguo em memória
- ✅ Operações vetorizadas (muito mais rápidas)
- ✅ Suporta múltiplas dimensões

### ⚡ Operações Vetorizadas

```python
# ❌ LENTO: Loop Python
result = []
for i in range(len(arr1)):
    result.append(arr1[i] + arr2[i])

# ✅ RÁPIDO: Operação vetorizada
result = arr1 + arr2  # Otimizado em C
```

**Velocidade: 100-1000x mais rápido!**

### 📐 Funções Matemáticas Essenciais

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `np.mean()` | Média aritmética | `np.mean([1,2,3])` → 2.0 |
| `np.std()` | Desvio padrão | `np.std([1,2,3])` → 0.816 |
| `np.median()` | Mediana | `np.median([1,2,3])` → 2.0 |
| `np.sum()` | Soma | `np.sum([1,2,3])` → 6 |
| `np.max() / min()` | Máximo/Mínimo | `np.max([1,2,3])` → 3 |
| `np.var()` | Variância | `np.var([1,2,3])` → 0.667 |

## 💡 Aplicações Reais

```
Dataset Bruto
    ↓
[NumPy] Cálculos estatísticos
    ↓
[Pandas] Limpeza e transformação
    ↓
[ML] Treinamento de modelos
```

| Aplicação | Uso |
|-----------|-----|
| 📊 **Estatística** | Calcular médias, variância, correlações |
| 🔄 **Pré-processamento** | Normalizar e padronizar dados |
| 🧠 **Machine Learning** | Operações de matrizes em algoritmos |
| 🖼️ **Processamento de Imagens** | Manipulação de pixels (arrays 3D) |

---

# 4️⃣ Pandas: Manipulação de Dados

## 📖 Definição

**Pandas é a biblioteca padrão para análise de dados tabulares em Python**, oferecendo DataFrames (como spreadsheets) e Series (colunas).

## 🔑 Estruturas Principais

### 📋 DataFrame

```python
import pandas as pd

df = pd.DataFrame({
  'nome': ['Ana', 'João', 'Maria'],
  'idade': [25, 30, 22],
  'cidade': ['SP', 'RJ', 'MG']
})

print(df)
#    nome  idade cidade
# 0   Ana     25     SP
# 1  João     30     RJ
# 2 Maria     22     MG
``` 

**Características**:
- ✅ Colunas nomeadas (como Excel)
- ✅ Índices de linha
- ✅ Tipos heterogêneos (int, str, float, etc)

### 📊 Series

```python
# Uma coluna isolada
series = df['idade']
print(series)
# 0    25
# 1    30
# 2    22
```

## 🔧 Operações Essenciais

### 📥 Leitura de Dados

```python
# CSV
df = pd.read_csv('vendas.csv')

# Excel
df = pd.read_excel('dados.xlsx')

# SQL
df = pd.read_sql('SELECT * FROM tabela', conexao)

# JSON
df = pd.read_json('dados.json')
```

### 🧹 Limpeza de Dados

| Problema | Solução | Código |
|----------|---------|--------|
| **Valores nulos** | Preencher ou remover | `df.fillna(valor)` ou `df.dropna()` |
| **Duplicatas** | Remover cópias | `df.drop_duplicates()` |
| **Outliers** | Filtrar extremos | `df[df['col'] < limite]` |
| **Tipos errados** | Converter tipo | `df['col'].astype(int)` |

**Exemplo Completo**:
```python
# Preencher nulos com média
df['preco'].fillna(df['preco'].mean(), inplace=True)

# Remover duplicatas
df.drop_duplicates(inplace=True)

# Remover outliers (fora de 3 desvios padrão)
mean = df['preco'].mean()
std = df['preco'].std()
df = df[(df['preco'] > mean - 3*std) & (df['preco'] < mean + 3*std)]
```

### 🔍 Filtros e Agrupamentos

```python
# Filtrar maiores de 25 anos
df[df['idade'] > 25]

# Múltiplas condições
df[(df['idade'] > 25) & (df['cidade'] == 'SP')]

# Agrupar e calcular
df.groupby('cidade')['idade'].mean()  # Média por cidade
df.groupby('categoria')['preco'].sum()  # Total por categoria
```

### 🔗 Junções (Merges)

```python
df_pedidos = pd.DataFrame({
    'nome': ['Ana', 'João'],
    'pedido': [1, 2]
})

# Inner join (apenas matches)
df.merge(df_pedidos, on='nome', how='inner')

# Left join (mantém df esquerdo)
df.merge(df_pedidos, on='nome', how='left')
```

## 💡 Aplicações Reais

| Aplicação | Exemplo |
|-----------|---------|
| 📊 **Análise de Vendas** | Agrupar vendas por região, calcular total |
| 🔄 **ETL** | Extrair dados, limpar, carregar em banco |
| 📈 **Relatórios** | Gerar dashboards automatizados |
| 🧠 **Preparação ML** | Normalizar dados antes de treinar modelo |

---

# 5️⃣ Exemplos Práticos

## 📋 Exemplo 1: Carregar e Limpar Dados

```python
import pandas as pd

# Carregar CSV
df = pd.read_csv('vendas.csv')

# Verificar primeiras linhas
print(df.head())

# Preencher valores nulos com mediana
df['preco'].fillna(df['preco'].median(), inplace=True)

# Verificar se há nulos restantes
print(df.isnull().sum())

# Exibir resultado
print(df.head())
```

## 📊 Exemplo 2: Análise Exploratória (EDA)

```python
import matplotlib.pyplot as plt

# Estatísticas descritivas
print(df.describe())
# Mostra: count, mean, std, min, 25%, 50%, 75%, max

# Histograma de preços
df['preco'].hist(bins=20, edgecolor='black')
plt.xlabel('Preço (R$)')
plt.ylabel('Frequência')
plt.title('Distribuição de Preços')
plt.show()

# Verificar distribuição
print(f"Assimetria: {df['preco'].skew()}")
print(f"Curtose: {df['preco'].kurtosis()}")
```

## 📈 Exemplo 3: Agrupamento e Filtros

```python
# Vendas totais por categoria
vendas_por_categoria = df.groupby('categoria')['preco'].sum()
print(vendas_por_categoria)

# Filtrar vendas acima de R$100
vendas_altas = df[df['preco'] > 100]
print(f"Vendas > R$100: {len(vendas_altas)} registros")

# Múltiplos critérios
filtrado = df[(df['preco'] > 100) & (df['categoria'] == 'Eletrônicos')]
print(filtrado)
```

## 🔢 Exemplo 4: Operações com NumPy

```python
import numpy as np

# Converter coluna Pandas para NumPy array
precos = df['preco'].to_numpy()

# Normalização (Z-score)
media = np.mean(precos)
desvio = np.std(precos)
normalizados = (precos - media) / desvio

print(f"Preços normalizados: {normalizados[:5]}")

# Padronização (Min-Max)
min_val = np.min(precos)
max_val = np.max(precos)
padronizados = (precos - min_val) / (max_val - min_val)

print(f"Preços padronizados [0,1]: {padronizados[:5]}")
```

---

# 6️⃣ Mini Exercícios Práticos

| # | Exercício | Dificuldade |
|---|-----------|-------------|
| **1** | Carregue um CSV com vendas (produto, preco, quantidade) e calcule total (preco * quantidade) | 🟢 Fácil |
| **2** | Use NumPy para calcular média e desvio padrão de preços | 🟢 Fácil |
| **3** | Crie um DataFrame de clientes (nome, idade, cidade) e filtre idade > 30 | 🟢 Fácil |
| **4** | Agrupe dataset por categoria e calcule soma de vendas | 🟡 Médio |
| **5** | Trate valores nulos, preenchendo com mediana | 🟡 Médio |

---

# 7️⃣ Mini Exercícios Teóricos

| # | Pergunta | Nível |
|---|----------|-------|
| **T1** | Explique a diferença entre Pandas DataFrame e NumPy array | 🟢 |
| **T2** | Por que operações vetorizadas são mais eficientes que loops? | 🟢 |
| **T3** | Como a limpeza de dados impacta qualidade? Dê um exemplo | 🟡 |
| **T4** | Qual a importância da análise exploratória (EDA)? | 🟡 |
| **T5** | Como Pandas facilita junções de datasets? Caso prático? | 🟡 |
| **T6** | Por que Python é preferido para ciência de dados em 2025? | 🔴 |

---

# 8️⃣ Respostas dos Exercícios Práticos

## ✅ Resposta 1: Total Vendido

```python
import pandas as pd

df = pd.DataFrame({
  'produto': ['Mouse', 'Teclado', 'Monitor'],
  'preco': [50, 100, 500],
  'quantidade': [10, 5, 2]
})

df['total'] = df['preco'] * df['quantidade']
print(df)
#    produto  preco  quantidade  total
# 0    Mouse     50         10    500
# 1  Teclado    100          5    500
# 2  Monitor    500          2   1000
```

## ✅ Resposta 2: Média e Desvio Padrão

```python
import numpy as np

precos = np.array([50, 100, 500])
print(f"Média: {np.mean(precos):.2f}")  # 216.67
print(f"Desvio Padrão: {np.std(precos):.2f}")  # 196.96
```

## ✅ Resposta 3: Filtrar Clientes

```python
import pandas as pd

df = pd.DataFrame({
  'nome': ['Ana', 'João', 'Maria'],
  'idade': [25, 35, 22],
  'cidade': ['SP', 'RJ', 'MG']
})

print(df[df['idade'] > 30])
#    nome  idade cidade
# 1  João     35    RJ
```

## ✅ Resposta 4: Soma por Categoria

```python
df = pd.DataFrame({
  'produto': ['Mouse', 'Teclado', 'Monitor'],
  'preco': [50, 100, 500],
  'categoria': ['Periféricos', 'Periféricos', 'Monitores']
})

print(df.groupby('categoria')['preco'].sum())
# categoria
# Monitores        500
# Periféricos      150
```

## ✅ Resposta 5: Tratar Valores Nulos

```python
df = pd.DataFrame({
  'produto': ['Mouse', 'Teclado', 'Monitor'],
  'preco': [50.0, None, 500.0]
})

print("Antes:")
print(df)

df['preco'].fillna(df['preco'].median(), inplace=True)
print("\nDepois:")
print(df)
#    produto  preco
# 0    Mouse   50.0
# 1  Teclado  275.0
# 2  Monitor  500.0
```

---

# 9️⃣ Respostas dos Exercícios Teóricos

## 🔹 T1: DataFrame vs. NumPy Array

| Aspecto | DataFrame | Array |
|---------|-----------|-------|
| **Estrutura** | Tabular com colunas nomeadas | Multidimensional homogêneo |
| **Tipos de Dados** | Heterogêneos (int, str, float) | Homogêneos |
| **Índices** | Linhas e colunas nomeadas | Numéricos apenas |
| **Performance** | Boa para manipulação | Excelente para computação |
| **Uso** | Análise de dados | Cálculos numéricos |

**Exemplo**:
- DataFrame: Tabela de vendas com produto, preço, quantidade
- Array: Matriz para cálculos matemáticos ou ML

## 🔹 T2: Eficiência de Operações Vetorizadas

```python
# ❌ LENTO: Loop Python (interpretado)
resultado = []
for i in range(1000000):
    resultado.append(arr1[i] + arr2[i])

# ✅ RÁPIDO: Operação vetorizada (compilada em C)
resultado = arr1 + arr2
```

**Por quê é mais rápido?**
- Evita overhead de Python
- Usa otimizações em C/BLAS
- **Speedup: 100-1000x mais rápido**

## 🔹 T3: Limpeza de Dados Impacta Qualidade

```
❌ DADOS SUJOS
├── Valores nulos → Viés em cálculos
├── Duplicatas → Contagem errada
├── Outliers → Distorcem média/desvio
└── Tipos errados → Erro em operações
        ↓
📉 ANÁLISES RUINS

✅ DADOS LIMPOS
├── Sem nulos → Cálculos precisos
├── Sem duplicatas → Resultados exatos
├── Sem outliers extremos → Estatísticas reais
└── Tipos corretos → Operações seguras
        ↓
📈 ANÁLISES CONFIÁVEIS
```

**Exemplo**: Preço com nulo preenchido com média evita viés em previsão de vendas.

## 🔹 T4: Importância da Análise Exploratória (EDA)

```
Dados Brutos → [EDA] → Insights → Decisões
```

**O que EDA faz?**
- 🔍 Identifica padrões e tendências
- 🎯 Detecta anomalias e outliers
- 📊 Descobre relacionamentos entre variáveis
- ⚠️ Valida qualidade dos dados
- 💡 Gera hipóteses para testes

**Exemplo**: Histogramas revelam que preços têm distribuição bimodal (dois picos) em vez de normal.

## 🔹 T5: Junções com Pandas (Merges)

```
┌──────────────────┐    ┌──────────────────┐
│ DataFrame A      │    │ DataFrame B      │
│ Nome | Idade     │    │ Nome | Cidade    │
├──────────────────┤    ├──────────────────┤
│ Ana  │ 25       │    │ Ana  │ SP       │
│ João │ 30       │    │ João │ RJ       │
│ Maria│ 22       │    │ Maria│ MG       │
└──────────────────┘    └──────────────────┘
        │                      │
        └──────[MERGE]─────────┘
                   ↓
    ┌──────────────────────────────┐
    │ Resultado (inner join)       │
    │ Nome | Idade | Cidade        │
    ├──────────────────────────────┤
    │ Ana  │ 25   │ SP           │
    │ João │ 30   │ RJ           │
    │ Maria│ 22   │ MG           │
    └──────────────────────────────┘
```

**Caso Prático**: Juntar dados de clientes com pedidos para análise de comportamento de compra.

## 🔹 T6: Python Preferido em 2025

| Fator | Vantagem |
|-------|----------|
| **Sintaxe** | Simples e legível = aprende rápido |
| **Comunidade** | Maior comunidade Data Science |
| **Bibliotecas** | Pandas, NumPy, Scikit-learn, TensorFlow |
| **Maturidade** | 30+ anos de evolução |
| **Integração** | Jupyter, Colab, Cloud Platforms |
| **Carreira** | Maior demanda no mercado |

---

# 🔟 Desafios Práticos

## 🎯 Desafio 1: Análise Completa de Vendas

### Tarefas
1. Carregue um dataset de vendas em CSV
2. Calcule métricas:
   - Média de preço por categoria
   - Mediana de quantidade vendida
   - Total de vendas por região
3. Crie visualizações:
   - Histograma de preços
   - Gráfico de barras de vendas por categoria
   - Box plot de preços por região

### Entrega
- Notebook Jupyter com análise completa
- Insights descobertos
- Recomendações baseadas em dados

---

## 🎯 Desafio 2: Pipeline ETL Completo

### Tarefas
1. **Extract**: Carregue dados de múltiplas fontes (CSV, Excel)
2. **Transform**:
   - Limpe valores nulos (dropna ou fillna)
   - Filtre outliers (3-sigma rule)
   - Agrupe dados por região e categoria
   - Crie novas colunas derivadas
3. **Load**: Salve dados processados em CSV
4. **Análise**:
   - Use NumPy para normalizar coluna de preço (Z-score)
   - Calcule correlações
   - Gere relatório em HTML

### Entrega
- Script Python reutilizável
- Dados limpos e padronizados
- Relatório automatizado

---

# 1️⃣1️⃣ Recursos Essenciais

## 📚 Livros Recomendados

| Livro | Autor | Foco | Nível |
|-------|-------|------|-------|
| **Python for Data Analysis** | Wes McKinney | Pandas em profundidade | 🟡 Médio |
| **Hands-On Machine Learning** | Aurélien Géron | ML com Python | 🟡 Médio |
| **Fluent Python** | Luciano Ramalho | Python avançado | 🔴 Avançado |

## 🌐 Documentação Oficial

- 🐼 **Pandas**: https://pandas.pydata.org/docs/
- 🔢 **NumPy**: https://numpy.org/doc/
- 🎓 **Scikit-learn**: https://scikit-learn.org/
- 📊 **Matplotlib**: https://matplotlib.org/

## 📊 Datasets para Praticar

| Plataforma | Descrição |
|-----------|----------|
| **Kaggle** | 50k+ datasets reais |
| **UCI ML** | Datasets clássicos de ML |
| **Google Dataset Search** | Busca em milhões de datasets |
| **World Bank Open Data** | Dados socioeconômicos globais |

## 🛠️ Ferramentas Complementares

```
Jupyter Notebook ──→ Prototipagem
VSCode ──────────→ Desenvolvimento
Google Colab ────→ Cloud Computing
Anaconda ────────→ Ambiente completo
```

---

# 1️⃣2️⃣ Dicas para o Sucesso

## 🎯 Ambiente Recomendado

```bash
# 1. Instalar Anaconda
# https://www.anaconda.com/products/distribution

# 2. Criar ambiente dedicado
conda create -n data-science python=3.10
conda activate data-science

# 3. Instalar bibliotecas
pip install pandas numpy matplotlib scikit-learn jupyter seaborn

# 4. Iniciar Jupyter
jupyter notebook
```

## ⏱️ Cronograma Recomendado

| Semana | Tópicos | Horas/Dia |
|--------|---------|-----------|
| **1** | Fundamentos Python + NumPy | 1.5h |
| **2** | Pandas DataFrames | 2h |
| **3** | Limpeza e EDA | 2h |
| **4** | Projetos práticos | 3h |

## 🚀 Prática Extra

**Projeto 13 (Kaggle)**:
1. Escolha dataset interessante
2. Realize EDA completa
3. Limpe e normalize dados
4. Gere visualizações
5. Documente insights

## 📈 Contexto 2025

```
Data Science ────→ Machine Learning ────→ Deep Learning
(Pandas, NumPy)    (Scikit-learn)         (TensorFlow, PyTorch)
    ↓                    ↓                      ↓
Preparação dados    Modelos preditivos    Redes neurais
Análise exploratória Classificação        Visão computacional
Limpeza de dados    Regressão             NLP
```

## ✅ Checklist de Aprendizado

- [ ] Carregar e explorar CSV/Excel
- [ ] Limpar dados (nulos, duplicatas, outliers)
- [ ] Filtrar e agrupar com Pandas
- [ ] Calcular estatísticas com NumPy
- [ ] Criar visualizações (histograma, boxplot)
- [ ] Normalizar/Padronizar dados
- [ ] Fazer merge/join de datasets
- [ ] Escrever pipeline reutilizável
- [ ] Documentar processo e resultados
- [ ] Comunicar insights em relatório

---

# 📤 Entrega Final

> 🎓 **Crie um GitHub Gist com**:
> - ✅ Respostas dos exercícios (1-6)
> - ✅ Exemplos de código comentados
> - ✅ Visualizações (screenshots de gráficos)
> - ✅ Análise de um dataset real
> - ✅ Documentação de insights
> 
> **Responda com o link do Gist para validação** ✓