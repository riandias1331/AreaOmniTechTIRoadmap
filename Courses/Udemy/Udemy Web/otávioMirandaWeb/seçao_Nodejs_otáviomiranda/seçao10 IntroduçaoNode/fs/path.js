const path = require('path')
// console.log(path)
console.log(path.resolve(__dirname)) // pegou o caminho da pasta atual 
//e:\user\Documents\Programaçao VSCode\Cursos\UDEMY\Udemy JavaScript\UdemyNodeJS\seçao10Node

//                                   voltar 2 pastas
console.log(path.resolve(__dirname,       '..',             '..')) 
//e:\user\Documents\Programaçao VSCode\Cursos\UDEMY\Udemy JavaScript


//                                   representa a pasta atual
console.log(path.resolve(__dirname,       '.',             '.')) 
//



console.log(path.resolve(__dirname,'..','..', '')) 
//e:\user\Documents\Programaçao VSCode\Cursos\UDEMY\Udemy JavaScript


console.log(__dirname, '..', 'teste.json')
//(__dirname, '..', 'teste.json') =