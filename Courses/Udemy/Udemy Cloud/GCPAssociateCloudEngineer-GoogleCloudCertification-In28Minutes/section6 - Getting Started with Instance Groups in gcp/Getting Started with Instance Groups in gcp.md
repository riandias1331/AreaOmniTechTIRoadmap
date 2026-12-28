# gcloud compute instance-groups — Guia Completo (2025 ACE)

Gerenciamento de **grupos de instâncias de máquinas virtuais**.

---

## O que é um grupo de instâncias?

- Um **grupo de instâncias** é um conjunto de VMs gerenciadas como **uma única entidade**.
- Permite gerenciar VMs com ciclo de vida semelhante, como unidade.
- Existem **dois tipos** principais:
  1. **Managed Instance Group (MIG)** — Grupo de instâncias **gerenciadas**.
  2. **Unmanaged Instance Group** — Grupo de instâncias **não gerenciadas**.

---

## Managed Instance Group (MIG)

### Características principais

- Todas as VMs são **idênticas**, criadas a partir de um **Instance Template**.
- **Autoescalonamento**: aumenta ou diminui o número de instâncias com base na carga.
- **Autocura (auto-healing)**: substitui instâncias com falha automaticamente.
- **Lançamentos gerenciados (rolling updates)**: permite atualizar versões da aplicação **sem downtime**.
- Pode usar **desdobramento canário (canary deployment)** para testar novas versões em poucas instâncias antes de lançar para todas.
- Pode ser **zonal** ou **regional**:
  - Zonal: instâncias em uma zona específica.
  - Regional: instâncias distribuídas em várias zonas → maior disponibilidade.
- Integração com **load balancer** para distribuir tráfego entre VMs.

### Exemplos de uso

- Manter **N instâncias** sempre ativas:
```bash
gcloud compute instance-groups managed create meu-grupo \
  --base-instance-name minha-vm \
  --size 2 \
  --template meu-template \
  --zone us-central1-a
Autoescalonamento:

bash
Copy code
gcloud compute instance-groups managed set-autoscaling meu-grupo \
  --max-num-replicas 5 \
  --min-num-replicas 2 \
  --target-cpu-utilization 0.6 \
  --zone us-central1-a
Rolling update (atualizar 20% de cada vez):

bash
Copy code
gcloud compute instance-groups managed rolling-action start-update meu-grupo \
  --version template=novo-template \
  --max-surge 1 \
  --max-unavailable 1 \
  --zone us-central1-a
Unmanaged Instance Group
Características principais
Pode conter VMs diferentes (tipos de máquina, imagens, configurações).

Não fornece autoescalonamento nem autocura.

Útil apenas quando você precisa agrupar VMs heterogêneas.

Exemplo de criação
bash
Copy code
gcloud compute instance-groups unmanaged create meu-grupo \
  --zone us-central1-a
Depois você adiciona instâncias individuais ao grupo.

Resumo rápido – Cheat Sheet ACE
Tipo	Quando usar	Características principais
MIG (Managed)	VMs idênticas, autoescalonamento, auto-healing, rolling updates	Autoescalonamento, autocura, load balancing, rolling update, canary deployment
Unmanaged	VMs diferentes, configurações heterogêneas	Sem autoescalonamento, sem autocura, agrupa VMs diferentes

Dicas:

Sempre prefira Managed Instance Group para produção de VMs idênticas.

Use Unmanaged apenas quando precisar de diferentes tipos de VMs no mesmo grupo.

Regional MIGs aumentam a disponibilidade em comparação com zonal MIGs.

Consulte a documentação oficial para detalhes de flags e exemplos avançados.


-Resumo rápido:

Managed Instance Group → VMs idênticas + autoescalonamento + auto-healing

Unmanaged Instance Group → VMs diferentes, apenas agrupamento

Serve principalmente para gerenciar, escalar e manter várias VMs de forma automática e eficiente.


-Exemplo prático

Criar um MIG com 3 VMs idênticas e autoescalonamento:

gcloud compute instance-groups managed create meu-grupo \
  --base-instance-name minha-vm \
  --size 3 \
  --template meu-template \
  --zone us-central1-a

gcloud compute instance-groups managed set-autoscaling meu-grupo \
  --max-num-replicas 5 \
  --min-num-replicas 2 \
  --target-cpu-utilization 0.6 \
  --zone us-central1-a