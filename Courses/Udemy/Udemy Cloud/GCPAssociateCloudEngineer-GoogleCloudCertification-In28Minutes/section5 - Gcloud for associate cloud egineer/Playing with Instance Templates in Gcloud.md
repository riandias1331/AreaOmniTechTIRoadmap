# gcloud compute instance-templates — Guia Completo (2025 ACE)

Manipulação de **modelos de instância** no Compute Engine.

---

## Comandos principais

| Ação | Comando | O que faz |
|------|---------|-----------|
| **Listar modelos** | `gcloud compute instance-templates list` | Lista todos os modelos de instância criados |
| **Criar modelo padrão** | `gcloud compute instance-templates create <nome>` | Cria um modelo com a configuração padrão |
| **Criar modelo a partir de instância existente** | `gcloud compute instance-templates create <nome> --source-instance=<nome-da-instancia> --source-instance-zone=<zona>` | Cria modelo a partir de uma instância de origem |
| **Descrever modelo** | `gcloud compute instance-templates describe <nome>` | Mostra todos os detalhes do modelo específico |
| **Apagar modelo** | `gcloud compute instance-templates delete <nome>` | Remove o modelo de instância |

---

## Flags e opções importantes

| Flag | Uso / Exemplo | O que faz |
|------|---------------|-----------|
| `--machine-type` | `--machine-type=n1-standard-1` | Define o tipo de máquina padrão |
| `--image` | `--image=projects/ubuntu-os-cloud/global/images/ubuntu-2204-lts` | Imagem específica para instâncias do modelo |
| `--image-family` | `--image-family=ubuntu-2204-lts` | Pega sempre a versão mais recente da família |
| `--boot-disk-size` | `--boot-disk-size=100GB` | Define o tamanho do disco de boot |
| `--boot-disk-type` | `--boot-disk-type=pd-ssd` | Tipo do disco de boot (SSD, HDD, Balanced, Extreme) |
| `--preemptible` | `--preemptible` | Instância Spot (barata, pode ser encerrada) |
| `--restart-on-failure` / `--no-restart-on-failure` | Define se instâncias criadas reiniciam automaticamente |
| `--service-account` | `--service-account=meu-sa@projeto.iam.gserviceaccount.com` | Conta de serviço usada pelas instâncias |
| `--no-service-account` | Roda sem conta de serviço |
| `--tags` | `--tags=http-server,https-server` | Tags para regras de firewall |
| `--metadata` | `--metadata=startup-script="script.sh"` | Define scripts de inicialização ou shutdown |
| `--network` / `--subnet` | Define rede e sub-rede da instância |
| `--maintenance-policy` | `--maintenance-policy=MIGRATE` | Define política de manutenção |
| `--accelerator` | `--accelerator=count=1,type=nvidia-tesla-t4` | Cria GPU para instâncias |
| `--deletion-protection` | Impede que instâncias criadas a partir do modelo sejam apagadas acidentalmente |

> **Observação:** Quase todas as flags de criação de instâncias podem ser usadas em modelos de instância.

---

## Criar instância a partir de um modelo

```bash
gcloud compute instances create <nome-da-instancia> \
  --source-instance-template=<nome-do-modelo> \
  --zone=<zona>
Exemplo:

bash
Copy code
gcloud compute instances create vm-teste \
  --source-instance-template=meu-modelo-personalizado \
  --zone=us-central1-a
Todas as instâncias criadas a partir deste modelo herdarão as configurações definidas (tipo de máquina, discos, rede, scripts, tags, GPU, etc).

Resumo rápido – Cheat Sheet ACE
Ação	Comando rápido
Listar modelos	instance-templates list
Criar modelo	instance-templates create <nome>
Criar a partir de instância	--source-instance=<nome>
Descrever modelo	instance-templates describe <nome>
Apagar modelo	instance-templates delete <nome>
Criar instância de modelo	instances create <nome> --source-instance-template=<modelo>

