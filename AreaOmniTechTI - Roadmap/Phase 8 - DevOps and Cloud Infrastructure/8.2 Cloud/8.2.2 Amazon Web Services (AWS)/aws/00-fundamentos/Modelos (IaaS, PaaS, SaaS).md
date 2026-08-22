# Modelos de Serviços em Cloud Computing

Na computação em nuvem, os serviços são organizados em **três modelos principais**: **IaaS**, **PaaS** e **SaaS**. Cada modelo define **até onde vai a responsabilidade do provedor de cloud** e **o que fica sob responsabilidade do usuário**.

---

## ☁️ IaaS — Infrastructure as a Service

O **IaaS** fornece a **infraestrutura básica** de TI sob demanda.

### 🔹 O que o provedor oferece:
- Servidores virtuais (VMs)
- Armazenamento
- Redes
- Firewall básico
- Datacenter físico

### 🔹 O que o usuário gerencia:
- Sistema operacional
- Atualizações e patches
- Aplicações
- Segurança do sistema
- Configuração de rede interna

### 📌 Exemplos:
- Amazon EC2
- Google Compute Engine
- Microsoft Azure Virtual Machines

### ✔️ Quando usar:
- Quando você precisa de **controle total** do ambiente
- Para migração de servidores on-premise
- Ambientes personalizados

---

## ⚙️ PaaS — Platform as a Service

O **PaaS** fornece uma **plataforma pronta** para desenvolvimento e execução de aplicações.

### 🔹 O que o provedor oferece:
- Infraestrutura
- Sistema operacional
- Runtime (Java, Python, Node.js, etc.)
- Banco de dados
- Escalabilidade automática

### 🔹 O que o usuário gerencia:
- Código da aplicação
- Configurações da aplicação
- Dados

### 📌 Exemplos:
- AWS Elastic Beanstalk
- Google App Engine
- Azure App Service
- Heroku

### ✔️ Quando usar:
- Para focar apenas no **desenvolvimento**
- Deploy rápido de aplicações
- Reduzir complexidade operacional

---

## 🧩 SaaS — Software as a Service

O **SaaS** fornece **softwares prontos**, acessados via internet.

### 🔹 O que o provedor oferece:
- Aplicação completa
- Infraestrutura
- Manutenção
- Atualizações
- Segurança

### 🔹 O que o usuário faz:
- Apenas usa o software
- Configura preferências
- Gerencia usuários e dados

### 📌 Exemplos:
- Gmail
- Google Drive
- Microsoft 365
- Salesforce
- Slack

### ✔️ Quando usar:
- Quando não quer se preocupar com infraestrutura
- Para produtividade e colaboração
- Uso imediato

---

## 📊 Comparação Rápida

| Modelo | Controle do Usuário | Complexidade | Exemplo |
|------|-------------------|-------------|--------|
| IaaS | Alto              | Alta        | EC2    |
| PaaS | Médio             | Média       | App Engine |
| SaaS | Baixo             | Baixa       | Gmail |

---

## 🎯 Resumo

- **IaaS** → Você controla quase tudo  
- **PaaS** → Você foca no código  
- **SaaS** → Você apenas usa  

Esses modelos permitem escolher o nível ideal de controle, custo e simplicidade conforme a necessidade do projeto.
