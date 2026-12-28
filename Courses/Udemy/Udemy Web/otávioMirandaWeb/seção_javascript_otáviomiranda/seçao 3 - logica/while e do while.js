//while = teste logico
// while em JavaScript é uma estrutura de repetição essencial que
// permite a execução contínua de um bloco de código enquanto uma condição estabelecida for verdadeira.

let i = 0

while (i <= 10){
    console.log(i, 'while')
    i++
}

let r = 10
while(r > 100){
    console.log('nao vai dar')
    r++
}
console.log('nao vai dar, o while so executa True')


// DO (faça) - executa os comandos
//do/while tem quase o mesmo funcionamento que o while,
//a diferença é que com o uso dele teremos os comandos executados ao menos uma única vez.

let n = 10
do{
    console.log('executou o Do WhIle')
    n++
}while(n > 100){
    console.log('acabou o do while')
    n++
}