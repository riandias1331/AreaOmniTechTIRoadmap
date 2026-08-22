# Login
az login

# Criar grupo de recursos
az group create --name meuGrupo --location eastus

# Criar máquina virtual
az vm create \
  --resource-group meuGrupo \
  --name MinhaVM \
  --image UbuntuLTS \
  --admin-username azureuser \
  --generate-ssh-keys
