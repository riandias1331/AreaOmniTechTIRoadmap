# 5º Semestre – Superfaculdade AreaTIOmnitech  
---
🔹 📊 Visualização de Dados e Data Analyst (Excel, Power BI)

## 📌 O que você vai aprender

Visualização de Dados e Data Analyst foca na criação de **representações visuais claras** e na **análise de dados** para extrair insights acionáveis, utilizando ferramentas como Excel e Power BI.

Este módulo explora:
- ✓ Técnicas de visualização eficazes
- ✓ Dashboards interativos
- ✓ Análise de dados avançada
- ✓ Transformação de dados em estratégia

**Roadmap:** Alinha com Seção 13 (Data Science)

---

## 🎯 História e Contexto

A visualização de dados ganhou destaque com o aumento do volume de dados na **década de 2010**, impulsionada por:

| Ferramenta | Ano | Impacto |
|-----------|-----|--------|
| Excel | 1985 | Primeira planilha eletrônica |
| Power BI | 2013 | BI moderno e interativo |

Em 2025, essas ferramentas são amplamente usadas em **negócios, finanças, marketing e tecnologia** para suportar tomada de decisão baseada em dados, integrando-se com ciência de dados e inteligência artificial.

---

## 1️⃣ Fundamentos de Visualização de Dados

### 📖 Definição
> Visualização de dados transforma **informações complexas** em gráficos, tabelas e dashboards para facilitar a **interpretação e comunicação de insights**.

### 🎨 Tipos de Visualização

| Tipo | Uso | Exemplo |
|------|-----|---------|
| **Gráficos de Barras** | Comparar categorias | Vendas por região |
| **Gráficos de Linha** | Mostrar tendências | Receita mensal |
| **Gráficos de Dispersão** | Identificar correlações | Preço vs. quantidade |
| **Mapas de Calor** | Destacar intensidade | Tráfego por área |

### 🎯 Princípios de Design

✅ **Clareza** - Mensagem principal evidente  
✅ **Simplicidade** - Remover elementos desnecessários  
✅ **Contraste Visual** - Cores que destacam dados importantes  
✅ **Dashboards** - Painéis interativos que agregam múltiplas visualizações  
✅ **Storytelling** - Narrativas visuais para engajar stakeholders

### 💼 Aplicações Práticas

- Relatórios de vendas em e-commerce
- Monitoramento de KPIs em tempo real
- Análise de desempenho em marketing digital


---

## 2️⃣ Excel para Data Analyst

### 📖 Definição
> Excel é uma **ferramenta de planilhas** para manipulação, análise e visualização de dados, amplamente usada por analistas.

### 🔧 Funcionalidades Principais

#### Fórmulas e Funções Essenciais

```
=SUM(A:A)           → Soma todos os valores
=AVERAGE(A:A)       → Calcula a média
=VLOOKUP()          → Busca valores em tabelas
=IF(A2>100,"Alto","Baixo")  → Condição para classificar
=COUNTIF()          → Conta elementos que atendem critério
```

#### Tabelas Dinâmicas
Agrupam e resumem dados automaticamente
- Exemplo: Somar vendas por categoria
- Fácil reorganização e filtragem

#### Gráficos
Criar visualizações direto na planilha
- Barras, linhas, pizza e mais

#### Recursos Avançados
- **Power Query** - Importa e transforma dados (CSV, SQL, APIs)
- **Power Pivot** - Modela dados complexos com relacionamentos

### 🛠️ Exemplo Prático: Tabela Dinâmica

**Objetivo:** Resumir vendas por região

```
1. Importar dados (Produto, Região, Valor)
2. Inserir → Tabela Dinâmica
3. Configurar: Região (linhas) | Valor (soma)
4. Resultado: Total de vendas por região
```

### 💼 Aplicações

- Análise de dados financeiros
- Relatórios de estoque
- Segmentação de clientes


---

## 3️⃣ Power BI

### 📖 Definição
> Power BI é uma **plataforma de business intelligence** da Microsoft para criar **dashboards interativos** e visualizações avançadas.

### 🔄 Fluxo de Trabalho

