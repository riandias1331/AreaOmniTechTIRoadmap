// O `CORS` 
// (**Cross-Origin Resource Sharing**) 
// é um mecanismo de segurança que permite ou restringe 
// requisições feitas de uma origem diferente daquela 
// onde o servidor está hospedado. Ele é usado para controlar 
// quais origens (domínios) podem acessar os recursos de um
//  servidor.
//
// No código acima, a biblioteca `cors` está sendo usada para habilitar o CORS no servidor Express. Isso permite que o servidor aceite requisições de qualquer origem por padrão.

// ### Para que serve o `cors`?
// - **Evitar erros de bloqueio no navegador**: Navegadores bloqueiam requisições feitas de origens diferentes (como de `http://localhost:3000` para `http://localhost:5000`) por questões de segurança. O `cors` resolve isso configurando permissões.
// - **Controlar acesso**: Você pode configurar o `cors` para permitir apenas origens específicas.

// ### Exemplo de configuração personalizada:
// Permitir apenas requisições de `http://example.com`:

// ```javascript
// app.use(cors({
//     origin: 'http://example.com'
// }));
// ```

// Permitir múltiplas origens:

// ```javascript
// const allowedOrigins = ['http://example.com', 'http://another.com'];
// app.use(cors({
//     origin: (origin, callback) => {
//         if (allowedOrigins.includes(origin) || !origin) {
//             callback(null, true);
//         } else {
//             callback(new Error('Not allowed by CORS'));
//         }
//     }
// }));
// ```

// Sem o `cors` configurado corretamente, requisições de origens diferentes podem ser bloqueadas pelo navegador.

// Similar code found with 1 license type

//Sem o cors configurado corretamente, requisições de origens diferentes podem ser bloqueadas pelo navegador.


// Importa o pacote CORS, que permite controlar o compartilhamento de recursos entre diferentes origens (domínios)
        const express = require('express');
        const cors = require('cors');
        const app = express();

        // Configuração básica do CORS
        app.use(cors());
        // Permitir apenas requisições de http://localhost:3000
        app.use(cors({
            origin: 'http://localhost:3000',
            methods: ['GET', 'POST'], // Permitir apenas métodos GET e POST
        }));
        //Configuração Avançada (Permitir Múltiplas Origens)
        // Essa configuração permite múltiplas origens específicas:
        const allowedOrigins = ['http://localhost:3000', 'http://example.com'];
        app.use(cors({
            origin: (origin, callback) => {
                if (allowedOrigins.includes(origin) || !origin) {
                    callback(null, true);
                } else {
                    callback(new Error('Not allowed by CORS'));
                }
            },
            methods: ['GET', 'POST'], // Permitir apenas métodos GET e POST
        }));




        // Rotas de exemplo
        app.get('/', (req, res) => {
            res.send('CORS habilitado para todas as origens!');
        });

        // Porta do servidor
        const PORT = 3000;
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });

//

const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000', // Permitir apenas requisições de http://localhost:3000
    methods: ['GET', 'POST'], // Permitir apenas métodos GET e POST
}));



//
// ### Exemplo de configuração personalizada:
// Permitir apenas requisições de `http://example.com`: 


        //

        // Importa o pacote CORS, que permite controlar o compartilhamento de recursos entre diferentes origens (domínios)
        const cors = require('cors')

        // Configura o middleware CORS para permitir requisições de qualquer origem (*),
        // permitindo apenas os métodos GET, POST, PUT e DELETE,
        // e aceitando os headers 'Content-Type' e 'Authorization'
        app.use(cors({
            origin: '*', // Permite qualquer origem (atenção: em produção, prefira especificar a origem)
            methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos HTTP permitidos
            allowedHeaders: ['Content-Type', 'Authorization'] // Headers permitidos nas requisições
        }))