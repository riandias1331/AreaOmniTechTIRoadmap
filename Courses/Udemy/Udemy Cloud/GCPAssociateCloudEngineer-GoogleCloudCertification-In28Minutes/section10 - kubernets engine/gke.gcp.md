# ☸️ Google Kubernetes Engine (GKE): Conceitos Essenciais

O GKE é um dos serviços mais importantes para o exame de certificação. Ele é a implementação gerenciada do Kubernetes (K8s) dentro do Google Cloud Platform.

---

## 🏗️ 1. O que é Kubernetes?
Kubernetes é a solução de código aberto mais popular para **orquestração de containers**. 

* **Gerenciamento de Cluster:** Permite criar e gerenciar um grupo de máquinas (nós) para rodar suas aplicações.
* **Flexibilidade:** Um único cluster pode ter nós com diferentes configurações de hardware e software.
* **Recursos Nativos:**
    * **Auto-scaling:** Ajuste automático de recursos.
    * **Service Discovery & Load Balancing:** Facilita a comunicação entre microserviços.
    * **Self-healing:** Reinicia containers que falham automaticamente.
    * **Zero Downtime:** Atualizações de software sem interromper o serviço.

---

## 🛠️ 2. Diferenciais do GKE (Managed Service)
O GKE reduz a carga operacional através de automações que não existem no Kubernetes puro ("Vanilla"):

* **Auto-repair:** Se um nó (VM) falhar, o GKE o detecta e o repara automaticamente.
* **Auto-upgrade:** Mantém o cluster atualizado com as versões mais recentes e seguras do Kubernetes.
* **Container-Optimized OS (COS):** Utiliza um sistema operacional robusto, criado pelo Google e otimizado especificamente para rodar containers.
* **Integração Nativa:** Conexão simples com **Cloud Logging** e **Cloud Monitoring** para métricas e logs.

---

## 📈 3. Tipos de Auto-scaling no GKE
É crucial entender a diferença entre os dois níveis de escalonamento:

1.  **Pod Auto-scaling:** Aumenta o número de instâncias de um microserviço específico (os "Pods").
2.  **Cluster Auto-scaling:** Aumenta o número de **nós** (máquinas virtuais) do cluster quando não há mais espaço para novos Pods.

---

## 💾 4. Armazenamento
O GKE permite que você anexe diferentes tipos de armazenamento aos nós do cluster conforme a necessidade de performance:
* **Persistent Disks (PD)**
* **Local SSD**

---

## 💡 Resumo para a Certificação
* **GKE** = Kubernetes Gerenciado.
* **Nós** = VMs que compõem o cluster.
* **Pods** = Menor unidade de deploy (onde o container roda).
* **Escalabilidade:** Escala tanto os Pods (aplicação) quanto os Nós (infraestrutura).

---