```
📥 Importar Dados → 🔧 Transformar → 🎨 Modelar → 📊 Visualizar → 🚀 Compartilhar
```

### 🎯 Funcionalidades Principais

#### 📥 Conexão de Dados
Conecte-se a múltiplas fontes:
- Excel, CSV, SQL, APIs
- Dados em nuvem (Azure, etc)

#### 🔧 Transformação (Power Query)
Limpe e prepare seus dados:
- Remover nulos e duplicatas
- Juntar tabelas
- Reformatar dados

#### 🔗 Modelagem de Dados
Crie relacionamentos entre tabelas:
```
Tabela: Clientes ←→ Pedidos ←→ Produtos
```

#### 📐 DAX (Data Analysis Expressions)
Linguagem poderosa para cálculos:
```
Total Vendas = SUM(Pedidos[Valor])
Média por Produto = AVERAGE(Pedidos[Valor])
Filtro Dinâmico = CALCULATE(SUM(...), FILTER(...))
```

#### 📊 Visualizações
- Gráficos (barras, linhas, pizza)
- Mapas geográficos
- Cartões de KPI
- Tabelas interativas
- Medidores e indicadores

#### 🎛️ Filtros e Segmentações
Permita interação dinâmica:
- Segmentar por ano, região, categoria
- Filtros em cascata

### 🛠️ Exemplo Prático: Dashboard de Vendas

```
1️⃣ Importar CSV com dados de vendas
2️⃣ Transformar com Power Query
   → Remover duplicatas
   → Formatar datas
3️⃣ Criar visualizações:
   • Gráfico de barras (vendas por região)
   • Gráfico de linha (tendência mensal)
   • Cartão (total de vendas)
4️⃣ Adicionar segmentação por categoria
5️⃣ Publicar para compartilhamento
```

### 💼 Aplicações

- Dashboards corporativos para KPIs
- Análise de performance de campanhas
- Monitoramento de métricas em tempo real
- Relatórios executivos


---

## 4️⃣ Integração com Ciência de Dados

### 🐍 Python e Pandas
Excel e Power BI complementam Pandas para análises rápidas e visuais.

**Exemplo:** Exportar DataFrame do Pandas para Excel e criar tabelas dinâmicas

```python
import pandas as pd

# Criar dataframe
df = pd.read_csv('vendas.csv')

# Exportar para Excel
df.to_excel('analise_vendas.xlsx')

# Luego abrir em Excel ou Power BI
```

### 📊 EDA (Exploratory Data Analysis)
Visualizações no Excel/Power BI ajudam a:
- Identificar padrões
- Descobrir outliers
- Preparar para modelagem em Python

### 🔮 Contexto 2025
**Combinação Híbrida:** Python + Excel/Power BI para pipelines de dados completos

```
Dados Brutos → Python (limpeza) → Excel/Power BI (visualização) → Dashboards
```


---

## 5️⃣ Exemplos Práticos

### 📋 Excel: Tabela Dinâmica

**Dataset:** Vendas

| Produto | Região | Valor |
|---------|--------|-------|
| Mouse | SP | 50 |
| Teclado | RJ | 100 |
| Monitor | MG | 500 |

**Passos:**
1. Selecionar dados
2. Inserir → Tabela Dinâmica
3. Configurar: Região em linhas, Valor em valores (soma)

**Resultado:**

| Produto | Soma de Valor |
|---------|---------------|
| Mouse | 50 |
| Teclado | 100 |
| Monitor | 500 |

---

### 📊 Power BI: Dashboard

**Dataset:** Vendas com Data, Produto, Valor, Região

**Passos:**
```
1. Importar dados via Power Query
2. Criar visualizações:
   • Gráfico de barras (vendas por região)
   • Cartão (total de vendas)
3. Adicionar segmentação por ano
4. Publicar dashboard
```

---

### 📈 Gráfico em Excel

**Criar gráfico de linhas para vendas mensais:**
```
1. Selecionar colunas: Mês | Valor
2. Inserir → Gráfico de Linha
3. Formatar título e eixos
```




---

## 6️⃣ Mini Exercícios Práticos

### 🎯 Nível Básico

