const mod1 = require('./exportsmodule.secao10node')

// console.log(mod1.pessoa())


console.log(mod1.pessoa2())


const {name, lastName, pessoa2} = require('./exportsmodule.secao10node')
console.log(name)

// ######################################################

const { Car } = require('./exportsmodule.secao10node')

const Carro = new Car('LaFerrari')
console.log(Carro)