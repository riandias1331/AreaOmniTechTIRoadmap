// * 
// 4. CSRF (Cross-Site Request Forgery)
// O que é: CSRF é um tipo de ataque onde um usuário mal-intencionado engana um usuário autenticado para 
// executar ações indesejadas em um aplicativo web onde o usuário está autenticado. 
// Os ataques CSRF exploram o fato de que navegadores enviam automaticamente cookies de autenticação.
// Uso Atual: Como mencionado, a proteção contra CSRF ainda é muito importante, e frameworks modernos, 
// como Django e Ruby on Rails, têm proteções CSRF embutidas. No ambiente Node.js/Express, 
// csurf é o middleware comum para implementar essas proteções.
//  * 
// */


// /**
//  *  CSRF Token (Cross-Site Request Forgery Token)
// O que é: Um CSRF Token é uma técnica de segurança usada para proteger formulários HTML contra ataques CSRF. 
// Ele gera um token exclusivo para cada sessão de usuário que deve ser enviado junto com qualquer solicitação POST.
//  Se o token não estiver presente ou for inválido, a solicitação é rejeitada.
// Uso Atual: A proteção contra CSRF é ainda muito relevante e utilizada, 
// especialmente em aplicações que processam formulários e operações sensíveis 
// (como transações financeiras, alterações de senha, etc.). 
// Ferramentas como csurf para Express são amplamente usadas para implementar essa proteção.



const csrf = require('csurf') // csrf = tokens para formularios // obrigatorio //segurança

app.use(csrf()) // ativa tokens CSRF para formulários


/* <input type="hidden" name="_csrf" value= <%= csrfToken %>> */