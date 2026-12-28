# gcloud compute instances — Cheat Sheet ACE (2025)

Manipulação rápida de instâncias de computação na nuvem.

---

## Comandos essenciais

| Ação | Comando / Flags | O que faz |
|------|----------------|-----------|
| **Iniciar instância** | `gcloud compute instances start <nome-da-instancia>` | Liga a instância específica |
| **Parar instâncias** | `gcloud compute instances stop exemplo-um exemplo-dois` | Para múltiplas instâncias separadas por espaço |
| **Apagar instância** | `gcloud compute instances delete <nome-da-instancia>` | Apaga a instância |
| **Apagar todos os discos** | `--delete-disks all` | Inclui disco de inicialização e discos de dados |
| **Apagar disco de inicialização** | `--delete-disks boot` | Mantém discos de dados anexados |
| **Apagar discos de dados** | `--delete-disks data` | Mantém disco de inicialização |
| **Manter discos específicos** | `--keep-disks <nome>` | Não apaga os discos selecionados |
| **Mover instância** | `gcloud compute instances move <nome> --zone=<zona-origem> --destination-zone=<zona-destino>` | Move VM de uma zona para outra |

---

## Exemplos reais

### Iniciar instância
```bash
gcloud compute instances start web-server-01
Parar múltiplas instâncias
bash
Copy code
gcloud compute instances stop exemplo-um exemplo-dois
Apagar instância com todos os discos
bash
Copy code
gcloud compute instances delete web-server-01 --delete-disks all
Apagar apenas disco de inicialização
bash
Copy code
gcloud compute instances delete web-server-01 --delete-disks boot
Manter discos específicos
bash
Copy code
gcloud compute instances delete web-server-01 --keep-disks data-disk-01
Mover instância entre zonas
bash
Copy code
gcloud compute instances move web-server-01 \
  --zone=us-central1-b \
  --destination-zone=us-central1-f
Dicas rápidas para prova ACE
Sempre consulte a documentação oficial para todas as flags.

O disco de boot contém o sistema operacional; cuidado ao apagar.

Manter discos é útil para não perder dados anexados.

Mover instâncias ajuda em manutenção de zonas ou balanceamento.

Resumo visual – Cheat Sheet
Ação	Comando curto
Iniciar	start <nome>
Parar	stop <nome1> <nome2>
Apagar todos os discos	delete <nome> --delete-disks all
Apagar disco boot	--delete-disks boot
Apagar disco de dados	--delete-disks data
Manter disco	--keep-disks <nome>
Mover instância	move <nome> --zone=origem --destination-zone=destino

Cole no Notion e você terá seu guia definitivo de instâncias de computação pronto para estudo e prova ACE!