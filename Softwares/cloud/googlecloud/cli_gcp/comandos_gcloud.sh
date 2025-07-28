# Autenticar na conta GCP
gcloud auth login

# Setar projeto
gcloud config set project meu-projeto-id

# Criar uma instância
gcloud compute instances create minha-vm \
  --zone=us-central1-a \
  --machine-type=e2-micro \
  --image-family=debian-11 \
  --image-project=debian-cloud
