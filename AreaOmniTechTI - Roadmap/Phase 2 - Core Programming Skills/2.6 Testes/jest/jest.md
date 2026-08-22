# Guia Completo de Jest

Este documento apresenta um guia prático e abrangente sobre o Jest — um framework de testes em JavaScript mantido pelo Facebook, muito usado para testar aplicações Node.js, bibliotecas e aplicações front-end (React, Vue, etc.). Inclui instalação, conceitos principais, exemplos práticos e recomendações para uso em produção.

---

## Sumário

Esta seção descreve um fluxo prático para usar Jest em uma aplicação MERN (MongoDB, Express, React, Node). Cobre organização, testes de backend (unit + integração com banco em memória), testes de frontend (React + Testing Library) e dicas para executar tudo em CI.

### Estrutura recomendada

- /server — código Node/Express, testes em `/server/__tests__/` ou `*.test.js` próximos aos arquivos.
- /client — aplicação React (CRA/Vite), testes em `src/__tests__/` ou `*.test.jsx` próximos aos componentes.
- Scripts no `package.json` na raiz ou scripts separados em cada subprojeto. Exemplo de scripts na raiz (monorepo simples):

```json
"scripts": {
  "test": "npm --prefix server test && npm --prefix client test",
  "test:server": "npm --prefix server test",
  "test:client": "npm --prefix client test"
}
```

### Backend (Express + MongoDB)

1) Instale dependências de teste no `server`:

```bash
cd server
npm install --save-dev jest supertest mongodb-memory-server @types/jest
```

2) Estratégia:
- Unit tests: mockar dependências (serviços, repositórios) com `jest.fn()`.
- Integration tests: usar `mongodb-memory-server` para levantar um MongoDB em memória e `supertest` para testar endpoints HTTP sem subir servidor em porta real.

3) Exemplo mínimo de setup de teste de integração:

```js
// server/test/setup.js
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let mongoServer;
module.exports = async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri(), { useNewUrlParser: true, useUnifiedTopology: true });
  global.__MONGO_SERVER__ = mongoServer;
};

// server/test/teardown.js
module.exports = async () => {
  await require('mongoose').disconnect();
  await global.__MONGO_SERVER__.stop();
};
```

No `jest.config.js` do `server` pode apontar para esses hooks:

```js
module.exports = {
  testEnvironment: 'node',
  globalSetup: '<rootDir>/test/setup.js',
  globalTeardown: '<rootDir>/test/teardown.js',
  testTimeout: 20000,
};
```

4) Exemplo de teste de rota com `supertest`:

```js
// server/app.js
const express = require('express');
const app = express();
app.get('/ping', (req, res) => res.json({ ok: true }));
module.exports = app;

// server/__tests__/ping.test.js
const request = require('supertest');
const app = require('../app');

test('GET /ping -> 200', async () => {
  const res = await request(app).get('/ping');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ ok: true });
});
```

Notas:
- Use `jest.mock()` para mocks unitários de camadas que acessam banco.
- Separe testes rápidos (unit) dos testes mais lentos (integração) por tags/nome ou pastas.

### Frontend (React)

1) No `client`, instale (se necessário):

```bash
cd client
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

2) Configuração típica (CRA já inclui Jest). Em Vite/React sem CRA, configure `vite-jest`/Babel conforme necessário.

3) Exemplo de teste de componente:

```jsx
// client/src/components/Button.jsx
import React from 'react';
export default function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

// client/src/components/__tests__/Button.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from '../Button';

test('dispara onClick ao ser clicado', async () => {
  const user = userEvent.setup();
  const onClick = jest.fn();
  render(<Button onClick={onClick}>Enviar</Button>);
  await user.click(screen.getByText('Enviar'));
  expect(onClick).toHaveBeenCalledTimes(1);
});
```

### Integração entre client e server (E2E leve)

- Para testes E2E completos prefira ferramentas como Cypress ou Playwright.
- Para um teste de integração simples (API + client renderer), faça mocks das chamadas HTTP no client (msw - Mock Service Worker) ou rode o server em background e aponte o client para ele em testes de integração.

### Variáveis de ambiente e NODE_ENV

- Use arquivos `.env.test` ou configurar `process.env` no setup de testes para separar chaves/URLs.
- Assegure que o `testEnvironment` esteja correto: `node` para backend, `jsdom` para frontend.

### Scripts úteis e execução em CI

- Separar scripts permite executar apenas backend ou frontend em pipelines paralelos:

```json
"scripts": {
  "test:server": "cd server && npm test -- --runInBand",
  "test:client": "cd client && npm test -- --watchAll=false",
  "test": "npm run test:server && npm run test:client"
}
```

- Em CI, use `--runInBand` para evitar problemas com recursos limitados, e `--ci`/`--watchAll=false` para comportamento não interativo.

Exemplo (GitHub Actions) — jobs separados para client e server:

```yaml
jobs:
  test-server:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: cd server && npm ci && npm test -- --coverage --runInBand

  test-client:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: cd client && npm ci && npm test -- --coverage
