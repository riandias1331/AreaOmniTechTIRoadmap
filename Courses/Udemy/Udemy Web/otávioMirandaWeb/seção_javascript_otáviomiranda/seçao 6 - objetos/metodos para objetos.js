/**
object.values
object.entries (des, any)
Object.assign
Object.getOwnPropertyDescriptor(o, 'prop')
Object.keys
object.freeze
object.defineProperties
object.defineProperty
... (spread)
 
 */


const produto  = {nome: 'Caneca', preço: 30}

const outraCoisa = {nome: produto.nome, preço:produto.preço}

const outraCoisa2 = { //...spread
    ...produto,
    material: 'Porcelana'
} //copiou sem modificar o original 
outraCoisa2.preço = 25

const outraCoisa3 = Object.assign({}, produto, {copiei: 'copiei com assign'}) //copiou
console.log(produto)
console.log(outraCoisa, 'tradicional copiador objetos')
console.log(outraCoisa2)
console.log(outraCoisa3)


