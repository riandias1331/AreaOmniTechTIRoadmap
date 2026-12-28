# 🏗️ Arquitetura e Conceitos do Kubernetes (K8s)

O Kubernetes funciona no modelo **Master/Worker** (também chamado de Control Plane e Nodes). É um sistema declarativo: você diz como quer que o sistema fique, e ele trabalha para manter esse estado.

---

## 1. A Estrutura do Cluster

### A. Control Plane (O Cérebro / Master)
É o responsável por tomar decisões sobre o cluster (agendamento, detecção e resposta a eventos). Seus componentes principais são:
* **API Server:** A porta de entrada. Tudo (CLI, UI, Scripts) passa por aqui.
* **etcd:** O banco de dados do cluster. Armazena toda a configuração e o estado atual.
* **Scheduler:** O "agenciador". Ele olha para os novos Pods e decide em qual servidor (Node) eles vão morar baseado nos recursos disponíveis.
* **Controller Manager:** O "vigia". Garante que o estado atual seja igual ao estado desejado (ex: se você pediu 3 instâncias, ele garante que existam 3).

### B. Nodes (Os Operários / Worker)
São as máquinas (virtuais ou físicas) onde as aplicações realmente rodam. Cada Node possui:
* **Kubelet:** O agente que garante que os containers estejam rodando no Node conforme as instruções do Master.
* **Kube-proxy:** O responsável pela rede. Ele garante que as regras de comunicação entre containers e internet funcionem.
* **Container Runtime:** O motor que roda os containers (ex: Docker, containerd, CRI-O).

---

## 2. Conceitos e Termos Fundamentais

### 📦 Pods (A menor unidade)
No K8s, você não roda um container diretamente. Você roda um **Pod**.
* Um Pod pode ter um ou mais containers (que compartilham o mesmo IP e armazenamento).
* **Analogia:** Se o container é um passageiro, o Pod é o carro.

### 📜 Deployment (O Gerente de Versão)
Define como sua aplicação deve ser implantada.
* Você define qual imagem usar e quantas cópias (réplicas) quer.
* Permite fazer **Rolling Updates** (atualizar a aplicação sem tirar o sistema do ar).

### 🛠️ Service (A Porta de Entrada)
Como os Pods são efêmeros (podem morrer e renascer com IPs diferentes), o **Service** cria um endereço fixo (IP ou DNS) para acessá-los.
* **ClusterIP:** Acesso apenas interno entre serviços.
* **NodePort:** Abre uma porta no IP do servidor para acesso externo.
* **LoadBalancer:** Cria um balanceador de carga no provedor de nuvem (AWS/GCP).

### 🏷️ Labels e Selectors (A Organização)
* **Labels:** São etiquetas (ex: `app: nodejs`, `env: production`).
* **Selectors:** Filtros que o Kubernetes usa para agrupar objetos (ex: "Service, mande o tráfego para todos os Pods que tenham a label `app: nodejs`").

---

## 3. O Fluxo de Trabalho (Workflow)

1.  **Definição:** Você escreve um arquivo `.yaml` descrevendo seu Deployment e Service.
2.  **Envio:** Você envia para o **API Server** usando o comando `kubectl apply -f arquivo.yaml`.
3.  **Armazenamento:** O Master salva isso no **etcd**.
4.  **Agendamento:** O **Scheduler** escolhe um Node para rodar seus Pods.
5.  **Execução:** O **Kubelet** no Node recebe a ordem e manda o **Container Runtime** baixar a imagem e rodar o container.
6.  **Manutenção:** Se um Node cair, o Master percebe e recria os Pods em outro Node saudável automaticamente.

---

## 4. Resumo de Comandos Essenciais (CLI: kubectl)

| Comando | Descrição |
| :--- | :--- |
| `kubectl get pods` | Lista todos os Pods rodando. |
| `kubectl get nodes` | Lista as máquinas do cluster. |
| `kubectl apply -f file.yaml` | Cria ou atualiza recursos. |
| `kubectl logs <pod-name>` | Mostra os logs de um container específico. |
| `kubectl describe pod <pod-name>` | Detalha o que está acontecendo com o Pod (útil para erros). |