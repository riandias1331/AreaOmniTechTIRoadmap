# Conceitos Essenciais de Cloud Computing (GCP)

## 1. IaaS, PaaS, SaaS

### 1.1 IaaS (Infrastructure as a Service)
**O que é:** Você recebe infraestrutura computacional virtualizada pela internet. Você gerencia aplicações, dados, runtime, middleware e SO. O provedor gerencia virtualização, servidores, armazenamento e rede.

**Características:**
- Máxima flexibilidade e controle
- Você é responsável por patches de SO, atualizações de software
- Paga pelo que usa

**Exemplos no GCP:**
- **Compute Engine** - máquinas virtuais (VMs)
- **Cloud Storage** - armazenamento de objetos
- **Cloud Networking** - VPCs, firewalls

**Caso de uso:** Quando você precisa de controle total sobre a infraestrutura, instalação de software customizado, ou migração de aplicações legadas.

---

### 1.2 PaaS (Platform as a Service)
**O que é:** Plataforma completa para desenvolver, testar e deploiar aplicações. O provedor gerencia infraestrutura, SO, middleware e runtime. Você gerencia apenas aplicação e dados.

**Características:**
- Menos complexidade operacional
- Desenvolvimento mais rápido
- Foco no código, não em infraestrutura
- Escalabilidade automática

**Exemplos no GCP:**
- **App Engine** - deploy de aplicações web
- **Cloud Functions** - computação serverless
- **Cloud Run** - containers sem gerenciar infraestrutura
- **Cloud SQL** - bancos de dados gerenciados

**Caso de uso:** Desenvolvimento rápido de aplicações, protótipos, startups, equipes pequenas que querem focar em código.

---

### 1.3 SaaS (Software as a Service)
**O que é:** Aplicação completa entregue via web. Você apenas usa o software. O provedor gerencia tudo (infraestrutura, plataforma, aplicação).

**Características:**
- Acesso via navegador
- Sem instalação local
- Atualizações automáticas
- Colaboração em tempo real

**Exemplos no GCP:**
- **Google Workspace** (Gmail, Drive, Docs)
- **BigQuery** (para analytics)
- **Looker** (visualização de dados)

**Caso de uso:** Aplicações de negócio padrão, colaboração em equipe, quando você não quer se preocupar com nada técnico.

---

## 2. Regiões vs Zonas

### 2.1 Zonas (Zones)
**O que é:** Um datacenter único dentro de uma região. Localização geográfica específica com infraestrutura isolada.

**Características:**
- Localização geograficamente específica
- Conexão rápida com outras zonas da mesma região
- Se a zona cai, seus recursos caem
- Menor latência intra-zona

**Nomeclatura no GCP:**
- `us-central1-a` (região us-central1, zona a)
- `europe-west1-b` (região europe-west1, zona b)

**Uso:** Recursos que precisam de baixa latência em uma área específica.

---

### 2.2 Regiões (Regions)
**O que é:** Grupo de zonas geograficamente próximas. Geralmente 3-4 zonas por região.

**Características:**
- Abrange uma área geográfica maior
- Melhor para alta disponibilidade
- Replicação automática entre zonas
- Latência um pouco maior entre zonas

**Exemplo:**
- `us-central1` contém: us-central1-a, us-central1-b, us-central1-c, us-central1-f

---

### 2.3 Regiões do GCP (principais)

| Região | Localização | Zonas |
|--------|------------|-------|
| us-central1 | Iowa, EUA | 4 zonas |
| us-east1 | Carolina do Sul | 3 zonas |
| europe-west1 | Bélgica | 3 zonas |
| asia-east1 | Taiwan | 3 zonas |
| southamerica-east1 | São Paulo, Brasil | 3 zonas |

---

Região: É uma localização geográfica específica (ex: São Paulo, Virgínia, Tóquio).

Zona: São os data centers individuais dentro de uma região. Uma região tem sempre três ou mais zonas isoladas entre si.

[Image explaining the hierarchy of Region and Zones in Google Cloud]

Aqui estão os 4 motivos principais:

1. Latência (A Velocidade da Luz importa)
Por mais rápida que seja a internet, a informação ainda precisa viajar por cabos físicos. Se você está no Brasil e acessa um site hospedado nos EUA, o sinal precisa atravessar o oceano. Isso gera latência (atraso).

Ao colocar uma região em São Paulo (southamerica-east1), o Google permite que empresas brasileiras entreguem dados para seus usuários locais em milissegundos, o que é crucial para games, bancos e streaming.

