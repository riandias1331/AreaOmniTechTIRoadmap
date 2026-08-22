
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

## IaaS (Infrastructure as a Service)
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