```

### Dicas práticas

- Mocks: para funções que acessam o banco use `jest.mock()` e teste a lógica isolada.
- Para testes de integração com Mongoose, prefira `mongodb-memory-server` em vez de um banco real no CI.
- Torne os testes determinísticos: fixe horários (use libs para mock de tempo) e evite usar dados aleatórios sem seed.
- Mantenha os testes rápidos: se um teste demora muito, avalie se é unitário ou integração. Separe conforme necessidade.

---

Se quiser, posso também:
- gerar arquivos de exemplo dentro de `server/` e `client/` deste workspace,
- criar `jest.config.js` separados para `server` e `client`,
- ou adicionar workflows de CI prontos.

Diga qual opção prefere que eu implemente.

- Escrevendo testes: estrutura e boas práticas
- Matchers e asserções comuns
- Mocks e spies
- Testes assíncronos
- Snapshots
- Cobertura de código (coverage)
- Execução em CI / produção
- Exemplos práticos
- Boas práticas e performance
- Debugging e troubleshooting

---

## Visão geral

- Jest é um test runner, assertion library e mock framework em um único pacote.
- Focado em simplicidade, velocidade e boa experiência de desenvolvedor.
- Funciona bem com Babel, TypeScript, Node e React.

## Instalação

Para projetos Node/JavaScript:

```bash
npm install --save-dev jest
# ou com yarn
yarn add --dev jest
```

Adicionar script no `package.json`:

```json
"scripts": {
  "test": "jest"
}
```

Para TypeScript, instale também `ts-jest` e tipos:

```bash
npm install --save-dev ts-jest @types/jest
```

E inicialize configuração (opcional):

```bash
npx jest --init
```

Isto gera um `jest.config.js` com opções comuns.

## Configuração básica (jest.config.js)

Exemplo mínimo:

```js
module.exports = {
  testEnvironment: 'node',
  collectCoverage: true,
  coverageDirectory: 'coverage',
};
```

Para React + Babel/CRA normalmente não precisa de configuração extra.

## Estrutura de testes e convenções

- Arquivos de teste: `*.test.js` ou `*.spec.js`.
- Pastas comuns: `__tests__/` ou junto ao código (`component.test.jsx`).
- Organização sugerida: pequenas unidades testáveis, um caso por teste.

Exemplo simples:

```js
// sum.js
function sum(a, b) { return a + b; }
module.exports = sum;

// sum.test.js
const sum = require('./sum');
test('soma 1 + 2 igual 3', () => {
  expect(sum(1,2)).toBe(3);
});
```

## Matchers e asserções comuns

- `toBe()` — comparação por identidade (===)
- `toEqual()` — comparação profunda de objetos/arrays
- `toMatch()` — regex em strings
- `toContain()` — checar elementos em arrays
- `toBeTruthy()` / `toBeFalsy()` — valores truthy/falsy
- `toBeNull()` / `toBeUndefined()` / `toBeNaN()` — checagens específicas

Exemplo:

```js
expect(user.name).toEqual('João');
expect(list).toContain('item');
```

## Mocks e Spies

- `jest.fn()` cria uma função mock para verificar chamadas e argumentos.
- `jest.mock('module')` para mockar módulos inteiros.
- `jest.spyOn(object, 'method')` para espionar chamadas a métodos reais.

Exemplo:

```js
const fetchData = require('./fetchData');

jest.mock('./api'); // substitui implementações do módulo './api'

