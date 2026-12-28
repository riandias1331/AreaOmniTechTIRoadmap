gcloud – Comandos list e describe (os que mais caem na prova ACE)
1. Comandos list – sempre têm essas flags mágicas

FlagUsoExemplo prático--filter="..."Filtra linhas--filter="region:us-west1" → só zonas da us-west1--sort-by=COLUNAOrdena (ou --sort-by=~COLUNA para ordem inversa)--sort-by=name  
 --sort-by=~region--format=Muda saída (table, json, yaml, csv…)--format="table(name, status)"--uriRetorna o URI completo do recurso (muito usado em scripts)--uri
Exemplos que você precisa saber de cor
Bash# Todas as regiões
gcloud compute regions list

# Só zonas da região southamerica-east1
gcloud compute zones list --filter="region:southamerica-east1"

# Regiões ordenadas por nome (Z → A)
gcloud compute regions list --sort-by=~name

# Todos os tipos de máquina em us-central1-a
gcloud compute machine-types list --filter="zone:us-central1-a" --sort-by=cpus

# URIs das imagens públicas do Ubuntu
gcloud compute images list --project ubuntu-os-cloud --uri
2. Comandos describe – detalhes completos de 1 recurso
Bashgcloud compute regions describe us-west4
gcloud compute zones describe us-west4-a
gcloud compute images describe ubuntu-2204-jammy-v20241001 --project=ubuntu-os-cloud
gcloud compute instances describe web-server-01 --zone=us-east1-b
→ Retorna YAML/JSON com todas as propriedades e cotas da região/zona/imagem/instância.
Cheat Sheet definitivo (cole no Notion – cai 100% na ACE)
Markdown### gcloud list – 4 flags que resolvem tudo
--filter="coluna:valor"          → filtra
--sort-by=coluna  ou  ~coluna    → ordem crescente/decrescente
--format="table(col1,col2)"      → escolhe colunas
--uri                            → devolve link completo

### Exemplos que aparecem na prova
gcloud compute zones list --filter="region:us-central1"
gcloud compute regions list --sort-by=name
gcloud compute machine-types list --uri
gcloud compute regions describe europe-west1