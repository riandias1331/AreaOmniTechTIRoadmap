## excel 

## cv


## json
# ==========================
# MANIPULAÇÃO DE ARQUIVOS EM PYTHON
# ==========================

# 1. CSV (Comma Separated Values)
import pandas as pd

# Lendo um arquivo CSV
df_csv = pd.read_csv('dados.csv')  # Substitua pelo caminho do seu arquivo
print("Dados do CSV:")
print(df_csv)

# Escrevendo um DataFrame para CSV
df_csv.to_csv('saida.csv', index=False)

# 2. EXCEL (.xlsx)
# Lendo um arquivo Excel
df_excel = pd.read_excel('planilha.xlsx')  # Substitua pelo caminho do seu arquivo
print("\nDados do Excel:")
print(df_excel)

# Escrevendo um DataFrame para Excel
df_excel.to_excel('saida.xlsx', index=False)

# 3. JSON (JavaScript Object Notation)
import json

# Lendo um arquivo JSON
with open('dados.json', 'r', encoding='utf-8') as f:
    dados_json = json.load(f)
print("\nDados do JSON:")
print(dados_json)

# Escrevendo um dicionário para JSON
novo_dado = {"nome": "Maria", "idade": 30}
with open('saida.json', 'w', encoding='utf-8') as f:
    json.dump(novo_dado, f, ensure_ascii=False, indent=4)

# DICA:
# - Para manipular arquivos CSV e Excel, o pandas é muito prático.
# - Para JSON, use o módulo json da biblioteca padrão.
# - Sempre confira o caminho dos arquivos e se eles existem antes de ler.