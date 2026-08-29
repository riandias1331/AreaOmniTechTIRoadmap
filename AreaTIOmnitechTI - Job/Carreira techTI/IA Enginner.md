# 🤖 Roadmap: IA Engineer — Guia prático e visual

![badge](https://img.shields.io/badge/role-IA%20Engineer-blue)
![ml](https://img.shields.io/badge/field-IA%20%2F%20ML-orange)
![prod](https://img.shields.io/badge/focus-Production%20Ready-green)

Guia conciso para construir carreira como IA Engineer (Model Engineering / ML Engineer focado em produção). Estrutura: visão, passos essenciais, checklist por nível, projetos e recursos.

## Sumário

- [Visão Geral](#visão-geral)
- [10 Passos Essenciais](#10-passos-essenciais)
- [Checklist por Nível](#checklist-por-nível)
- [Projetos Recomendados (portfólio)](#projetos-recomendados-portfólio)
- [Plano de Estudo: 90 dias](#plano-de-estudo-90-dias)
- [Ferramentas e Comandos úteis](#ferramentas-e-comandos-úteis)
- [Recursos e Certificações](#recursos-e-certificações)

---

## Visão Geral

IA Engineer = ponte entre pesquisa/modelos e engenharia de produção. Entregas típicas: modelos eficientes, APIs de inferência, pipelines de dados/treino, observability e deployment escalável.

Foco: confiabilidade, latência, custo, segurança e reprodutibilidade.

---

## 10 Passos Essenciais

1. Fundamentos: estatística, álgebra linear básica e probabilidade.
2. Programação e infra: Python, containers (Docker), Linux.
3. Modelagem: scikit-learn, PyTorch/TensorFlow — treino e inferência.
4. Engenharia de dados: SQL, pipelines (Airflow, Prefect), armazenamento de features.
5. MLOps e CI/CD: testes, versionamento (DVC/MLflow), pipelines automatizados.
6. Deploy de modelos: FastAPI/Flask, TorchServe, Triton, serverless.
7. Otimização e quantização: reduzir latência e footprint (ONNX, quantização INT8).
8. Observability: métricas, logs, monitoramento de drift e alertas.
9. Segurança e governança: privacidade, compliance, controle de acesso.
10. Projetos reais: colocar modelos em produção, medir impacto e custo.

---

## Checklist por Nível

- **Júnior**
	- Python, pandas, numpy
	- Treinar e avaliar modelos simples (scikit-learn)
	- Docker básico e scripts de deploy
	- Projeto: API simples de inferência com FastAPI

- **Pleno**
	- Pipelines reproducíveis (DVC/MLflow), testes unitários para ML
	- Deploy com containers, autoscaling básico
	- Observability: métricas de latência, erros e drift
	- Projeto: pipeline de treino automático + deploy em container

- **Sênior**
	- Arquitetura de inferência distribuída (Triton, Kubernetes)
	- Optimização de modelos (pruning, quantization), cost-aware design
	- Governança, compliance e auditoria de modelos
	- Liderança técnica e design de sistemas end-to-end

---

## Projetos Recomendados (portfólio)

- API de recomendação/ classificação com FastAPI + Docker + testes
- Pipeline completo: coleta → treino → validação → deploy (DVC + CI)
- Otimização de modelo e benchmark (ONNX/Triton)
- Monitoramento de modelo em produção com alertas e retraining automático

Cada projeto: incluir README, instruções para rodar localmente, Dockerfile e pipeline CI simples.

---

## Plano de Estudo: 90 dias (exemplo)

| Semana | Foco |
|---:|---|
| 1-2 | Python, Linux, Docker |
| 3-4 | Modelagem com scikit-learn e PyTorch básico |
| 5-6 | Pipelines (DVC/MLflow) e testes |
| 7-8 | Deploy de inferência (FastAPI, Docker) |
| 9-10 | Otimização (ONNX) e benchmark |
| 11-12 | Observability, retraining e projeto final |

---

## Ferramentas e Comandos úteis

- Criar e rodar container Docker (exemplo):

```bash
docker build -t ia-engineer-app:latest .
docker run -p 8000:8000 ia-engineer-app:latest
```

- Converter PyTorch para ONNX (exemplo):

```python
# dentro de um script de export
torch.onnx.export(model, dummy_input, "model.onnx", opset_version=12)
```

- Exemplos rápidos de MLflow:

```bash
mlflow run .
mlflow ui --port 5000
```

---

## Recursos e Certificações

- Cursos: MLOps specialization (Coursera), Fast.ai, DeepLearning.AI
- Leituras: "Building Machine Learning Powered Applications", artigos sobre MLOps
- Ferramentas: MLflow, DVC, Prefect/Airflow, Triton Inference Server, ONNX

---

Se quiser, eu posso:

- gerar um `Dockerfile` + `requirements.txt` para um projeto de inferência, ou
- criar um template de pipeline (DVC + GitHub Actions) para treinar e publicar um modelo, ou
- inserir um diagrama Mermaid de arquitetura de inferência.