2. Disponibilidade e Tolerância a Falhas (HA)
Se o Google tivesse apenas um data center gigante e houvesse um incêndio ou um corte de energia total, metade da internet cairia.

Dentro da Região: Se a Zona A cair, sua aplicação continua rodando na Zona B ou C. Elas são independentes em termos de energia, resfriamento e rede.

Entre Regiões: Se um desastre natural afetar uma cidade inteira, você pode ter um backup em outra região a milhares de quilômetros de distância.

3. Soberania de Dados e Leis Locais
Muitos países (e leis como a LGPD no Brasil ou GDPR na Europa) exigem que certos dados (como informações bancárias ou de saúde) nunca saiam do território nacional.

Ter regiões em diversos países permite que o Google atenda clientes governamentais e setores regulados que, por lei, não podem armazenar dados em servidores estrangeiros.

4. Recuperação de Desastres (Disaster Recovery)
Grandes empresas não podem se dar ao luxo de perder dados. A infraestrutura global permite o que chamamos de Redundância Geográfica. Você replica seus dados em tempo real entre continentes. Se algo catastrófico acontecer em um lado do mundo, os dados estão salvos e acessíveis do outro.

Resumindo: O objetivo é estar o mais perto possível do usuário, garantindo que o serviço nunca caia e respeitando as leis de cada país.

Resumo: Onde criar?CenárioSugestão de RegiãoPúblico no Brasil + Dinheiro curtoEUA (us-east1 ou us-east4)Público no Brasil + Performance é prioridadeBrasil (southamerica-east1)Público GlobalMultiregião ou várias regiões espalhadasApenas para testes e estudosEUA (Costuma ser a opção mais barata)


## 3. Alta Disponibilidade (High Availability)

### 3.1 Conceito
**O que é:** Sistema que funciona continuamente com o mínimo de interrupção. Objetivo: 99.9% uptime ou melhor.

**Calcular Uptime:**
- 99.9% uptime = ~8.76 horas de downtime por ano
- 99.99% uptime = ~52 minutos de downtime por ano
- 99.999% uptime = ~5 minutos de downtime por ano

---

### 3.2 Como Implementar Alta Disponibilidade

**1. Redundância:**
```
Componente A (Principal)
         ↓
    Load Balancer
         ↓
Componente B (Backup)
```

**2. Multi-zona:**
- Distribuir recursos em múltiplas zonas
- Se uma zona cai, outras continuam funcionando

**3. Multi-região:**
- Máxima proteção contra falhas regionais
- Maior latência mas máxima confiabilidade

---

### 3.3 Exemplo no GCP

```
Região: us-central1
├── Zona A: Instance 1 (Compute Engine)
├── Zona B: Instance 2 (Compute Engine)
└── Zona C: Instance 3 (Compute Engine)

Todos com Load Balancer na frente
→ Se uma zona falha, tráfego vai para as outras
```

**Recursos GCP para HA:**
- **Cloud Load Balancing** - distribui tráfego
- **Instance Groups** - gerencia múltiplas instâncias
- **Cloud SQL High Availability** - replicação automática
- **Firestore Replication** - replicação automática de dados

---

## 4. SLA (Service Level Agreement)

### 4.1 O que é?
Contrato entre você e o provedor de cloud que especifica:
- Nível mínimo de serviço garantido
- Compensação se não cumprir

---

### 4.2 SLAs no GCP

| Serviço | SLA | Compensação |
|---------|-----|------------|
| Compute Engine | 99.95% | Crédito 10% |
| Cloud SQL | 99.95% | Crédito 10% |
| App Engine | 99.95% | Crédito 10% |
| Cloud Storage | 99.95% | Crédito 10% |
| Firestore | 99.95% | Crédito 10% |

---

### 4.3 Como SLA é Calculado?

```
SLA = (Tempo total - Tempo de downtime) / Tempo total × 100%

Exemplo:
- Mês: 30 dias = 43.200 minutos
- Downtime: 21 minutos
- SLA: (43.200 - 21) / 43.200 = 99.95%
```

---

### 4.4 RTO e RPO (Métricas de Recuperação)

**RTO (Recovery Time Objective):**
- Tempo máximo que o sistema pode ficar offline
- Quanto tempo leva para recuperar

**RPO (Recovery Point Objective):**
- Máximo de dados que você pode perder
- Última backup aceitável

**Exemplo:**
- Banco de dados crítico: RTO = 1 hora, RPO = 15 minutos
- Sistema de logs: RTO = 4 horas, RPO = 1 dia

---

## 5. Escalabilidade

### 5.1 O que é?
Capacidade do sistema de aumentar performance quando demanda cresce.

