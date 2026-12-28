/**function callback
 o Callback cria regras dentro de outras funções para que sejam utilizadas no futuro
 */
 const insertname = (callback) =>{
    let name = 'Rian'

    callback(name)
}

const myName = (name) =>{
    console.log('hello, ' + name)
}

insertname(myName)

//########

 
function rand(min = 1000, max = 3000){
    const num = Math.random() * (max - min) + min
    return Math.floor(num)
}
console.log(rand())


function f1(callback){
    setTimeout(function(){
        console.log('f1')
        if(callback) callback()
    }, rand()) // 1 segundo
}
function f2(callback){
    setTimeout(function(){
        console.log('f2')
        if(callback) callback()
    }, rand())
}
function f3(callback){
    setTimeout(function(){
        console.log('f3')
        if(callback) callback()
    }, rand())
}

// f1()
// f2()
// f3()
// console.log('Olá mundo')


f1(function(){
    f2(function(){
        f3(function(){
            console.log('Olá mundo')
        })
    })
})


/** saída antes callback
 Olá mundo
f2
f3
f1
 */

/** saída com callback
 f1
f2
f3
Olá mundo
 */

const numeros = [5, 10, 19, 3, 2005, 12, 7, 8, 90, 70, 50, 2, 444]
const numerosFiltrados = numeros.filter(valor => valor > 10)
console.log(numerosFiltrados)