test('usa api mockada', async () => {
  const api = require('./api');
  api.get.mockResolvedValue({ data: 'ok' });
  const res = await fetchData();
  expect(res).toEqual('ok');
});
```

## Testes assíncronos

- Retornar uma Promise, usar `async/await` ou fornecer `done` callback.

Exemplo com async/await:

```js
test('async data', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});
```

Exemplo com callback `done`:

```js
test('callback', done => {
  function cb(data) {
    expect(data).toBe('ok');
    done();
  }
  fetchWithCallback(cb);
});
```

## Snapshots

- Úteis para testar estruturas de UI (React) ou objetos grandes.
- `toMatchSnapshot()` cria/valida um arquivo de snapshot.

Exemplo com React Testing Library:

```js
import { render } from '@testing-library/react';
import MyComponent from './MyComponent';

test('componente renderiza corretamente', () => {
  const { container } = render(<MyComponent />);
  expect(container).toMatchSnapshot();
});
```

## Cobertura de código (Coverage)

- Habilitar com `--coverage` ou `collectCoverage` no `jest.config.js`.
- Gera relatório em `coverage/` com porcentagens por arquivo.

Exemplo de comando:

```bash
npm test -- --coverage
```

## Execução em CI / Produção

- Rodar testes como parte do pipeline (GitHub Actions, GitLab CI, Azure DevOps, etc.).
- Falhar o build se cobertura mínima não for atingida (`coverageThreshold` no config).
- Rodar testes com `--runInBand` em ambientes de CI lentos evita problemas de paralelismo.

Exemplo de `jest.config.js` com threshold:

```js
module.exports = {
  collectCoverage: true,
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 85,
      statements: 85,
    },
  },
};
```

Exemplo simples de GitHub Actions (workflow):

```yaml
name: Node.js CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Use Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test -- --coverage --runInBand
```

## Exemplo prático: Testando uma rota Express (Node)

Instale `supertest` para testar rotas HTTP.

```bash
npm install --save-dev supertest
```

Exemplo:

```js
// app.js
const express = require('express');
const app = express();
app.get('/ping', (req, res) => res.json({ ok: true }));
module.exports = app;

// app.test.js
const request = require('supertest');
const app = require('./app');

test('GET /ping retorna ok', async () => {
  const res = await request(app).get('/ping');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual({ ok: true });
});
```

Rodar com `npm test`.

## Exemplo prático: Testando componente React

Instale `@testing-library/react` e `@testing-library/jest-dom`.

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

Exemplo:

```jsx
// Button.jsx
import React from 'react';
export default function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

// Button.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

test('clicar no botão chama onClick', () => {
  const handle = jest.fn();
  render(<Button onClick={handle}>Enviar</Button>);
  fireEvent.click(screen.getByText('Enviar'));
  expect(handle).toHaveBeenCalledTimes(1);
});
```

## Boas práticas e dica para produção

- Mantenha testes pequenos, isolados e rápidos.
- Mocke dependências externas (APIs, bancos) nos testes unitários; escreva testes de integração separados.
- Execute testes em pipelines CI e em PRs antes do merge.
- Use coverage como métrica, não como objetivo final: priorize testes críticos.
- Evite snapshots trocados sem revisar; snapshots devem ser avaliados cuidadosamente.
- Agrupe testes lentos e rode-os separadamente (integração/end-to-end).
- Em monorepos, configure Jest por workspace para performance.

## Performance e paralelismo

- Jest executa testes em workers (paralelo). Em máquinas CI com baixa memória, use `--runInBand`.
- Use `testPathIgnorePatterns` e `testRegex` para limitar o escopo.

## Debugging

- Use `--watch` para rodar apenas testes afetados durante desenvolvimento.
- Para debug com Node: `node --inspect-brk node_modules/.bin/jest --runInBand <testName>` e conecte o debugger.

## Checklist rápida ao adicionar Jest a um projeto

- [ ] Instalar `jest` e plugins (TypeScript/Babel) necessários
- [ ] Adicionar `test` script no `package.json`
- [ ] Organizar pastas e nomenclatura de testes
- [ ] Configurar cobertura e thresholds
- [ ] Integrar no CI

---

## Referências rápidas

- Documentação oficial: https://jestjs.io/
- Testing Library (React): https://testing-library.com/

---

Arquivo criado e pronto para uso.


## Como usar jest em uma aplicação mern stack

