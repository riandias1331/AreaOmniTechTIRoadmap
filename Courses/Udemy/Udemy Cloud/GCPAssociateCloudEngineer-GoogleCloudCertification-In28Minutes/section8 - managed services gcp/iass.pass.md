# ☁️ Cloud Service Models: IaaS vs. PaaS

Este guia resume as diferenças fundamentais entre **IaaS** e **PaaS**, focando na divisão de responsabilidades entre você e o provedor de nuvem (GCP, AWS ou Azure).

---

## 🏗️ 1. Infrastructure as a Service (IaaS)

No IaaS, você aluga a infraestrutura bruta. É como alugar um apartamento vazio: você traz os móveis, instala a internet e cuida da manutenção interna.

### 🛠️ Suas Responsabilidades:
* **Sistema Operacional (OS):** Escolher (Linux/Windows), atualizar e aplicar patches.
* **Runtime:** Instalar o Node.js, Python ou Java.
* **Infraestrutura:** Configurar Load Balancers e Auto-scaling manualmente.
* **Disponibilidade:** Garantir que a aplicação não caia.

### 🏢 Exemplos:
* **GCP:** Compute Engine.
* **AWS:** EC2.

---

## 🚀 2. Platform as a Service (PaaS)

No PaaS, você foca apenas no código. É como se hospedar em um hotel: a infraestrutura, limpeza e manutenção são por conta deles; você apenas usa o quarto.

### 🛡️ Responsabilidades do Provedor (Cloud):
* **OS & Patching:** Eles garantem que o servidor esteja seguro e atualizado.
* **Runtime:** Eles gerenciam as versões das linguagens (Java, Python, etc).
* **Escalabilidade:** O Load Balancing e Auto-scaling são automáticos.

### 👤 Suas Responsabilidades:
* **Código da Aplicação.**
* **Configuração do Serviço.**

### 🏢 Exemplos:
* **GCP:** App Engine.
* **AWS:** Elastic Beanstalk.

---

## 📊 Tabela Comparativa de Responsabilidades

| Camada | IaaS (Você faz) | PaaS (Nuvem faz) |
| :--- | :--- | :--- |
| **Hardware / Rede Física** | Nuvem | Nuvem |
| **Virtualização** | Nuvem | Nuvem |
| **Sistema Operacional** | **VOCÊ** | Nuvem |
| **Runtime (Node/Java)** | **VOCÊ** | Nuvem |
| **Auto-scaling / LB** | **VOCÊ** | Nuvem |
| **Código da Aplicação** | **VOCÊ** | **VOCÊ** |

---

## 🎯 Resumo para Certificação
* **IaaS:** Máximo controle e máxima carga operacional. Ideal para migrações de sistemas antigos ("Lift and Shift").
* **PaaS:** Agilidade e foco no desenvolvimento. Ideal para aplicações modernas e novos projetos.

---