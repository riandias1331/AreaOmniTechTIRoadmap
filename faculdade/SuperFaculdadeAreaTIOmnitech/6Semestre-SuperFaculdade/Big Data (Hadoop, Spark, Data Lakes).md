# 6º Semestre – Superfaculdade AreaTIOmnitech

## 📊 Big Data (Hadoop, Spark, Data Lakes)

---

## 1️⃣ Arquitetura Moderna 

| Componente | Tecnologia | Descrição |
|-----------|-----------|-----------|
| **Storage** | S3 + Delta Lake | Armazenamento distribuído de dados |
| **Processamento** | Spark (PySpark) | Substituiu Hadoop MapReduce |
| **Plataforma** | Databricks | Plataforma #1 para Big Data |

---

## 2️⃣ PySpark Essencial

### Exemplo de Código

```python
from pyspark.sql import SparkSession

# Inicializar sessão Spark
spark = SparkSession.builder.appName('BigData').getOrCreate()

# Ler dados do S3
df = spark.read.parquet('s3a://bucket/dados/')

# Agregação por UF
df.groupBy('uf').count().show()
```

**Conceitos-chave:**
- `SparkSession` - Ponto de entrada para funcionalidades Spark
- `read.parquet()` - Leitura otimizada de dados
- `groupBy()` - Agregação e transformações

---

## 3️⃣ Projeto Prático OBRIGATÓRIO

> ⚠️ **Projeto de 10GB de Logs**
>
> **Objetivo:** Processar 10GB de logs com PySpark no Databricks Community Edition
>
> **Entregáveis:**
> - Pipeline de ETL funcional
> - Análise de padrões nos logs
> - Relatório de insights

---

## 4️⃣ Certificação Alvo

🎯 **Databricks Certified Data Engineer Associate**

- Requisitos: Experiência com PySpark e SQL
- Duração: 120 minutos
- Formato: Prova prática no Databricks
- Taxa: ~$200 USD