1. **Excel - Tabela Dinâmica**
   - Use um dataset com: Produto, Quantidade, Valor
   - Crie uma tabela dinâmica resumindo por produto
   - Calcule o total de vendas

2. **Excel - Gráfico**
   - Crie um gráfico de barras
   - Compare vendas por região
   - Formate com títulos e legendas

3. **Power BI - Dashboard Simples**
   - Importe um CSV de vendas
   - Crie um gráfico de linhas (tendência)
   - Adicione um cartão com total vendido

### 🎯 Nível Intermediário

4. **Power Query - Limpeza de Dados**
   - Use Power Query no Power BI
   - Limpe valores nulos em coluna de preços
   - Remova duplicatas

5. **Power BI - Medida DAX**
   - Crie uma medida em DAX
   - Calcule a média de vendas por produto
   - Exiba em um cartão interativo


---

## 7️⃣ Mini Exercícios Teóricos

### 💭 Questões para Aprofundar

1. **Diferenças Fundamentais**
   - Qual a diferença entre tabelas dinâmicas no Excel e dashboards no Power BI?

2. **Por que Visualizar?**
   - Por que visualizações são importantes para a tomada de decisão?
   - Dê um exemplo prático

3. **Transformação de Dados**
   - Como o Power Query facilita a transformação de dados?
   - Cite um caso prático

4. **Vantagens de DAX**
   - Qual a vantagem de usar DAX em Power BI em vez de fórmulas no Excel?

5. **Interatividade**
   - Como segmentações no Power BI melhoram a interatividade de dashboards?

6. **Relevância em 2025**
   - Por que Excel continua relevante em 2025 para data analysts?

---

## 8️⃣ Gabarito: Exercícios Práticos

### ✅ Tabela Dinâmica (Excel)

**Dataset:**

| Produto | Quantidade | Valor |
|---------|-----------|-------|
| Mouse | 10 | 50 |
| Teclado | 5 | 100 |
| Monitor | 2 | 500 |

**Processo:**
```
1. Selecionar dados
2. Inserir → Tabela Dinâmica
3. Configurar: Produto em linhas, Valor em valores (soma)
```

**Resultado:**

| Produto | Soma de Valor |
|---------|--------------|
| Mouse | 50 |
| Teclado | 100 |
| Monitor | 500 |



---

### ✅ Gráfico de Barras (Excel)

**Passos:**
```
1. Selecionar colunas Região e Valor
2. Inserir → Gráfico de Barras
3. Resultado: Barras mostrando valores por região (SP, RJ, MG)
```

---

### ✅ Dashboard no Power BI

**Processo:**
```
1. Importar CSV com Data, Produto, Valor
2. Criar gráfico de linhas
   └─ Eixo X: Data | Eixo Y: Valor
3. Adicionar cartão com SUM(Valor)
4. Incluir segmentação por Produto
```

---

### ✅ Power Query - Limpeza de Nulos

**Passos:**
```
1. Importar CSV no Power BI
2. Abrir Power Query
3. Selecionar coluna Preço
4. Transformar → Substituir Valores
5. Substituir nulos por mediana
```

---

### ✅ Medida DAX - Média de Vendas

```dax
MediaVendas = AVERAGE(Pedidos[Valor])
```

**Resultado:** Exibe média de vendas em um cartão

---

## 9️⃣ Gabarito: Exercícios Teóricos

### 💡 Tabelas Dinâmicas vs. Dashboards

| Aspecto | Excel | Power BI |
|--------|-------|---------|
| **Estrutura** | Resumem dados em planilha | Múltiplas visualizações |
| **Interatividade** | Estática/Limitada | Filtros dinâmicos |
| **Escopo** | Uma planilha | Relatório completo |
| **Compartilhamento** | Arquivo local | Publicado online |

---

### 💡 Importância das Visualizações

✨ **Facilitam identificação de padrões e anomalias**

Exemplo: Gráfico de linha mostra queda de vendas → Indica necessidade de ação

---

### 💡 Power Query e Transformação

🔧 **Automatiza:**
- Limpeza e junção de dados de múltiplas fontes
- Exemplo: Juntar dados de vendas de CSV e SQL, removendo duplicatas

---

