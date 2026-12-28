# ☁️ GCP Compute Services: O Guia de 10.000 Pés

Este arquivo resume os principais serviços de computação do Google Cloud Platform (GCP), categorizando-os por modelo de serviço (IaaS, PaaS, CaaS, FaaS).

---

## 🏛️ 1. Compute Engine (IaaS)
O serviço fundamental para criação de Máquinas Virtuais (VMs).

* **Categoria:** Infrastructure as a Service (IaaS).
* **Responsabilidades:** Você escolhe o SO, instala o runtime (Java, Python, etc.) e gerencia a aplicação/banco de dados.
* **Uso ideal:** Quando você precisa de controle total sobre o ambiente ou migrações diretas (Lift and Shift).

---

## ☸️ 2. Google Kubernetes Engine - GKE (CaaS)
O serviço gerenciado para orquestração de containers usando Kubernetes.

* **Categoria:** Container as a Service (CaaS).
* **Características:** Exige a criação e monitoramento de um **Cluster** (conjunto de nós/instâncias).
* **Uso ideal:** Arquiteturas complexas de microserviços que exigem orquestração avançada.

---

## 🚀 3. App Engine (PaaS / Serverless)
Uma plataforma totalmente gerenciada para implantar aplicações sem se preocupar com a infraestrutura.

* **Categoria:** Platform as a Service (PaaS).
* **Características:** * Suporta linguagens familiares (Java, Python, Node.js).
    * **App Engine Standard:** Pode escalar até **zero instâncias** se não houver tráfego (Serverless).
* **Uso ideal:** Aplicações web escaláveis onde você quer focar apenas no código, não no container ou cluster.

---

## ⚡ 4. Cloud Functions (FaaS / Serverless)
A unidade mais granular de computação na nuvem.

* **Categoria:** Function as a Service (FaaS).
* **Características:** Event-driven (baseado em eventos). Reage a gatilhos como:
    * Mensagem em uma fila (Pub/Sub).
    * Upload de arquivo no Cloud Storage.
* **Uso ideal:** Pequenos trechos de código que executam tarefas específicas em resposta a eventos.

---

## 🏃 5. Cloud Run (CaaS / Serverless)
A forma mais simples de rodar containers de maneira escalável.

* **Categoria:** Container as a Service (CaaS).
* **Diferença do GKE:** **Não precisa de cluster**. Você apenas fornece o container e o Google cuida do resto.
* **Uso ideal:** Aplicações containerizadas simples que precisam de escalabilidade automática sem a complexidade do Kubernetes.

---

## 📊 Resumo Comparativo

| Serviço | Modelo | Unidade de Trabalho | Complexidade |
| :--- | :--- | :--- | :--- |
| **Compute Engine** | IaaS | Máquina Virtual | Alta (Manual) |
| **GKE** | CaaS | Cluster de Containers | Alta (Orquestrado) |
| **App Engine** | PaaS | Código da Aplicação | Baixa (Gerenciado) |
| **Cloud Run** | CaaS | Container Individual | Baixa (Serverless) |
| **Cloud Functions** | FaaS | Função (Código) | Mínima (Event-driven) |

---