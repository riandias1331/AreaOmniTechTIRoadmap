gcloud app deploy
gcloud app browse
gcloud app deploy
gcloud app deploy



Como rodar um app Node.js no App Engine (Windows PowerShell)
1️⃣ Estrutura do projeto
ejs-quickview/
│
├── src/
│   ├── server.js
│   └── views/
│       └── index.ejs
├── package.json
└── app.yaml -> importante

2️⃣ package.json mínimo
{
  "name": "app-engine",
  "version": "1.0.0",
  "main": "src/server.js",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },
  "dependencies": {
    "express": "^5.1.0",
    "ejs": "^3.1.10",
    "dotenv": "^17.2.3"
  },
  "devDependencies": {
    "nodemon": "^3.1.10"
  }
}

3️⃣ app.yaml mínimo
runtime: nodejs20

handlers:
  - url: /.*
    script: auto


// completo
runtime: nodejs20
instance_class: F1

env_variables:
  NODE_ENV: production
  PORT: 8080

automatic_scaling:
  min_instances: 1
  max_instances: 3
  target_cpu_utilization: 0.6

handlers:
  - url: /.*
    script: auto



⚠️ O App Engine não serve EJS diretamente, todas as rotas devem passar pelo Express.

4️⃣ Rodar localmente (Windows PowerShell)
npm install
npm run dev


Acesse: http://localhost:8080

5️⃣ Configurar projeto GCP

Liste os projetos disponíveis:

gcloud projects list


Escolha o PROJECT_ID correto e configure:

gcloud config set project scientific-crow-471601-t5

6️⃣ Deploy no App Engine

No PowerShell, não use &&, rode separado ou com ;:

gcloud app deploy
gcloud app browse


gcloud app deploy → faz o deploy

gcloud app browse → abre o navegador com o app

✅ Observações importantes

&& não funciona no PowerShell → use ; ou rode comandos separados.

Nunca coloque o nome ou número do projeto no comando → só use o PROJECT_ID.

Se der erro An error occurred while parsing file: app.yaml → verifique indentação (YAML é sensível a espaços).