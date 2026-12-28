Markdown

# ⌨️ Google App Engine: Guia de Comandos CLI (gcloud)

Este guia prático contém os comandos essenciais para gerenciar deploys, versões e tráfego no **App Engine** via terminal.

---

## 🚀 1. Deploys e Gerenciamento Básico

### Implantar a aplicação
Realiza o deploy do serviço atual (baseado no `app.yaml` do diretório).
```bash
gcloud app deploy
Implantar com Versão Específica
Útil para nomear versões de forma legível (ex: v2, v3).

Bash

gcloud app deploy --version=v2
Implantar sem promover (No-Promote)
Envia o código, mas não direciona o tráfego para a nova versão automaticamente. Ideal para testes antes do lançamento.

Bash

gcloud app deploy --version=v3 --no-promote
🔍 2. Visualização e Exploração
Listar Recursos
Exibe informações sobre os componentes ativos.

Bash

gcloud app services list      # Lista todos os serviços (microserviços)
gcloud app versions list      # Lista as versões de cada serviço
gcloud app instances list     # Lista as instâncias em execução
gcloud app regions list       # Lista regiões disponíveis para App Engine
Abrir no Navegador
Abre a URL da aplicação ou de uma versão/serviço específico.

Bash

gcloud app browse                                      # URL principal
gcloud app browse --version v3                         # URL da versão v3
gcloud app browse --service=my-first-service           # URL do serviço específico
gcloud app open-console --version=v2                  # Abre o console do GCP na v2
🚦 3. Gerenciamento de Tráfego (Traffic Splitting)
O App Engine permite dividir o tráfego entre diferentes versões para testes A/B ou deploys graduais.

Divisão de Tráfego (50/50)
Divide as requisições igualmente entre as versões v2 e v3.

Bash

gcloud app services set-traffic --splits=v3=.5,v2=.5 --split-by=random
Filtrar Versões Ativas
Lista apenas as versões que estão recebendo tráfego no momento.

Bash

gcloud app versions list --hide-no-traffic
🛠️ 4. Testes e Monitoramento
Testar Resposta do Servidor
Comando para monitorar em tempo real como o tráfego está sendo distribuído (útil após um split).

Bash

# Executa o curl a cada 2 segundos (comando Linux/Mac)
watch curl https://[ID_DO_PROJETO][.uc.r.appspot.com/](https://.uc.r.appspot.com/)
💡 Dicas de Navegação entre Projetos
Ao trabalhar com múltiplos serviços, lembre-se de entrar na pasta correta antes do deploy:

Bash

cd default-service      # Pasta do serviço padrão
# ... comandos ...
cd ../my-first-service/ # Navega para a pasta do segundo microserviço

**Dica para o VS Code:** Use `Ctrl + Shift + V` para visualizar. Este arquivo é um ótimo complemento para o seu arquivo anterior de **Hierarquia do App Engine**.

**Deseja que eu explique como configurar o arquivo `app.yaml` para definir se o