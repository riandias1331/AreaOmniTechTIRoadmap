// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <title>Node.js HTML CSS Example</title>
//     <style>
//         body {
//             font-family: Arial, sans-serif;
//             background: #f4f4f4;
//             margin: 0;
//             padding: 0;
//         }
//         .container {
//             max-width: 500px;
//             margin: 40px auto;
//             background: #fff;
//             padding: 30px;
//             border-radius: 8px;
//             box-shadow: 0 2px 8px rgba(0,0,0,0.1);
//         }
//         h1 {
//             color: #333;
//             text-align: center;
//         }
//         p {
//             color: #555;
//             text-align: center;
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <h1>Hello from Node.js with HTML & CSS!</h1>
//         <p>This is a simple static page served by Node.js.</p>
//     </div>
// </body>
// </html>




//
app.set('views', path.join(__dirname, 'src/views'));


//
app.engine('html', require('ejs').renderFile);
// Define o motor de renderização como HTML
app.set('view engine', 'html');
// Define o diretório de views para a pasta "front" (que está no mesmo nível que "back")
app.set('views', path.join(__dirname, '../front'));
//