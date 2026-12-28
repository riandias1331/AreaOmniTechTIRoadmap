# ☸️ Guia Prático: GKE - Deployment e Services

Este guia resume os passos para conectar a um cluster GKE existente, realizar o deploy de um microserviço e expô-lo para a internet.

---

## 🏗️ 1. Configuração Inicial (Contexto)
Após a criação do cluster (que leva cerca de 5 min), precisamos configurar o ambiente de trabalho no **Cloud Shell**.

### Definir o Projeto Padrão
Sempre garanta que o `gcloud` está apontando para o projeto correto:
```bash
gcloud config set project [PROJECT_ID]Markdown# ☸️ Guia de Estudo: GKE - Hands-on (Deployment e Services)

Este guia prático foi estruturado para revisão técnica focada na certificação **Associate Cloud Engineer (ACE)**, cobrindo o ciclo de vida básico de uma aplicação no Kubernetes Engine.

---

## 🏗️ 1. Configuração Inicial e Contexto
Após a criação do cluster (que leva em média 5 minutos), o gerenciamento é feito via **Cloud Shell**.

### Definir o Projeto Padrão
Certifique-se de que o `gcloud` está operando no projeto correto para evitar erros de permissão:
```bash
gcloud config set project [ID_DO_SEU_PROJETO]
🔌 2. Conexão com o ClusterPara que a ferramenta kubectl possa enviar comandos ao cluster, é necessário baixar os dados de autenticação (endpoint e certificados).Comando Fundamental para a Prova:Bashgcloud container clusters get-credentials [NOME_DO_CLUSTER] \
    --zone [ZONA] \
    --project [ID_DO_PROJETO]
O que acontece por trás: Este comando gera ou atualiza o arquivo kubeconfig no seu ambiente local/Cloud Shell.📦 3. Deploy de MicroserviçosNo GKE, você não gerencia containers individuais, mas sim Deployments que controlam conjuntos de Pods.Criar o DeploymentO comando abaixo busca a imagem no Docker Hub e inicia o microserviço:Bashkubectl create deployment hello-world-rest-api \
    --image=in28minutes/hello-world-rest-api:0.0.1-release
Verificar Status do DeployBashkubectl get deployment
# Ou para ver os pods individuais:
kubectl get pods
🌐 4. Exposição da Aplicação (Services)Um Deployment, por si só, possui apenas um IP interno. Para torná-lo público, usamos um Service do tipo LoadBalancer.Criar o Service (Expor)Bashkubectl expose deployment hello-world-rest-api \
    --type=LoadBalancer \
    --port=8080
Monitorar o IP ExternoO provisionamento do IP real pelo Google Cloud leva alguns instantes:Bashkubectl get services --watch
Dica: Pressione Ctrl + C para encerrar a visualização assim que o IP aparecer.🧪 5. Testes de AcessoCom o IP externo em mãos, valide se o microserviço está respondendo corretamente.Via Terminal (cURL):Bashcurl http://[EXTERNAL-IP]:8080/hello-world
Via Navegador:Acesse: http://[EXTERNAL-IP]:8080/hello-world⚠️ Diferença Crucial (Dica de Exame)FerramentaQuando usar?Exemplo de ComandogcloudGerenciar a infraestrutura (Cluster, Nós, Redes).gcloud container clusters createkubectlGerenciar os recursos internos (Pods, Deploys, Services).kubectl get podsNota: kubectl é uma ferramenta neutra (funciona em qualquer nuvem), enquanto gcloud é específica do ecossistema Google Cloud.
**Dica extra para você:** Note que o instrutor usou o comando `kubectl expose`. Na vida real e em provas mais avançadas, costumamos usar arquivos `.yaml` para definir isso, mas para a prova **ACE**, saber esse comando de linha (CLI) é exatamente o que você precisa.

Quer que eu te mostre como seria o arquivo **YAML** equi