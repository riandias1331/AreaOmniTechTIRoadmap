/*
Explicação:

Microserviços são uma arquitetura onde a aplicação é dividida em pequenos serviços independentes, cada um responsável por uma funcionalidade específica. No Node.js, podemos criar microserviços usando frameworks como o Express.

No exemplo acima:
- Criamos dois microserviços: um para usuários (/users) e outro para produtos (/products).
- Cada microserviço é um Router do Express, responsável por suas próprias rotas e lógica.
- Ambos são montados sob o caminho '/api', permitindo acessar /api/users e /api/products separadamente.
- Isso facilita a manutenção, escalabilidade e independência de cada serviço.

Vantagens:
- Independência de desenvolvimento e implantação.
- Facilidade para escalar partes específicas do sistema.
- Melhor organização do código.

Desvantagens:
- Complexidade de comunicação entre serviços.
- Gerenciamento de múltiplos deploys.

Este exemplo é uma simulação simples, mas em ambientes reais, cada microserviço pode rodar em servidores ou containers separados e se comunicar via HTTP, mensageria, etc.
*/


const express = require('express');

const app = express();
const port = 3000;

// Microservice 1: User Service
const userService = express.Router();
userService.get('/users', (req, res) => {
    res.json([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
});

// Microservice 2: Product Service
const productService = express.Router();
productService.get('/products', (req, res) => {
    res.json([{ id: 1, name: 'Laptop' }, { id: 2, name: 'Phone' }]);
});

// Mount microservices
app.use('/api', userService);
app.use('/api', productService);

app.listen(port, () => {
    console.log(`Microservices running at http://localhost:${port}/api`);
});


