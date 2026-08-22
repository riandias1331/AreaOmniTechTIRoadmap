Estrutura de projetos em um comando
Linux/macOS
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

Windows (PowerShell)
New-Item -ItemType Directory -Path src, src/controllers, src/models, src/middlewares, src/config, src/utils, src/data -Force
New-Item -ItemType File -Path src/controllers/userController.ts, src/models/userModel.ts, src/middlewares/auth.ts, src/config/db.ts, src/routes.ts, server.ts, package.json, tsconfig.json, .env, .gitignore -Force