---

### 5.2 Escalabilidade Vertical (Scale Up)
**O que é:** Aumentar poder de processamento da mesma máquina (mais CPU, RAM, storage).

**Vantagens:**
- Simples de implementar
- Sem mudança de código

**Desvantagens:**
- Limite físico (máquina máxima)
- Downtime durante upgrade
- Mais caro por unidade

**Exemplo:**
```
De: 2 CPUs, 4GB RAM
Para: 8 CPUs, 16GB RAM
```

---

### 5.3 Escalabilidade Horizontal (Scale Out)
**O que é:** Adicionar mais máquinas para distribuir carga.

**Vantagens:**
- Sem limite teórico
- Sem downtime
- Mais barato
- Alta disponibilidade natural

**Desvantagens:**
- Mais complexo (balanceamento, cache)
- Requer comunicação entre servidores

**Exemplo:**
```
De: 1 servidor
Para: 10 servidores com Load Balancer
```

---

### 5.4 Escalabilidade no GCP

**Automática:**
- **Instance Groups com Autoscaling** - escala automaticamente baseado em CPU, memória
- **App Engine** - escala automática
- **Cloud Functions** - escala automática per função

**Manual:**
- Aumentar tamanho da instância (vertical)
- Adicionar mais instâncias (horizontal)

**Exemplo com Compute Engine:**
```yaml
Instance Group:
  Min: 2
  Max: 10
  Target CPU: 70%
  
→ Se CPU > 70%, cria nova instância
→ Se CPU < 30%, remove instância
```

---

## 6. Outros Conceitos Essenciais

### 6.1 Latência
**O que é:** Tempo que leva para dados viajar de um ponto a outro.

**Valores típicos:**
- Mesma zona: ~1-5ms
- Mesma região: ~10-20ms
- Outra região: ~50-200ms

**Otimização:**
- Use região mais próxima do usuário
- Use CDN para conteúdo estático
- Use cache

---

### 6.2 Throughput
**O que é:** Quantidade de dados processados por unidade de tempo.

**Exemplo:**
- Banco de dados: 1000 transações/segundo
- API: 10.000 requisições/segundo

---

### 6.3 Redundância
**O que é:** Ter componentes duplicados para falha de um não derrubar sistema.

**Tipos:**
- Hardware redundancy
- Network redundancy  
- Data redundancy (backups)

---

### 6.4 Failover
**O que é:** Mudança automática para sistema backup quando principal falha.

**Exemplo:**
```
Sistema Principal falha
        ↓
Detecta falha (health check)
        ↓
Muda tráfego para Sistema Backup
        ↓
Alerta time para investigar
```

---

### 6.5 Multi-cloud vs Single Cloud

**Single Cloud (GCP):**
- ✅ Mais simples
- ✅ Integração melhor
- ❌ Vendor lock-in
- ❌ Menos redundância

**Multi-cloud:**
- ✅ Menos vendor lock-in
- ✅ Melhor redundância
- ❌ Mais complexo
- ❌ Integração mais difícil

---

## 7. Exemplo Prático: Aplicação Web no GCP com Alta Disponibilidade

```
Arquitetura:
├── Cloud CDN (conteúdo estático)
├── Cloud Load Balancer (distribui tráfego)
├── Instance Group (2 min, 5 max)
│   ├── Zona A: App Server
│   └── Zona B: App Server
├── Cloud SQL (Multi-zone HA)
└── Cloud Storage (backups automáticos)

SLA: 99.95%
RTO: 15 minutos
RPO: 5 minutos
```

---

## 8. Checklist: Quando Usar Cada Conceito

| Conceito | Quando Usar |
|----------|------------|
| IaaS | Máximo controle, custom setup |
| PaaS | Desenvolvimento rápido |
| SaaS | Aplicações padrão |
| Multi-zona | Alta disponibilidade |
| Multi-região | Disaster recovery |
| Escalabilidade Horizontal | Alta demanda variável |
| Escalabilidade Vertical | Aplicação monolítica |
| Redundância | Aplicações críticas |

---

## 9. Resumo Executivo

- **Cloud** oferece IaaS, PaaS e SaaS com diferentes níveis de responsabilidade
- **Zonas** são datacenters individuais; **Regiões** agrupam zonas
- **Alta Disponibilidade** = mínimo downtime através de redundância
- **SLA** = garantia de uptime com compensação se falhar
- **Escalabilidade** pode ser vertical (mais poder) ou horizontal (mais máquinas)
- **GCP** oferece ferramentas automáticas para todos esses conceitos