├── src/
│   ├── controllers/         # Lógica das rotas (controladores)
│   │   └── userController.ts
│   ├── models/             # Modelos do Mongoose (esquemas)
│   │   └── userModel.ts
│   ├── mddlewares/         # 
│   │   └── auth.ts
│   ├── config/             # M
│   │   └── db.ts
├── routes.ts               # Definição das rotas
├── server.ts               # Configuração do servidor
├── package.json            # Configurações e dependências
├── tsconfig.json           # Configurações do TypeScript
├── .env                    # Variáveis de ambiente
├── .gitignore              # Arquivos ignorados pelo Git

## Windows Terminal
    # Criar pastas
    New-Item -ItemType Directory -Path src, src/controllers, src/models, src/middlewares, src/config, src/utils, src/data -Force

    # Criar arquivos
    New-Item -ItemType File -Path src/controllers/userController.ts, src/models/userModel.ts, src/middlewares/auth.ts, src/config/db.ts, src/routes.ts, server.ts, package.json, tsconfig.json, .env, .gitignore -Force

## Linux Terminal
    # Criar pastas
    mkdir src/controllers src/models src/middlewares src/config src/utils src/data

    # Criar arquivos
    touch src/controllers/userController.ts src/models/userModel.ts src/middlewares/auth.ts src/config/db.ts src/routes.ts server.ts package.json tsconfig.json .env .gitignore

## Macos Terminal   
    mkdir -p src/{controllers,models,middlewares,config,utils,data} \
    && touch src/controllers/userController.ts \
    src/models/userModel.ts \
    src/middlewares/auth.ts \
    src/config/db.ts \
    src/routes.ts \
    server.ts \
    package.json \
    tsconfig.json \
    .env \
    .gitignore
