# 📊 Roadmap: Data Scientist — Guia visual e prático

![badge](https://img.shields.io/badge/role-Data%20Scientist-blue)
![python](https://img.shields.io/badge/lang-Python-yellow)
![ml](https://img.shields.io/badge/field-Machine%20Learning-orange)

Guia claro e objetivo para evoluir de Júnior → Pleno → Sênior em Data Science, com checklist, projetos e plano de estudo.

## Sumário

- [Visão Geral](#visão-geral)
- [10 Passos Essenciais](#10-passos-essenciais)
- [Checklist por Nível](#checklist-por-nível)
- [Projetos Recomendados (portfólio)](#projetos-recomendados-portfólio)
- [Plano de Estudo: 90 dias](#plano-de-estudo-90-dias)
- [Ferramentas e Comandos úteis](#ferramentas-e-comandos-úteis)
- [Certificações e Recursos](#certificações-e-recursos)
- [Bullets para currículo](#bullets-para-currículo)

---

## Visão Geral

Objetivo: aprender a coletar, limpar, analisar e transformar dados em decisões por meio de modelos e visualizações. Crescer tecnicamente (modelos e infra) e traduzir resultados para o negócio.

---

## 10 Passos Essenciais

1. Matemática & Estatística: probabilidade, estatística descritiva, inferência e álgebra linear básica.
2. Programação em Python: pandas, NumPy, visualização com Matplotlib/Seaborn.
3. SQL: consultas, joins, agregações e otimização básica.
4. EDA e Feature Engineering: limpeza, tratamento de missing, transformação e criação de features.
5. Modelos clássicos: regressão, classificação, árvores, ensembles (RandomForest, XGBoost).
6. Avaliação e validação: cross-validation, métricas (ROC-AUC, RMSE), prevenção de overfitting.
7. Deep Learning e NLP (quando aplicável): PyTorch/TensorFlow, embeddings, transformers.
8. Engenharia e infra: pipelines ETL, Spark, Data Lakes/Warehouses.
9. MLOps: versionamento de modelos, CI/CD para ML, monitoramento de drift (MLflow, Seldon).
10. Projetos reais e comunicação: dashboards, apresentações e storytelling com dados.

---

## Checklist por Nível

- **Júnior**
	- Estatística básica e Python (pandas, NumPy)
	- SQL: SELECT, JOIN, GROUP BY
	- EDA e visualização (Seaborn/Matplotlib)
	- Projeto: análise exploratória + relatório

- **Pleno**
	- Modelos base: RandomForest, XGBoost, SVM
	- Pipelines de dados e testes automatizados
	- Deploy básico de modelos (API simples)
	- Big Data básico: Spark/BigQuery

- **Sênior**
	- Deep Learning avançado, NLP ou CV
	- Arquitetura de dados e governança
	- MLOps: monitoramento, retraining e CI/CD
	- Comunicação estratégica e liderança técnica

---

## Projetos Recomendados (portfólio)

- Análise exploratória + dashboard interativo (Streamlit/Plotly Dash)
- Modelo preditivo com pipeline de ETL e validação (scikit-learn/XGBoost)
- API de predição com FastAPI + container Docker
- Projeto de Deep Learning (NLP ou CV) com notebooks reproduzíveis

Cada projeto deve conter: README, dados (ou link), notebooks, scripts de treino e instruções de deploy.

---

## Plano de Estudo: 90 dias (exemplo)

| Semana | Foco |
|---:|---|
| 1-2 | Estatística, Python básico, pandas |
| 3-4 | SQL e EDA (projeto pequeno) |
| 5-6 | Modelos clássicos e avaliação |
| 7-8 | Feature engineering e pipelines |
| 9-11 | Deploy + CI básico (API Docker) |
| 12 | Deep Learning introdutório / revisão |

---

## Ferramentas e Comandos úteis

- Criar ambiente (venv):

```bash
python -m venv .venv
source .venv/bin/activate   # Linux/Mac
.venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

- Instalar pacotes comuns:

```bash
pip install pandas numpy scikit-learn matplotlib seaborn jupyterlab
pip install xgboost lightgbm mlflow fastapi uvicorn
```

- Rodar um notebook:

```bash
jupyter lab
```

---

## Certificações & Recursos

- Cursos: Coursera (Andrew Ng), Fast.ai, DataCamp (prática)
- Leitura: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow"
- Plataformas: Kaggle (competitions + datasets), Papers with Code

---

## Bullets para currículo

- "Desenvolveu pipeline de ML com ETL automatizado e deploy via FastAPI/Docker, reduzindo latência X%."
- "Projetou e avaliou modelos preditivos (XGBoost) com validação cruzada e tracking de experimentos (MLflow)."
- "Implementou dashboards interativos para monitoramento de KPIs e tomada de decisão do negócio."

---

Se quiser, eu posso:

- Gerar um README detalhado para um dos projetos (ex: API + Docker).
- Criar template `requirements.txt` e `Dockerfile` para um projeto de predição.
- Inserir diagramas Mermaid para arquitetura de dados.
