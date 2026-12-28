##VM instances

            Como acessar a VM via SSH no Google Cloud
            1. Acesse o Console:
            Entre no Google Cloud Console:
            → https://console.cloud.google.com/

            2. Vá até "Compute Engine" → "VM instances":
            No menu lateral, clique em:
            → "Compute Engine"
            → "VM instances"

            Você verá a lista de todas as VMs que criou.

            3. Localize sua VM:
            Encontre a VM que criou, por exemplo:
            → instance-20250525-201711

            4. Clique em "SSH":
            Do lado direito da VM, clique no botão azul:
            → “SSH”

            Esse botão abre um terminal diretamente no navegador, já autenticado com a conta do Google Cloud.

            ✅ Pronto!
            Agora você já está logado na VM e pode rodar comandos como:

            bash
            Copy
            Edit
            ls
            pwd
            sudo apt update
            ✅ Outras opções para acessar via SSH:
            1. Usar o gcloud CLI (mais profissional):
            Pré-requisitos:

            Ter o gcloud CLI instalado.

            Estar autenticado com gcloud auth login.

            Comando:

            bash
            Copy
            Edit
            gcloud compute ssh instance-20250525-201711 --zone=us-central1-a
            Obs.: substitua us-central1-a pela zona que sua VM está usando.

            2. Usar cliente SSH externo:
            Se preferir, pode:

            Criar e adicionar uma chave SSH manualmente nas configurações da VM.

            Usar o IP externo da VM e conectar via:

            bash
            Copy
            Edit
            ssh -i /path/to/private-key username@external-ip
            ✅ Importante:
            Deixe ativado o firewall de SSH (porta 22) quando criar a VM.

            O GCP geralmente já cria regras de firewall para permitir SSH, mas confira.