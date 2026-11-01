// ⚠️ Quando usar HTML puro ou sem engine de views

// Usar HTML “puro” ou simplesmente servir arquivos estáticos faz sentido se:

// Sua aplicação é API apenas (backend) e o frontend está separado (por exemplo, React, Angular, Vue).

// Você não precisa de renderização de servidor — o cliente (browser) consome APIs e monta a UI localmente.

// Você quer simplicidade e não precisa de lógica na view.
// De fato, em muitos casos de APIs RESTful, a view engine nem é usada: você só serve JSON ou redireciona para arquivos HTML estáticos.

// ⚠️ Quando usar uma engine de views (como EJS, Pug, Handlebars)

// Usar uma engine de views faz sentido se:
// Você precisa de renderização do lado do servidor (SSR) — o servidor monta a UI antes de enviar ao cliente.

// Você quer incluir lógica simples na view (loops, condicionais, etc.) para gerar HTML dinâmico.


// ❌ Quando não usar necessariamente EJS (e usar “HTML puro” ou apenas API)

// Se o seu projeto for principalmente uma API REST (ou seja, endpoints que retornam JSON, que irão servir um frontend separado ou um cliente móvel), então talvez não faça sentido usar uma engine de templates. Porque:

// O cliente (frontend) vai consumir a API e aqueles endpoints não precisam renderizar view, apenas enviar dados

// Usar templates adiciona uma camada extra de renderização que pode não ser necessária

// Se você estiver usando um frontend separado (ex: React, Vue), a interface visual será gerenciada no cliente, não no servidor

// Servir arquivos HTML estáticos pode ser mais simples quando a página não precisa de lógica dinâmica do servidor

// Nesse caso, você poderia ter algo como:

// import express from 'express';
// import path from 'path';

// const app = express();
// app.use(express.static(path.resolve(__dirname, 'public')));

// // API endpoint:
// app.get('/api/users', (req, res) => {
//   // retornar JSON
//   res.json({ users: [] });
// });



// Configuração de views e renderização de HTML com EJS
    app.set('views', path.resolve(__dirname, 'src', 'views')) // define o caminho das views (arquivos que renderizam na tela)
    app.set('view engine', 'ejs') // define o EJS como engine para renderizar HTML



//// Configurar EJS como template engine
    app.set('view engine', 'ejs');
    app.set('views', path.resolve('./src', 'views'));

    // Default route (agora renderiza uma view EJS)
    app.get('/', (req, res) => {
        res.render('index', { title: 'Dashboard VM' });
    });



//Configuração típica com Express + EJS:
    import path from 'path';
    import express from 'express';

    const app = express();
    app.set('view engine', 'ejs');
    app.set('views', path.resolve(__dirname, 'src', 'views'));

    app.get('/', (req, res) => {
    const data = { title: 'Home Page', user: { name: 'Rian' } };
    res.render('home', data);
    });


//Se em vez disso você for apenas servir arquivos HTML estáticos, poderia fazer algo como:
    import express from 'express';
    import path from 'path';

    const app2 = express();

    app2.use(express.static(path.resolve(__dirname, 'public')));  // pasta com arquivos .html, .css, .js
    // nenhuma view engine necessária



//Dos trechos que você enviou, aqui vai a configuração recomendada se for usar EJS:
// no seu server.js ou app.js
    import path from 'path';

    app.set('view engine', 'ejs');                          // define a engine como EJS
    app.set('views', path.resolve(__dirname, 'src', 'views'));  // define o diretório de views

    // Exemplo de rota que renderiza uma view
    app.get('/', (req, res) => {
    res.render('index', { title: 'Página Inicial' });
    });