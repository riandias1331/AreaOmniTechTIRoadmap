/**npm install --save-dev jest supertest ts-jest @types/jest @types/supertest
npx ts-jest config:init  # cria jest.config.js
 */

// jest.config.js
// --- a/file:///e%3A/USER/Documents/RIANMG/AreaTI/learn/AreaOmniTechTIRoadmap/AreaOmniTechTI/testes/jest/jest_nodejs/jest.nodejs.js
// +++ b/file:///e%3A/USER/Documents/RIANMG/AreaTI/learn/AreaOmniTechTIRoadmap/AreaOmniTechTI/testes/jest/jest_nodejs/jest.nodejs.js

module.exports = {
    testEnvironment: "node",
    testMatch: ["**/__tests__/**/*.+(ts|tsx|js)"],
    transform: {
      "^.+\\.(ts|tsx)$": "ts-jest",
    },
  };    

module.exports = {
    testEnvironment: "node",
    testMatch: ["**/__tests__/**/*.+(ts|tsx|js)"],
    // transform: {
    //   "^.+\\.(ts|tsx)$": "ts-jest",
    // },
}

//

export default {
  preset: '@shelf/jest-mongodb',
  testEnvironment: 'node',
  transform: {
    '^.+\\.js$': 'babel-jest' // Transforma arquivos .js com Babel para suportar ES Modules
  },
  moduleFileExtensions: ['js', 'json'],
  setupFilesAfterEnv: ['./jest.setup.js'] // Arquivo opcional para configurações adicionais
};

// criar um script package.josn para charmar o jest

tete: "jest"
tete: "jest --passWithNoTests"

// Babel

// {
//   "presets": [
//     [
//       "@babel/preset-env",
//       {
//         "targets": {
//           "node": "current"
//         }
//       }
//     ]
//   ]
// }


// // real test 
// import request from 'supertest';
// import app from '../src/app'; // seu Express app
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// // Limpa banco antes/depois dos testes
// beforeAll(async () => {
//   await prisma.user.deleteMany(); // ajuste pro seu model
// });

// afterAll(async () => {
//   await prisma.$disconnect();
// });

// describe('API Auth Tests', () => {
//   let token: string;
//   let userId: string;

//   // 1. Teste de registro
//   it('POST /api/register - deve criar usuário', async () => {
//     const res = await request(app)
//       .post('/api/register')
//       .send({
//         nome: 'Rian Teste',
//         email: 'rian@test.com',
//         senha: '123456',
//       });

//     expect(res.status).toBe(201);
//     expect(res.body.success).toBe(true);
//     expect(res.body.data.user.email).toBe('rian@test.com');
//     userId = res.body.data.user.id;
//   });

//   // 2. Teste de login
//   it('POST /api/login - deve retornar token JWT', async () => {
//     const res = await request(app)
//       .post('/api/login')
//       .send({
//         email: 'rian@test.com',
//         senha: '123456',
//       });

//     expect(res.status).toBe(200);
//     expect(res.body.success).toBe(true);
//     expect(res.body.data.token).toBeDefined();
//     token = res.body.data.token;
//   });

//   // 3. Teste de rota protegida
//   it('GET /api/protected - deve acessar com token válido', async () => {
//     const res = await request(app)
//       .get('/api/protected') // rota que usa middleware de auth
//       .set('Authorization', `Bearer ${token}`);

//     expect(res.status).toBe(200);
//     expect(res.body.success).toBe(true);
//   });

//   // 4. Teste de erro (token inválido)
//   it('GET /api/protected - deve falhar sem token', async () => {
//     const res = await request(app).get('/api/protected');

//     expect(res.status).toBe(401);
//     expect(res.body.success).toBe(false);
//   });
// });

