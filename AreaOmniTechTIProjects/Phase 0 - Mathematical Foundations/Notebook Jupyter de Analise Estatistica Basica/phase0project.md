# Script PowerShell - Criar pasta e README.md para o Projeto da Phase 0

$phaseFolder = "Phase 0 - Mathematical Foundations"
$projectFolder = "Notebook Jupyter de Analise Estatistica Basica"
$readmePath = "$phaseFolder\$projectFolder\README.md"

# Cria as pastas
New-Item -ItemType Directory -Path $phaseFolder -Force | Out-Null
New-Item -ItemType Directory -Path "$phaseFolder\$projectFolder" -Force | Out-Null

# Conteúdo do README.md (guia completo do projeto)
$readmeContent = @"
# Notebook Jupyter de Análise Estatística Básica

**Projeto da Phase 0 – Mathematical Foundations**  
**Objetivo**: Aplicar conceitos básicos de estatística, álgebra linear e visualização de dados usando Python.

---

## Descrição do Projeto

Neste notebook, você vai:
- Carregar um dataset simples
- Calcular estatísticas descritivas (média, mediana, variância, desvio padrão)
- Explorar distribuições de probabilidade
- Criar gráficos claros e informativos
- Explicar conceitos de vetores e matrizes com exemplos práticos

Esse projeto consolida os fundamentos matemáticos necessários para Data Science, Machine Learning e Computação Quântica.

---

## Tecnologias Usadas

- Python 3
- Jupyter Notebook
- NumPy → cálculos numéricos
- Pandas → manipulação de dados
- Matplotlib / Seaborn → visualização

---

## Estrutura do Notebook (sugestão de seções)

1. **Introdução**
   - Objetivo do projeto
   - Dataset escolhido (descreva a fonte)

2. **Importação das bibliotecas**
   ```python
   import numpy as np
   import pandas as pd
   import matplotlib.pyplot as plt
   import seaborn as sns