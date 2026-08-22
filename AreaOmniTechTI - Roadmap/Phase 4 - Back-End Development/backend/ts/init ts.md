Passo a passo para criar a API
1. Inicialize o projeto

Crie uma pasta para o projeto e inicialize um projeto Node.js:
mkdir api-rest-typescript
cd api-rest-typescript
npm init -y


Instale as dependências principais:
npm install express mongoose cors dotenv pg


Instale as dependências de desenvolvimento, incluindo TypeScript e ts-node:
npm install --save-dev typescript @types/node @types/pg @types/express @types/mongoose @types/cors nodemon ts-node


Configure o package.json com scripts para executar o projeto:
{
  "name": "api-rest-typescript",
  "version": "1.0.0",
  "main": "server.ts",
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js",
    "dev": "nodemon --exec ts-node server.ts",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.2.0",
    "express": "^5.1.0",
    "mongoose": "^8.16.4",
    "nodemon": "^3.1.10"
  },
  "devDependencies": {
    "@types/cors": "^2.8.19",
    "@types/express": "^5.0.3",
    "@types/mongoose": "^5.11.96",
    "@types/node": "^24.0.14",
    "typescript": "^5.8.3",
    "ts-node": "^10.9.2"
  }
}


O script dev usa ts-node para executar o server.ts diretamente, sem compilar para a pasta dist.
O script build é mantido para compilar para dist em produção.



2. Configure o TypeScript

Crie um arquivo de configuração do TypeScript:
npx tsc --init


Edite o arquivo tsconfig.json com as seguintes configurações:
{
  "compilerOptions": {
    "target": "es2016",                       // Define para qual versão do JavaScript o TypeScript será compilado (ES2016 neste caso)
    "module": "commonjs",                     // Define o sistema de módulos usado (CommonJS é padrão em Node.js)
    "outDir": "./dist",                       // Pasta onde os arquivos compilados (JS) serão gerados
    "rootDir": "./",                          // Define a pasta raiz do código fonte (nesse caso, o diretório atual)
    "strict": true,                           // Ativa todas as verificações estritas de tipo para maior segurança
    "esModuleInterop": true,                  // Permite importar módulos CommonJS usando sintaxe ES6 (import x from '...')
    "skipLibCheck": true,                     // Ignora checagem de tipos em arquivos de definição (.d.ts) para acelerar compilação
    "forceConsistentCasingInFileNames": true  // Garante consistência de maiúsculas/minúsculas nos nomes de arquivos importados
  },
  "include": ["./**/*.ts"],                   // Define quais arquivos serão incluídos na compilação (todos .ts dentro da pasta)
  "exclude": ["node_modules", "dist"]         // Define quais pastas serão ignoradas na compilação
}



O ts-node usa essas configurações, mas ignora o outDir durante o desenvolvimento, já que não gera a pasta dist.
