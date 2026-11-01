// // 3. Criar API com TypeScript e Express
// // Utilizar TypeScript beneficia seu projeto com tipagem estática, melhor autocompletação e detecção mais precoce de erros. Veja os passos:

// // Crie o diretório do projeto:

// // bash
// // mkdir api-ts && cd api-ts
// // npm init -y
// // Instale as dependências necessárias:

// // bash
// // npm install express
// // npm install --save-dev typescript ts-node-dev @types/node @types/express
// // Configure o tsconfig.json: Crie um arquivo tsconfig.json na raiz do projeto:

// // json
// // {
// //   "compilerOptions": {
// //     "target": "ES2020",
// //     "module": "commonjs",
// //     "outDir": "./build",
// //     "rootDir": "./src",
// //     "strict": true,
// //     "esModuleInterop": true
// //   }
// // }
// // Crie a estrutura do projeto e o código da API:

// // Crie uma pasta src e um arquivo index.ts:

// // typescript
// import express, { Request, Response } from 'express';

// const app = express();
// app.use(express.json());

// // app.get('/', (req: Request, res: Response) => {
// //   res.send('API com TypeScript e Express funcionando!');
// // });

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
// // Adicione scripts no package.json para facilitar o desenvolvimento:

// // json
// // "scripts": {
// //   "build": "tsc",
// //   "start": "node build/index.js",
// //   "dev": "ts-node-dev --respawn src/index.ts"
// // }
// // Com isso, você pode rodar npm run dev para desenvolvimento e
// //  npm run build seguido de npm start para produção .

