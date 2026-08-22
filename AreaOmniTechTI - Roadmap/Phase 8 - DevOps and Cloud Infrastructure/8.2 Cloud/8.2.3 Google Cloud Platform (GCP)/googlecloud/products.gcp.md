Principais Produtos do Google Cloud
🌐 1. Compute (máquinas e containers)
Produtos:

Compute Engine → Máquinas virtuais (VMs) escaláveis.

Cloud Run → Deploy de containers serverless.

App Engine → Hospedagem de apps sem gerenciar servidores.

GKE (Google Kubernetes Engine) → Orquestração de containers Kubernetes.

📌 Como usar:

Criar VMs no Compute Engine para rodar backends, APIs, bancos de dados.

Usar Cloud Run para deploy de containers Docker (Node.js, Python, Go, etc).

GKE para aplicações maiores com vários microserviços.

👨‍💻 Projeto pessoal:

Deploy de uma API REST Node.js + MongoDB no Cloud Run.

Criar um bot de IA (Chatbot) em container e rodar no App Engine.

🏢 Projeto real:

Spotify poderia usar GKE para gerenciar seus microserviços.

Nubank poderia rodar APIs em Cloud Run para escalar sob demanda.

💾 2. Storage & Databases
Produtos:

Cloud Storage → Armazenamento de arquivos (tipo um S3 do Google).

Firestore (NoSQL) → Banco de documentos escalável.

Cloud SQL → Banco relacional gerenciado (PostgreSQL, MySQL, SQL Server).

BigQuery → Análise de dados em larga escala (Data Warehouse).

📌 Como usar:

Guardar imagens, PDFs e vídeos no Cloud Storage.

Firestore para apps serverless (como apps mobile).

Cloud SQL para sistemas relacionais.

BigQuery para análise de milhões de linhas de dados em segundos.

👨‍💻 Projeto pessoal:

Criar um sistema de notas com Firestore (como um Google Keep).

Analisar uma base pública no BigQuery (ex: COVID, clima, trânsito).

🏢 Projeto real:

Netflix poderia usar Cloud Storage para filmes.

iFood poderia usar BigQuery para prever demanda em horários de pico.

🤖 3. AI & Machine Learning
Produtos:

Vertex AI → Plataforma completa para treinar e deployar modelos de IA.

Cloud Vision API → Reconhecimento de imagens.

Speech-to-Text / Text-to-Speech → Conversão de voz.

Natural Language API → Análise de sentimentos, classificação de texto.

📌 Como usar:

Subir datasets no Vertex AI e treinar modelos.

Usar Vision API para identificar objetos em fotos.

Speech-to-Text para transcrição de áudios.

👨‍💻 Projeto pessoal:

Criar um reconhecimento de imagens de animais com Vision API.

Criar um assistente de voz pessoal com Text-to-Speech + Cloud Run.

🏢 Projeto real:

YouTube usa IA para recomendações (Vertex AI).

Google Photos usa Vision API para organizar imagens.

📡 4. Networking
Produtos:

Cloud CDN → Entrega rápida de conteúdo estático.

Cloud DNS → Gerenciamento de domínios.

VPC (Virtual Private Cloud) → Rede privada para apps.

📌 Como usar:

Configurar Cloud CDN para melhorar velocidade de sites.

Usar VPC para apps corporativos seguros.

👨‍💻 Projeto pessoal:

Criar um site estático em Cloud Storage + Cloud CDN.

🏢 Projeto real:

Globo Play poderia usar Cloud CDN para streaming rápido.

🔐 5. Identity & Security
Produtos:

IAM (Identity and Access Management) → Controle de permissões.

Secret Manager → Guardar senhas, tokens e chaves de API.

Cloud Identity → Gestão de usuários e autenticação.

📌 Como usar:

Controlar quem acessa cada recurso.

Guardar segredos do app com segurança.

👨‍💻 Projeto pessoal:

Guardar a chave JWT secreta no Secret Manager.

🏢 Projeto real:

Qualquer fintech usa IAM para gerenciar acesso a dados críticos.

📊 6. Data Analytics
Produtos:

Dataflow → Processamento de dados em tempo real (stream).

Dataproc → Hadoop/Spark gerenciado.

Looker Studio → Dashboards e BI.

📌 Como usar:

Processar dados em tempo real (Dataflow).

Criar relatórios interativos (Looker).

👨‍💻 Projeto pessoal:

Criar um dashboard de gastos pessoais no Looker Studio.

🏢 Projeto real:

Uber pode usar Dataflow para processar corridas em tempo real.

📌 Resumo Simplificado
Categoria	Produto Principal	Projeto Pessoal	Projeto Real
Compute	Cloud Run	API Node.js	Microserviços no Nubank
Storage	Cloud Storage	Drive pessoal	Netflix streaming
Database	Firestore	App de notas	WhatsApp backend
Big Data	BigQuery	Analisar dataset COVID	iFood previsões
AI/ML	Vision API	Reconhecimento de animais	Google Photos
Networking	Cloud CDN	Site estático	Globo Play
Security	Secret Manager	Guardar chaves	Fintechs
Analytics	Looker Studio	Dashboard gastos	Uber corridas