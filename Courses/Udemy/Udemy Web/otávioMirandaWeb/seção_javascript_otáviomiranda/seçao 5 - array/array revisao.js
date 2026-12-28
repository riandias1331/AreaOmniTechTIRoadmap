// array = list

//                       0       1         2         3
const objectArray = ['lapis', 'mesa', 'celular', 'pendrive']

const pessoa1 = new Array()
pessoa1.nome = 'Luiz'
pessoa1.sobrenome = 'Silva'
pessoa1.apagar = 'apagar'
pessoa1.apagou = 'apagou?'
delete pessoa1.apagar
console.log(pessoa1)

objectArray[0] = 'chave'
console.log(objectArray)

const novo = objectArray  
novo.pop() // retira o ultimo indice
console.log(novo)

const removido = objectArray
removido.shift()
console.log(removido)

const adciona = objectArray
adciona.push('fone') // adciona no final
console.log(adciona)

const adcionaComeço = objectArray
adcionaComeço.unshift('almofada') // adciona no começo
console.log(adcionaComeço)

const pegarValor = objectArray.slice(0, 1)
console.log(pegarValor)

const nome = 'Rian Pereira Dias'
const separarArray = nome.split(' ') //[ 'Rian', 'Pereira', 'Dias' ] criou um array
const separarArray2 = nome.split('') //separou cada letra 
console.log(separarArray)
console.log(separarArray2)




// sort()