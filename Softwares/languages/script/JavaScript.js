// console
console.log()
console.dir() //
console.group() //

//VARIAVEIS
const name = 'Rian'
const lastName = 'Dias'
let years = 19

//  SAÍDA
    // alert('bem-vindo')
// entrada
    // prompt('digite seu nome')

// operadores
const soma = 10 + 5
const mult = 10 * 5
const div = 10 / 2

const média = (soma + mult + div) / 3


//tipos de dados
const string = 'string'
let verdade = true
const number = 13
const nulo = null
const undefind1 = undefined
let objcvalue = {  key: 'value'}
let arrayvalue = [1, 2, 3]
let functionValue = function (){}


// condicionais
const ifPar = 10
if(ifPar % 2 == 0){
    console.log('Par')
}else if(ifPar % 2 == 0 && ifPar % 2 !== 0){
    console.log('Impar Par')
}else{
    console.log('par')
}


// functions
function calculate (n1, n2){
    return n1 + n2
}
function multipicar(multiplicador, multiplicando){
    return multiplicador * multiplicando
}
console.log(multipicar(7, 3))

//const numerosFiltrados = numeros.filter(valor => valor > 10)

const arrowFunction = (a, b) =>{
    return a + b
}

// laços repetiçao:
//for
let i = 0
for(i = 0;i <= 10;i++){
    console.log(i)
}
let r = 0
// for(r in i){
//     console.log('rian', r)
// }

/////
let i2 = 0
while ( i2 < 10) {
    i2 ++
    console.log(i2)
 
    if(i2 == 10){
      break
    }
}

let dowhile = 0
do{
    console.log('do while', dowhile)
    dowhile++
} while(dowhile < 10)

///


let opedador = '+-*/'
switch (opedador){
    case '+':
        console.log('+')
    break
    default:
}

// operaçao trenaria
let ponto = 200
let tipo = ponto > 100 ? 'premium' : 'comum'
console.log(tipo)


// object
let people = { // OBJECT
    'nome': 'Rian',
    'sobrenome': 'Dias',
    'idade': 19
}
console.log(people, typeof(people))


//array
let array = [13, 1, 90, 'array', null, true]
console.log(array[0], '13 é galo')
array.push('push') // adciona no final
console.log(array)
array.pop()//retira ultimo indice
console.log(array)
// array.
// console.log(array)

    //vetores
    //matrizes


// object

const object = { nome, sobrenome, idade }
const Rian = new object()

const ObjectPessoa = {
    nome,
    sobrenome,
    idade
}
const Pessoa = new ObjectPessoa()

// map, filter, reduce
const numeros = [10, 22, 99, 76, 90, 83, 23, 55, 44, 66, 79]
const numerosPares2 = numeros
    .filter(valor => valor % 2 == 0)
    .map(valor2 => valor2 * 2)
    .reduce((ac, valor3) =>  ac + valor3)

    console.log(numerosPares2)   // 616
// set



    

// callback

//datas
const data = new Date()

//local storage
const localStorage1 = JSON.parse

//classes
class CriarPessoa {
    constructor(nome, sobrenome){ 
        this.nome = nome
        this.sobrenome = sobrenome
    }
   comer(){
       console.log(`${this.nome} ${this.sobrenome}esta comendo`)  
    }
    correr(){
   }
}
const p1 = new CriarPessoa('Rian', 'Dias')
console.log(p1)


//promises
setTimeout (function(){
    console.log('hello, world')    
}, 1000)
//asynic
async function walk(a, b){
    console.log()
}
const rian = async (p, d) => {
    p = 'pereira'
}



//spread

//requisiçoes http

//dom
        const element = document.getElementById('myelement')
        element.addEventListener('click', function(){
            //
        })

        //elemnt style
        element.style.color = 'red'
        element.classList.add('class1')

        const el = queryselector('.class')
        el.innerHTML = ''



//projects / exercicios

// 1


let azul = 'azul'
let vermelho = 'vermelho'
console.log(azul, vermelho)
const sksj = azul
azul = vermelho;
vermelho = sksj
console.log(azul, vermelho)

//
function maior(a, b){
    if( a > b){ return a} else{b}
}
maior(10, 3)


//

function fizzbuz(a){
    if(typeof a !== 'number') return 'is not a number'
    if (a % 3 === 0 && a % 5 === 0 ) return 'fizz buzz'
    if (a % 3 === 0) return 'fizz'
    if (a % 5 === 0) return 'fizz buzz'
}
console.log(fizzbuz(5))
