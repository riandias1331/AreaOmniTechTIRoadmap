

// npm i helmet

const helmet = require('helmet')
app.use(helmet())

/**
 5. Helmet
O que é: helmet é um middleware para Express que ajuda a proteger a aplicação definindo vários cabeçalhos HTTP 
relacionados à segurança. Ele pode, por exemplo, desativar caches, desativar o rastreamento de conteúdo, 
habilitar a política de segurança de conteúdo (CSP), entre outras configurações.
Uso Atual: helmet é amplamente utilizado em aplicações web modernas como uma medida de segurança essencial. Ele ajuda a mitigar várias vulnerabilidades conhecidas, como Cross-Site Scripting (XSS), Clickjacking, e ataques de injeção de código, ao fortalecer os cabeçalhos HTTP enviados pelo servidor.
*/

// Helmet no localhost (EVITE)
    // O Helmet é para segurança da aplicação, portanto, caso você esteja com um sistema ainda em desenvolvimento, usando urls como "127.0.0.1", "localhost" ou até um servidor com IP externo, sem usar SSL (https), é recomendável desativá-lo. Ele pode bloquear importação de scripts e arquivos de CSS.
    // Caso ocorra erros ao importar o bundle.js, arquivos de CDN (como bootstrap, por exemplo) ou CSS, basta desativar o helmet para correção.
    // Isso só ocorrerá em sistemas sem SSL (sem https na URL).

