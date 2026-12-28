gcloud compute instances create my-test-vm --source-instance-template=my-instance-template-with-custom-image
gcloud compute instance-groups managed list
gcloud compute instance-groups managed delete my-managed-instance-group
gcloud compute instance-groups managed create my-mig --zone us-central1-a --template my-instance-template-with-custom-image --size 1
gcloud compute instance-groups managed set-autoscaling my-mig --max-num-replicas=2 --zone us-central1-a
gcloud compute instance-groups managed stop-autoscaling my-mig --zone us-central1-a
gcloud compute instance-groups managed resize my-mig --size=1 --zone=us-central1-a
gcloud compute instance-groups managed recreate-instances my-mig --instances=my-mig-85fb --zone us-central1-a
gcloud compute instance-groups managed delete my-managed-instance-group --region=us-central1

☁️ GCP: Managed Instance Groups (MIGs)
Os Managed Instance Groups (MIGs) permitem que você opere aplicações em várias VMs idênticas. Você gerencia o grupo como uma única entidade, facilitando a escalabilidade e a alta disponibilidade.

---

🚀 Comandos Principais e Explicações
1. Criação de Instância Individual

Cria uma VM baseada em um modelo (template) pré-configurado.

```

gcloud compute instances create my-test-vm --source-instance-template=my-instance-template-with-custom-image

```

2. Gerenciamento do Grupo (MIG)

Comandos para listar, criar e excluir o grupo como um todo.

• Listar Grupos: Exibe todos os MIGs ativos.

```

gcloud compute instance-groups managed list

```

• Criar MIG: Cria o grupo definindo a zona, o template e o tamanho inicial.

```

gcloud compute instance-groups managed create my-mig --zone us-central1-a --template my-instance-template-with-custom-image --size 1

```

• Excluir MIG: Remove o grupo e suas instâncias.

```

gcloud compute instance-groups managed delete my-managed-instance-group

```


3. Escalonamento (Autoscaling)

Ajusta automaticamente o número de máquinas conforme a demanda.

• Ativar: Define o limite máximo de réplicas.

```

gcloud compute instance-groups managed set-autoscaling my-mig --max-num-replicas=2 --zone us-central1-a

```

• Desativar: Interrompe o ajuste automático.

```

gcloud compute instance-groups managed stop-autoscaling my-mig --zone us-central1-a

```


4. Manutenção e Ajustes

• Redimensionar: Altera o número de instâncias manualmente.

```

gcloud compute instance-groups managed resize my-mig --size=1 --zone=us-central1-a

```

• Recriar Instância: Reinicia uma instância específica dentro do grupo (útil para correção de erros).

```

gcloud compute instance-groups managed recreate-instances my-mig --instances=my-mig-85fb --zone us-central1-a

```


---

Dica: Sempre use templates de instância para garantir que todas as máquinas do grupo sejam idênticas.