### 💡 DAX vs. Fórmulas Excel

| Critério | DAX | Excel |
|----------|-----|-------|
| **Complexidade** | Cálculos avançados | Cálculos básicos |
| **Datasets** | Grandes volumes | Conjuntos pequenos |
| **Relacionamentos** | ✅ Suporta | ❌ Limitado |
| **Exemplo** | CALCULATE filtra dinamicamente | VLOOKUP mais estático |

---

### 💡 Segmentações no Power BI

🎛️ **Benefícios:**
- Filtragem interativa por usuários
- Exemplo: Segmentar vendas por ano, região ou categoria
- Melhora experiência do usuário

---

### 💡 Relevância do Excel em 2025

📈 **Por que continua essencial:**
- ✅ Simplicidade de uso
- ✅ Acessibilidade universal
- ✅ Integração com Power BI
- ✅ Análises rápidas e pontuais

---

## 🔟 Desafios Práticos

### 🚀 Desafio 1: Relatório de Vendas Completo

**Objetivo:** Criar análise integrada entre Excel e Power BI

**Tarefas:**
1. Usar Excel para criar tabela dinâmica a partir de dataset de vendas
2. Criar gráfico de barras mostrando vendas por região
3. Exportar resultado para Power BI
4. Criar dashboard interativo com segmentações

**Entrega:** Screenshots e arquivo Power BI

---

### 🚀 Desafio 2: Análise de KPIs

**Objetivo:** Monitorar métricas-chave de desempenho

**Tarefas:**
1. Criar dashboard no Power BI com KPIs:
   - Total de vendas
   - Média por região
   - Crescimento mês a mês
2. Adicionar segmentações:
   - Por período (ano/mês)
   - Por categoria de produto
3. Criar medidas DAX customizadas

**Entrega:** Dashboard publicado com documentação
---

## 📚 Recursos Recomendados

### 📖 Livros
- **Storytelling with Data** - Cole Nussbaumer Knaflic
  - Foco em narrativa visual e comunicação de dados

### 🌐 Documentação Oficial
- **[Power BI Documentation](https://docs.microsoft.com/en-us/power-bi/)**
  - Guias oficiais, tutoriais e best practices

- **[Microsoft Learn: Excel for Data Analysis](https://learn.microsoft.com/)**
  - Cursos estruturados e certificações

### 🎓 Plataformas de Aprendizado
- **[Coursera: Data Visualization with Power BI](https://coursera.org/)**
  - Cursos completos com certificado

### 📊 Dados para Praticar
- **[Kaggle Datasets](https://kaggle.com/datasets)**
  - Datasets reais para explorar e analisar
---

## ✨ Dicas para o Sucesso

### 🖥️ Ambiente

**Instalações necessárias:**
- ✅ **Excel** - Versão recente (Microsoft 365)
- ✅ **Power BI Desktop** - Gratuito
  - Download: www.powerbi.microsoft.com

### ⏱️ Cronograma Recomendado

```
Semana 1-2: Fundamentos + Excel
├─ 1h/dia: Fórmulas e funções
└─ 1h/dia: Tabelas dinâmicas e gráficos

Semana 3-4: Power BI Básico
├─ 1h/dia: Importação e transformação
└─ 1h/dia: Visualizações e dashboards

Semana 5-6: Projetos Práticos
├─ 2h/dia: Análise de datasets reais
└─ 1h/dia: Documentação e apresentação
```

### 📊 Prática Extra

**Projeto 13:** Análise de Dataset Real
- Buscar dataset no Kaggle
- Explorar com Excel (tabelas, gráficos)
- Criar dashboard completo no Power BI
- Documentar insights encontrados

---

## 🎯 Contexto 2025

> Prepare-se para:
> - **Business Intelligence** avançado
> - **Relatórios corporativos** interativos
> - **Integração com ML** (Python + Power BI)
> - **Dados em tempo real** e análise contínua

---

## 📤 Entrega Final

### GitHub Gist com:
✅ Respostas dos exercícios práticos  
✅ Capturas de tela dos dashboards  
✅ Descrições e insights obtidos  
✅ Links para datasets utilizados  

**→ [Envie o link do Gist aqui]**