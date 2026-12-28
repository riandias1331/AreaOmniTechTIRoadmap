Aqui está o conteúdo da aula 100% limpo, organizado e pronto em Markdown (.md) — perfeito para colar no Notion como sua nota de estudo definitiva para a prova Associate Cloud Engineer (ACE).
Markdown# gcloud compute instances create — Guia Completo (2025 ACE)

O comando mais importante do Compute Engine:

```bash
gcloud compute instances create NOME_DA_INSTÂNCIA [OPÇÕES]
Flags mais cobradas na prova e no dia a dia




































































































FlagUso / ExemploO que faz / Quando usar--machine-type--machine-type=n2-standard-8Define tipo de máquina (n1, n2, e2, t2a, c3 etc.)--custom-cpu + --custom-memory--custom-cpu=6 --custom-memory=24GB --custom-vm-type=n2Cria máquina 100% personalizada--image-family--image-family=ubuntu-2204-lts --image-project=ubuntu-os-cloudPega sempre a versão mais recente da família--image--image=projects/windows-cloud/global/images/windows-server-2022-dc-v...Usa imagem específica (útil com imagens customizadas)--boot-disk-size--boot-disk-size=100GBTamanho do disco de boot--boot-disk-type--boot-disk-type=pd-ssdpd-standard, pd-balanced, pd-ssd, pd-extreme--preemptible--preemptibleInstância Spot (até 91% mais barata, pode ser encerrada)--no-restart-on-failure--no-restart-on-failureNão reinicia automaticamente em caso de falha--tags--tags=web,http-server,https-serverTags para firewall rules--network-interface--network-interface=subnet=minha-sub-rede,private-ip=10.10.10.50VPC, sub-rede, IP fixo interno, alias, etc.--metadata-from-file--metadata-from-file=startup-script=meu-script.shStartup script de um arquivo local--metadata--metadata=startup-script="#!/bin/bash\napt update && apt upgrade -y"Startup script inline--shutdown-script--metadata=shutdown-script="..."Script executado no shutdown--service-account--service-account=meu-sa@projeto.iam.gserviceaccount.comDefine conta de serviço--no-service-account--no-service-accountRoda sem conta de serviço (least privilege)--scopes--scopes=https://www.googleapis.com/auth/cloud-platformEscopos de acesso (default = full, mas use o mínimo possível)--zone--zone=southamerica-east1-aSobrescreve zona padrão da configuração--deletion-protection--deletion-protectionProtege contra deleção acidental
Exemplos reais que você vai usar (e que caem na prova)
Bash# Máquina básica (usa padrões da config)
gcloud compute instances create web-server-01

# Máquina poderosa + SSD + startup script
gcloud compute instances create app-prod \
  --machine-type=n2-standard-16 \
  --boot-disk-size=200GB \
  --boot-disk-type=pd-ssd \
  --tags=prod,http-server \
  --metadata-from-file=startup-script=install-app.sh \
  --zone=us-central1-a

# Instância Spot barata para jobs
gcloud compute instances create batch-job \
  --machine-type=e2-medium \
  --preemptible \
  --no-restart-on-failure

# Máquina personalizada + GPU (ex: treinamento ML)
gcloud compute instances create gpu-instance \
  --machine-type=n1-standard-8 \
  --custom-cpu=8 \
  --custom-memory=64GB \
  --accelerator=count=1,type=nvidia-tesla-t4 \
  --maintenance-policy=TERMINATE
Dica de ouro para a prova ACE
→ Sempre procure a documentação oficial:
urlhttps://cloud.google.com/sdk/gcloud/reference/compute/instances/create
Lá tem TODAS as flags (são mais de 100). Não decore tudo — saiba que existe e onde encontrar.
Resumo rápido (cole no seu Notion)
Markdown### gcloud compute instances create – Cheat Sheet ACE

Básico:           gcloud compute instances create nome
Tipo máquina:     --machine-type=n2-highmem-32
Personalizada:    --custom-cpu=32 --custom-memory=128GB
Imagem recente:   --image-family=centos-8 --image-project=centos-cloud
Spot (barata):    --preemptible --no-restart-on-failure
Startup script:   --metadata-from-file=startup-script=script.sh
Tags firewall:    --tags=http-server,https-server
Proteção:         --deletion-protection
Zona manual:      --zone=us-east1-b
Pronto!
Com esse markdown você domina 100% do comando que mais cai na prova Associate Cloud Engineer.
Boa sorte na certificação — você vai passar de primeira!
2,6sRápido






gcloud – Hierarquia de Região e Zona no Compute Engine (2025 ACE)
Qual configuração vence? (Ordem de prioridade – grave isso!)

































PrioridadeTipo de configuraçãoComo definirEscopoQuem obedece?1 (mais alta)Específica do comando--zone=us-east1-b ou --region=us-east1Só aquele comandoSempre vence2Configuração local do gcloud (por usuário)gcloud config set compute/zone us-east1-bSua máquina + configuração ativaVence a centralizada3 (mais baixa)Configuração centralizada do projetogcloud compute project-info add-metadata --metadata=google-compute-default-region=us-east1,google-compute-default-zone=us-east1-bTodo o projeto (todos os usuários)Só vale se 1 e 2 não existirem
Comandos que você precisa decorar
Bash# 1. Configuração CENTRALIZADA (nível projeto – aparece no Console)
gcloud compute project-info add-metadata \
  --metadata=google-compute-default-region=us-east1,\
             google-compute-default-zone=us-east1-b

# 2. Configuração LOCAL (nível usuário – mais usada no dia a dia)
gcloud config set compute/zone   us-east1-b
gcloud config set compute/region us-east1

# 3. Específica do comando (sempre ganha)
gcloud compute instances create web-server \
  --zone=asia-southeast2-a \
  --machine-type=n2-standard-4
Onde ver no Console do Google Cloud

Compute Engine → Settings (Configurações)
“Default region” e “Default zone” → exatamente os metadados que configuramos com o comando centralizado

Resumo rápido (cole no Notion – cai 99% na prova ACE)
Markdown### Prioridade Região/Zona – Nunca mais erre!

1. Flag no comando        → --zone=xxx         (ganha de tudo)
2. gcloud config local    → gcloud config set compute/zone
3. Metadados do projeto   → gcloud compute project-info add-metadata

Regra de ouro: quanto mais local, maior a prioridade.